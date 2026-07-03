package pl.engineeringWork.MotoApi.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.annotation.PostConstruct;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.ClassPathResource;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import pl.engineeringWork.MotoApi.model.*;
import pl.engineeringWork.MotoApi.repository.*;

import java.io.InputStream;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

@Component
@RequiredArgsConstructor
public class SimulationService {

    private final UserRepository userRepository;
    private final LocationRepository locationRepository;
    private final RideInvitationRepository rideInvitationRepository;
    private final ObjectMapper objectMapper;
    private final List<BotConfig> bots = new ArrayList<>();

    // ID bota, który ma wysyłać zaproszenia (np. Marek)
    private static final Long INVITER_BOT_ID = 10L;
    // Dystans uznawany za "bycie w pobliżu" (według twojej logiki ok. 3-4km w zależności od szerokości geo.)
    private static final double PROXIMITY_THRESHOLD = 0.03;

    @PostConstruct
    public void init() {
        initBots();
        startTerminalListener();
    }

    private void initBots() {
        double[][] routeMarek = loadRouteFromGeoJson("marek.json");
        double[][] routeKrzysiek = loadRouteFromGeoJson("krzysiek.json");
        double[][] routeAnia = loadRouteFromGeoJson("ania.json");

        if (routeMarek.length > 0) bots.add(new BotConfig(10L, routeMarek));
        if (routeKrzysiek.length > 0) bots.add(new BotConfig(11L, routeKrzysiek));
        if (routeAnia.length > 0) bots.add(new BotConfig(12L, routeAnia));
    }

    /**
     * Uruchamia wątek nasłuchujący na wejście z konsoli.
     * Działa niezależnie od harmonogramu @Scheduled.
     */
    private void startTerminalListener() {
        Thread consoleThread = new Thread(() -> {
            Scanner scanner = new Scanner(System.in);
            System.out.println("\n--- SYMULACJA GOTOWA ---");
            System.out.println("Naciśnij [ENTER] w konsoli, aby bot (ID " + INVITER_BOT_ID + ") wysłał zaproszenia do WSZYSTKICH w pobliżu.");

            while (true) {
                // Czeka na naciśnięcie Enter
                scanner.nextLine();
                System.out.println(">> Wykryto komendę. Sprawdzam użytkowników w pobliżu...");
                inviteEveryoneNearby();
            }
        });
        // Ustawienie wątku jako daemon sprawi, że nie zablokuje on zamykania aplikacji
        consoleThread.setDaemon(true);
        consoleThread.start();
    }

    @Scheduled(fixedRate = 1000)
    @Transactional
    public void moveBots() {
        for (BotConfig bot : bots) {
            moveBotAlongRoute(bot);
            // Tutaj usunęliśmy automatyczne sprawdzanie proximity
        }
    }

    /**
     * Logika wyzwalana ręcznie:
     * 1. Znajduje bota-nadawcę.
     * 2. Pobiera wszystkich użytkowników z bazy (lub ich lokalizacje).
     * 3. Sprawdza odległość i wysyła zaproszenie.
     */
    private void inviteEveryoneNearby() {
        // 1. Znajdź lokalizację bota wysyłającego (Marka)
        User botUser = userRepository.findById(INVITER_BOT_ID).orElse(null);
        if (botUser == null) {
            System.out.println("Błąd: Bot o ID " + INVITER_BOT_ID + " nie istnieje.");
            return;
        }

        Location botLoc = locationRepository.findByUser(botUser).orElse(null);
        if (botLoc == null) {
            System.out.println("Bot nie ma ustawionej lokalizacji.");
            return;
        }

        // POPRAWKA 1: Używamy Iterable zamiast List, bo findAll() w CrudRepository zwraca Iterable
        Iterable<Location> allLocations = locationRepository.findAll();
        int inviteCount = 0;

        for (Location userLoc : allLocations) {
            User targetUser = userLoc.getUser();

            // POPRAWKA 2: Używamy '==' zamiast .equals(), bo getId() zwraca typ prosty long
            if (targetUser == null || targetUser.getId() == INVITER_BOT_ID) {
                continue;
            }

            double latDiff = Math.abs(botLoc.getLatitude() - userLoc.getLatitude());
            double lonDiff = Math.abs(botLoc.getLongitude() - userLoc.getLongitude());

            // Prosta logika sprawdzania odległości
            boolean isClose = latDiff < PROXIMITY_THRESHOLD && lonDiff < PROXIMITY_THRESHOLD;

            if (isClose) {
                sendRideInvitation(botUser, targetUser);
                inviteCount++;
            }
        }

        if (inviteCount == 0) {
            System.out.println("Nikt nie znajduje się w pobliżu (" + PROXIMITY_THRESHOLD + ").");
        } else {
            System.out.println("Wysłano zaproszenia do " + inviteCount + " użytkowników.");
        }
    }
    private void sendRideInvitation(User sender, User receiver) {
        boolean alreadyInvited = rideInvitationRepository.existsBySenderAndReceiverAndStatus(
                sender, receiver, InvitationStatus.PENDING
        );

        if (!alreadyInvited) {
            RideInvitation invitation = RideInvitation.builder()
                    .sender(sender)
                    .receiver(receiver)
                    .status(InvitationStatus.PENDING)
                    .createdAt(LocalDateTime.now())
                    .build();

            rideInvitationRepository.save(invitation);
            System.out.println(" -> Wysłano zaproszenie do użytkownika: " + receiver.getId() + " (" + receiver.getEmail() + ")");
        } else {
            System.out.println(" -> Użytkownik " + receiver.getId() + " ma już aktywne zaproszenie.");
        }
    }

    private void moveBotAlongRoute(BotConfig bot) {
        double[][] route = bot.getRoute();
        if (route == null || route.length == 0) return;

        int index = bot.getCurrentStepIndex();
        if (index >= route.length) index = 0;

        double newLat = route[index][0];
        double newLon = route[index][1];

        // Używamy ifPresent, aby nie rzucać wyjątków w pętli scheduled
        userRepository.findById(bot.getUserId()).ifPresent(user -> {
            user.setLastHeartbeat(LocalDateTime.now());
            // Opcjonalnie: można tu ustawić status, jeśli jest wymagany
            // if (user.getRidingStatus() == null) user.setRidingStatus(RidingStatus.RIDING_SOLO);
            userRepository.save(user);

            Location loc = locationRepository.findByUser(user).orElse(new Location());
            loc.setUser(user);
            loc.setLatitude(newLat);
            loc.setLongitude(newLon);
            locationRepository.save(loc);
        });

        index++;
        if (index >= route.length) index = 0;
        bot.setCurrentStepIndex(index);
    }

    private double[][] loadRouteFromGeoJson(String filename) {
        try {
            ClassPathResource resource = new ClassPathResource("routes/" + filename);
            if (!resource.exists()) return new double[0][0];
            InputStream inputStream = resource.getInputStream();
            JsonNode root = objectMapper.readTree(inputStream);
            JsonNode coordinatesNode = root.at("/features/0/geometry/coordinates");
            if (coordinatesNode.isMissingNode()) coordinatesNode = root.at("/coordinates");

            List<double[]> routeList = new ArrayList<>();
            if (coordinatesNode.isArray()) {
                for (JsonNode point : coordinatesNode) {
                    double lon = point.get(0).asDouble();
                    double lat = point.get(1).asDouble();
                    routeList.add(new double[]{lat, lon});
                }
            }
            return routeList.toArray(new double[0][0]);
        } catch (Exception e) {
            // Warto zalogować błąd w prawdziwej aplikacji
            return new double[0][0];
        }
    }

    @Data
    @AllArgsConstructor
    private static class BotConfig {
        private Long userId;
        private double[][] route;
        private int currentStepIndex;

        public BotConfig(Long userId, double[][] route) {
            this.userId = userId;
            this.route = route;
            this.currentStepIndex = 0;
        }
    }
}
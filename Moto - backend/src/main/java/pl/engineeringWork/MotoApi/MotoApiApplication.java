package pl.engineeringWork.MotoApi;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class MotoApiApplication {

	public static void main(String[] args) {
		SpringApplication.run(MotoApiApplication.class, args);
		System.out.println("[MotoApiApplication] MotoApiApplication started]");
	}

}

package com.example.reservaciones;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients
public class MsReservacionesApplication {

	public static void main(String[] args) {
		SpringApplication.run(MsReservacionesApplication.class, args);
	}

}

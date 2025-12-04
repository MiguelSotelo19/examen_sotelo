package utez.edu.mx.server.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import utez.edu.mx.server.model.PeticionDTO;
import utez.edu.mx.server.service.SumaService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api")
public class SumaController {
    private final SumaService sumaService;

    public SumaController(SumaService sumaService) {
        this.sumaService = sumaService;
    }

    @PostMapping
    public double suma(@RequestBody PeticionDTO peticion) {
        return sumaService.suma(peticion);
    }
}

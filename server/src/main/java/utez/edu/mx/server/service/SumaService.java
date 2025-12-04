package utez.edu.mx.server.service;

import org.springframework.stereotype.Service;
import utez.edu.mx.server.model.PeticionDTO;

@Service
public class SumaService {

    public double suma(PeticionDTO peticion) {
        return peticion.getA() + peticion.getB();
    }
}

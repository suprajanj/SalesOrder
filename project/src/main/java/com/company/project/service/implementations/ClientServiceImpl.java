package com.company.project.service.implementations;

import com.company.project.domain.entity.Client;
import com.company.project.dto.ClientDTO;
import com.company.project.repository.ClientRepository;
import com.company.project.service.ClientService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class ClientServiceImpl implements ClientService {
    
    private final ClientRepository clientRepository;
    
    @Override
    public List<ClientDTO> getAllClients() {
        return clientRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    public ClientDTO getClientById(Integer id) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client not found with id: " + id));
        return convertToDTO(client);
    }
    
    private ClientDTO convertToDTO(Client client) {
        ClientDTO dto = new ClientDTO();
        dto.setClientId(client.getClientId());
        dto.setCustomerName(client.getCustomerName());
        dto.setAddress1(client.getAddress1());
        dto.setAddress2(client.getAddress2());
        dto.setAddress3(client.getAddress3());
        dto.setState(client.getState());
        dto.setPostCode(client.getPostCode());
        return dto;
    }
}
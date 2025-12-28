package com.vision.settings.service;

import com.vision.settings.domain.ChecklistItemType;
import com.vision.settings.domain.EventType;
import com.vision.settings.domain.EventTypeChecklistItem;
import com.vision.settings.repository.EventTypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class EventTypeService {

    @Autowired
    private EventTypeRepository eventTypeRepository;

    public List<EventType> findByTenantId(UUID tenantId) {
        return eventTypeRepository.findByTenantId(tenantId);
    }

    public EventType findById(UUID id) {
        return eventTypeRepository.findById(id).orElseThrow(() -> new RuntimeException("Event Type not found"));
    }

    @Transactional
    public EventType create(EventType eventType) {
        return eventTypeRepository.save(eventType);
    }

    @Transactional
    public EventType update(UUID id, EventType updated) {
        EventType existing = findById(id);
        existing.setName(updated.getName());
        existing.setSlaDays(updated.getSlaDays());

        // Clear and add new items to manage order and persistence properly
        existing.getChecklist().clear();
        if (updated.getChecklist() != null) {
            existing.getChecklist().addAll(updated.getChecklist());
        }

        return eventTypeRepository.save(existing);
    }

    @Transactional
    public void delete(UUID id) {
        eventTypeRepository.deleteById(id);
    }

    @Transactional
    public void createDefaultEventTypes(UUID tenantId) {
        createDefault(tenantId, "Colisão com Terceiro", 15);
        createDefault(tenantId, "Colisão sem Terceiro", 15);
        createDefault(tenantId, "Roubo", 20);
        createDefault(tenantId, "Furto", 20);
        createDefault(tenantId, "Perda Total", 30);
        createDefault(tenantId, "Vidros", 3);
        createDefault(tenantId, "Pequenos Reparos", 5);
    }

    private void createDefault(UUID tenantId, String name, int sla) {
        List<EventTypeChecklistItem> items = new ArrayList<>();

        // Basic default items
        items.add(EventTypeChecklistItem.builder()
                .label("Boletim de Ocorrência")
                .type(ChecklistItemType.FILE)
                .required(true)
                .orderIndex(0)
                .build());

        items.add(EventTypeChecklistItem.builder()
                .label("CNH do Condutor")
                .type(ChecklistItemType.FILE)
                .required(true)
                .orderIndex(1)
                .build());

        EventType eventType = EventType.builder()
                .tenantId(tenantId)
                .name(name)
                .slaDays(sla)
                .checklist(items)
                .build();

        eventTypeRepository.save(eventType);
    }
}

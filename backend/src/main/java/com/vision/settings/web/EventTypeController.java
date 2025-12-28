package com.vision.settings.web;

import com.vision.iam.domain.User;
import com.vision.settings.domain.EventType;
import com.vision.settings.service.EventTypeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/settings/event-types")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class EventTypeController {

    private final EventTypeService eventTypeService;

    @GetMapping
    public ResponseEntity<List<EventType>> listMyEventTypes(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(eventTypeService.findByTenantId(user.getTenantId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<EventType> getEventType(@PathVariable UUID id, Authentication authentication) {
        // In the future, validate if the event type belongs to the tenant
        return ResponseEntity.ok(eventTypeService.findById(id));
    }

    @PostMapping
    public ResponseEntity<EventType> createEventType(@RequestBody EventType eventType, Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        eventType.setTenantId(user.getTenantId());
        return ResponseEntity.ok(eventTypeService.create(eventType));
    }

    @PutMapping("/{id}")
    public ResponseEntity<EventType> updateEventType(@PathVariable UUID id, @RequestBody EventType eventType,
            Authentication authentication) {
        // Ensure security check
        User user = (User) authentication.getPrincipal();
        // Validation logic here..
        return ResponseEntity.ok(eventTypeService.update(id, eventType));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEventType(@PathVariable UUID id) {
        eventTypeService.delete(id);
        return ResponseEntity.noContent().build();
    }
}

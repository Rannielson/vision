package com.vision.settings.domain;

import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "event_type_checklist_items")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EventTypeChecklistItem {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String label;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ChecklistItemType type;

    @Column(nullable = false)
    private Boolean required;

    @Column(name = "order_index", nullable = false, insertable = false, updatable = false)
    private Integer orderIndex;

    // Optional: Back reference if needed, or unidirectional from EventType
}

package com.smh.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "players")
public class Player {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nickname; // Игровой ник, например "Jinggg"

    private String realName; // Настоящее имя (для китайских игроков звучит солидно)

    @Column(nullable = false)
    private String mainRole; // Дуэлянт, Страж, Зачинщик, Специалист

    private String signatureAgent; // Коронный агент (Jett, Omen, Sova и т.д.)

    private Integer acs; // Average Combat Score (Средний боевой счет)

    private String photoUrl; // Ссылка на фото игрока

    private String teamType; // "Основной", "Академия", "Тренер"
}

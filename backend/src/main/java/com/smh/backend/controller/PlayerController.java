package com.smh.backend.controller;

import com.smh.backend.model.Player;
import com.smh.backend.repository.PlayerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.domain.Specification;
import jakarta.persistence.criteria.Predicate;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/players")
@CrossOrigin(origins = "*")
public class PlayerController {

    @Autowired
    private PlayerRepository playerRepository;

    // Получить состав с умной фильтрацией (Criteria API)
    @GetMapping
    public List<Player> getAllPlayers(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String role) {

        Specification<Player> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            // Поиск по куску никнейма (без учета регистра)
            if (search != null && !search.trim().isEmpty()) {
                predicates.add(cb.like(cb.lower(root.get("nickname")), "%" + search.toLowerCase() + "%"));
            }

            // Точное совпадение по роли
            if (role != null && !role.trim().isEmpty() && !role.equals("Все")) {
                predicates.add(cb.equal(root.get("mainRole"), role));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        return playerRepository.findAll(spec);
    }

    // Добавить нового игрока
    @PostMapping
    public Player addPlayer(@RequestBody Player player) {
        return playerRepository.save(player);
    }

    // Редактировать данные игрока
    @PutMapping("/{id}")
    public Player updatePlayer(@PathVariable Long id, @RequestBody Player playerDetails) {
        return playerRepository.findById(id)
            .map(player -> {
                player.setNickname(playerDetails.getNickname());
                player.setRealName(playerDetails.getRealName());
                player.setMainRole(playerDetails.getMainRole());
                player.setSignatureAgent(playerDetails.getSignatureAgent());
                player.setAcs(playerDetails.getAcs());
                player.setPhotoUrl(playerDetails.getPhotoUrl());
                return playerRepository.save(player);
            })
            .orElseThrow(() -> new RuntimeException("Игрок не найден"));
    }

    // Удалить игрока
    @DeleteMapping("/{id}")
    public void deletePlayer(@PathVariable Long id) {
        playerRepository.deleteById(id);
    }
}
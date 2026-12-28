package com.eventsphere.backend.controller;

import com.eventsphere.backend.entity.Category;
import com.eventsphere.backend.repository.CategoryRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequiredArgsConstructor
public class CategoryController {
    private final CategoryRepository categories;

    public record CategoryRequest(@NotBlank @Size(max = 80) String name,
                                  @Size(max = 255) String description) {
    }

    @GetMapping("/api/categories")
    public List<Category> list() {
        return categories.findAll();
    }

    @PostMapping("/api/admin/categories")
    @ResponseStatus(HttpStatus.CREATED)
    public Category create(@Valid @RequestBody CategoryRequest req) {
        return save(new Category(), req);
    }

    @PutMapping("/api/admin/categories/{id}")
    public Category update(@PathVariable("id") Long id,
                           @Valid @RequestBody CategoryRequest req) {
        Category category = categories.findById(id).orElseThrow(
                () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Category not found"));
        return save(category, req);
    }

    @DeleteMapping("/api/admin/categories/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable("id") Long id) {
        try {
            categories.deleteById(id);
        } catch (DataIntegrityViolationException e) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Category has events");
        }
    }

    private Category save(Category category, CategoryRequest req) {
        category.setName(req.name());
        category.setDescription(req.description());
        try {
            return categories.saveAndFlush(category);
        } catch (DataIntegrityViolationException e) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Category already exists");
        }
    }
}
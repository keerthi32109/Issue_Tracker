package com.example.issue.web;
import com.example.issue.model.Issue;
import com.example.issue.service.IssueService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api/issues")
@CrossOrigin(origins = "http://localhost:5175")
public class IssueController {
  private final IssueService service;
  public IssueController(IssueService service) { this.service = service; }
  @GetMapping
  public Page<Issue> list(@RequestParam(defaultValue="0") int page,
                          @RequestParam(defaultValue="10") int size) { return service.list(page, size); }
  @PostMapping
  public Issue create(@Valid @RequestBody Issue i) {
    if (i.getStatus()==null || i.getStatus().isBlank()) i.setStatus("OPEN");
    if (i.getPriority()==null || i.getPriority().isBlank()) i.setPriority("MEDIUM");
    return service.create(i);
  }
  @GetMapping("/{id}") public Issue get(@PathVariable Long id) { return service.get(id); }
  @PutMapping("/{id}") public Issue update(@PathVariable Long id, @Valid @RequestBody Issue in) { return service.update(id, in); }
  @DeleteMapping("/{id}") public void delete(@PathVariable Long id) { service.delete(id); }
}

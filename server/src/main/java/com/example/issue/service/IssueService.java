package com.example.issue.service;
import com.example.issue.model.Issue;
import com.example.issue.repo.IssueRepository;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
@Service
public class IssueService {
  private final IssueRepository repo;
  public IssueService(IssueRepository repo) { this.repo = repo; }
  public Page<Issue> list(int page, int size) {
    return repo.findAll(PageRequest.of(page, size, Sort.by("createdAt").descending()));
  }
  public Issue get(Long id) {
    return repo.findById(id).orElseThrow(() ->
      new ResponseStatusException(HttpStatus.NOT_FOUND, "Issue not found"));
  }
  public Issue create(Issue i) { return repo.save(i); }
  public Issue update(Long id, Issue in) {
    Issue i = get(id);
    i.setTitle(in.getTitle()); i.setDescription(in.getDescription());
    i.setStatus(in.getStatus()); i.setPriority(in.getPriority());
    return repo.save(i);
  }
  public void delete(Long id) { repo.deleteById(id); }
}

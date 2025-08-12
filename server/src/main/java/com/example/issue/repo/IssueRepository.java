package com.example.issue.repo;
import com.example.issue.model.Issue;
import org.springframework.data.jpa.repository.JpaRepository;
public interface IssueRepository extends JpaRepository<Issue, Long> { }

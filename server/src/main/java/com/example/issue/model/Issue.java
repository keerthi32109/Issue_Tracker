package com.example.issue.model;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.time.Instant;
@Entity
public class Issue {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  @NotBlank private String title;
  @Column(length=5000) private String description;
  @NotBlank private String status;   // OPEN, IN_PROGRESS, RESOLVED
  @NotBlank private String priority; // LOW, MEDIUM, HIGH
  private Instant createdAt = Instant.now();
  public Long getId(){return id;} public void setId(Long id){this.id=id;}
  public String getTitle(){return title;} public void setTitle(String t){this.title=t;}
  public String getDescription(){return description;} public void setDescription(String d){this.description=d;}
  public String getStatus(){return status;} public void setStatus(String s){this.status=s;}
  public String getPriority(){return priority;} public void setPriority(String p){this.priority=p;}
  public Instant getCreatedAt(){return createdAt;} public void setCreatedAt(Instant c){this.createdAt=c;}
}

package com.child_profile.child_profile_backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Lob;

@Entity
public class ChildProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String childId;
    private String name;
    private int age;
    private String gender;
    private String region;
    private String category;
    private String shortStory;
    @Lob
    private String fullStory;
    private String image;
    private String document;
    private String adminStatus = "Pending";
    private String govStatus = "Pending";
    private String ngoId;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getChildId() { return childId; }
    public void setChildId(String childId) { this.childId = childId; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }
    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }
    public String getRegion() { return region; }
    public void setRegion(String region) { this.region = region; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getShortStory() { return shortStory; }
    public void setShortStory(String shortStory) { this.shortStory = shortStory; }
    public String getFullStory() { return fullStory; }
    public void setFullStory(String fullStory) { this.fullStory = fullStory; }
    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }
    public String getDocument() { return document; }
    public void setDocument(String document) { this.document = document; }
    public String getAdminStatus() { return adminStatus; }
    public void setAdminStatus(String adminStatus) { this.adminStatus = adminStatus; }
    public String getGovStatus() { return govStatus; }
    public void setGovStatus(String govStatus) { this.govStatus = govStatus; }
    public String getNgoId() { return ngoId; }
    public void setNgoId(String ngoId) { this.ngoId = ngoId; }
}
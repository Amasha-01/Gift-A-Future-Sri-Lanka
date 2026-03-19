package com.child_profile.child_profile_backend.controller;

import com.child_profile.child_profile_backend.model.ChildProfile;
import com.child_profile.child_profile_backend.service.ChildProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api")
public class ChildProfileController {
    @Autowired
    private ChildProfileService service;

    @PostMapping("/profiles")
    public ResponseEntity<ChildProfile> createProfile(
            @RequestPart("profile") ChildProfile profile,
            @RequestPart(value = "image", required = false) MultipartFile image,
            @RequestPart(value = "document", required = false) MultipartFile document) throws IOException {
        ChildProfile savedProfile = service.saveProfile(profile, image, document);
        return ResponseEntity.ok(savedProfile);
    }

    @GetMapping("/profiles")
    public List<ChildProfile> getAllProfiles() {
        return service.getAllProfiles();
    }

    @GetMapping("/profiles/approved")
    public List<ChildProfile> getApprovedProfiles() {
        return service.getApprovedProfiles();
    }

    @GetMapping("/profiles/admin-approved")
    public List<ChildProfile> getAdminApprovedProfiles() {
        return service.getAdminApprovedProfiles();
    }

    @GetMapping("/profiles/ngo/{ngoId}")
    public List<ChildProfile> getProfilesByNgoId(@PathVariable String ngoId) {
        return service.getProfilesByNgoId(ngoId);
    }

    @PutMapping("/profiles/{id}/admin-status")
    public ResponseEntity<ChildProfile> updateAdminStatus(@PathVariable Long id, @RequestBody String status) {
        ChildProfile updatedProfile = service.updateAdminStatus(id, status);
        return ResponseEntity.ok(updatedProfile);
    }

    @PutMapping("/profiles/{id}/gov-status")
    public ResponseEntity<ChildProfile> updateGovStatus(@PathVariable Long id, @RequestBody String status) {
        ChildProfile updatedProfile = service.updateGovStatus(id, status);
        return ResponseEntity.ok(updatedProfile);
    }

    @PutMapping("/profiles/{id}")
    public ResponseEntity<ChildProfile> updateProfile(
            @PathVariable Long id,
            @RequestPart("profile") ChildProfile profile,
            @RequestPart(value = "image", required = false) MultipartFile image,
            @RequestPart(value = "document", required = false) MultipartFile document) throws IOException {
        ChildProfile updatedProfile = service.updateProfile(id, profile, image, document);
        return ResponseEntity.ok(updatedProfile);
    }

    @DeleteMapping("/profiles/{id}")
    public ResponseEntity<Void> deleteProfile(@PathVariable Long id) {
        service.deleteProfile(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/dashboard/total-posts")
    public long getTotalPosts(@RequestParam String ngoId) {
        return service.getTotalPostsByNgoId(ngoId);
    }

    @GetMapping("/dashboard/total-donations")
    public long getTotalDonations(@RequestParam String ngoId) {
        return service.getTotalDonationsByNgoId(ngoId);
    }
    @Autowired
    private ChildProfileService childProfileService;
    @GetMapping("/dashboard/total-donations-all")
    public ResponseEntity<Double> getTotalDonations() {
        try {
            Double total = childProfileService.getTotalDonations();
            return ResponseEntity.ok(total);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(0.0);
        }
    }
}
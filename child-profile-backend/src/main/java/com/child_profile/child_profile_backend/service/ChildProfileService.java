package com.child_profile.child_profile_backend.service;

import com.child_profile.child_profile_backend.model.ChildProfile;
import com.child_profile.child_profile_backend.repository.ChildProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@Service
public class ChildProfileService {
    @Autowired
    private ChildProfileRepository repository;
    @Autowired
    private RestTemplate restTemplate;

    public Double getTotalDonations() {
        String url = "http://localhost:5002/api/dashboard/total-donations";
        try {
            Double total = restTemplate.getForObject(url, Double.class);
            return total != null ? total : 0.0;
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch total donations: " + e.getMessage());
        }
    }

    private final Path uploadDir = Paths.get("uploads");

    public ChildProfileService() {
        try {
            Files.createDirectories(uploadDir);
        } catch (IOException e) {
            throw new RuntimeException("Could not create upload directory!", e);
        }
    }

    public ChildProfile saveProfile(ChildProfile profile, MultipartFile image, MultipartFile document) throws IOException {
        if (image != null && !image.isEmpty()) {
            String imageFileName = UUID.randomUUID() + "_" + image.getOriginalFilename();
            Files.copy(image.getInputStream(), uploadDir.resolve(imageFileName));
            profile.setImage(imageFileName);
        }
        if (document != null && !document.isEmpty()) {
            String docFileName = UUID.randomUUID() + "_" + document.getOriginalFilename();
            Files.copy(document.getInputStream(), uploadDir.resolve(docFileName));
            profile.setDocument(docFileName);
        }
        profile.setChildId("CH" + String.format("%03d", repository.count() + 1));
        profile.setAdminStatus("PENDING");
        profile.setGovStatus("PENDING");
        return repository.save(profile);
    }

    public List<ChildProfile> getAllProfiles() {
        return repository.findAll();
    }

    public List<ChildProfile> getApprovedProfiles() {
        return repository.findByAdminStatusAndGovStatus("APPROVED", "APPROVED");
    }

    public List<ChildProfile> getAdminApprovedProfiles() {
        return repository.findByAdminStatus("APPROVED");
    }

    public List<ChildProfile> getProfilesByNgoId(String ngoId) {
        return repository.findByNgoId(ngoId);
    }

    public ChildProfile updateAdminStatus(Long id, String status) {
        ChildProfile profile = repository.findById(id).orElseThrow(() -> new RuntimeException("Profile not found"));
        profile.setAdminStatus(status.toUpperCase());
        return repository.save(profile);
    }

    public ChildProfile updateGovStatus(Long id, String status) {
        ChildProfile profile = repository.findById(id).orElseThrow(() -> new RuntimeException("Profile not found"));
        profile.setGovStatus(status.toUpperCase());
        return repository.save(profile);
    }

    public ChildProfile updateProfile(Long id, ChildProfile updatedProfile, MultipartFile image, MultipartFile document) throws IOException {
        ChildProfile profile = repository.findById(id).orElseThrow(() -> new RuntimeException("Profile not found"));
        profile.setName(updatedProfile.getName());
        profile.setAge(updatedProfile.getAge());
        profile.setGender(updatedProfile.getGender());
        profile.setRegion(updatedProfile.getRegion());
        profile.setCategory(updatedProfile.getCategory());
        profile.setShortStory(updatedProfile.getShortStory());
        profile.setFullStory(updatedProfile.getFullStory());
        profile.setNgoId(updatedProfile.getNgoId());

        if (image != null && !image.isEmpty()) {
            String imageFileName = UUID.randomUUID() + "_" + image.getOriginalFilename();
            Files.copy(image.getInputStream(), uploadDir.resolve(imageFileName));
            profile.setImage(imageFileName);
        }
        if (document != null && !document.isEmpty()) {
            String docFileName = UUID.randomUUID() + "_" + document.getOriginalFilename();
            Files.copy(document.getInputStream(), uploadDir.resolve(docFileName));
            profile.setDocument(docFileName);
        }
        return repository.save(profile);
    }

    public void deleteProfile(Long id) {
        repository.deleteById(id);
    }

    public long getTotalPostsByNgoId(String ngoId) {
        return repository.countByNgoId(ngoId);
    }

    public long getTotalDonationsByNgoId(String ngoId) {
        // Assuming a donations table exists; replace with actual query
        return 0; // Temporary placeholder
    }
}
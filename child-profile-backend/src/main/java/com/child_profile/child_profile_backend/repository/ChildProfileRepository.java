package com.child_profile.child_profile_backend.repository;

import com.child_profile.child_profile_backend.model.ChildProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface ChildProfileRepository extends JpaRepository<ChildProfile, Long> {
    @Query("SELECT p FROM ChildProfile p WHERE UPPER(p.adminStatus) = UPPER(:adminStatus)")
    List<ChildProfile> findByAdminStatus(@Param("adminStatus") String adminStatus);

    @Query("SELECT p FROM ChildProfile p WHERE UPPER(p.adminStatus) = UPPER(:adminStatus) AND UPPER(p.govStatus) = UPPER(:govStatus)")
    List<ChildProfile> findByAdminStatusAndGovStatus(@Param("adminStatus") String adminStatus, @Param("govStatus") String govStatus);

    @Query("SELECT p FROM ChildProfile p WHERE UPPER(p.ngoId) = UPPER(:ngoId)")
    List<ChildProfile> findByNgoId(@Param("ngoId") String ngoId);

    @Query("SELECT COUNT(p) FROM ChildProfile p WHERE UPPER(p.ngoId) = UPPER(:ngoId)")
    long countByNgoId(@Param("ngoId") String ngoId);
}
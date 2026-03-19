package com.giftafuture.repository;

import com.giftafuture.entity.NGOAdmin;
import com.giftafuture.entity.User;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface NGOAdminRepository extends JpaRepository<NGOAdmin, Long> {
    @Transactional
    @Modifying
    @Query("DELETE FROM NGOAdmin n WHERE n.user = :user")
    void deleteByUser(@Param("user") User user);

    List<NGOAdmin> findAllByUser(User user); // Changed from Optional to List
}
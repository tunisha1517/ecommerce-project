package com.example.ecommerce.model;



import java.time.LocalDateTime;

public class Wishlist {

    private Long Id;
    private Long user_Id;
    private Long product_Id;
    private LocalDateTime addedAt;
private Product product;
    // Getters and Setters

    public Long getId(){
        return Id;
    }
    public void setId(Long Id){
        this.Id=Id;
    }
public Product getProduct(){
        return product;
    }
    public void setProduct(Product product){
        this.product=product;
    }
    public Long getUserId() {
        return user_Id;
    }

    public void setUserId(Long userId) {
        this.user_Id = userId;
    }

    public Long getProductId() {
        return product_Id;
    }

    public void setProductId(Long productId) {
        this.product_Id = productId;
    }

    public LocalDateTime getAddedAt() {
        return addedAt;
    }

    public void setAddedAt(LocalDateTime addedAt) {
        this.addedAt = addedAt;
    }
    @Override
public String toString() {
    return "Wishlist{" +
            "user_Id=" + user_Id +
            ", product_Id=" + product_Id +
            ", addedAt=" + addedAt +
            '}';
}
}

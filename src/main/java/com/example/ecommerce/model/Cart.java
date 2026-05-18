package com.example.ecommerce.model;



public class Cart {
    private Long id;
    private Long userId;
    private Long productId;
    private Integer quantity;
    private String size;
    private Product product;

    // Getters and Setters
    public Product getProduct(){
        return product;
    }
    public void setProduct(Product product){
        this.product=product;
    }
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public String getSize() {
        return size;
    }

    public void setSize(String size) {
        this.size = size;
    }
    @Override
public String toString() {
    return "Cart{" +
            "id=" + id +
            ", userId=" + userId +
            ", productId=" + productId +
            ", quantity=" + quantity +
            ", size='" + size + '\'' +
            '}';
}

}


package com.factorai.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "analyses")
public class Analysis {
    
    @Id
    private String id;
    
    private String text;
    
    private Double misinfoScore;
    
    private Double coordinationScore;
    
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;
}

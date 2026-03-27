package com.factorai.service;

import com.factorai.dto.AnalyzeRequest;
import com.factorai.dto.AnalyzeResponse;
import org.springframework.stereotype.Service;

@Service
public class AnalyzeService {

    public AnalyzeResponse analyze(AnalyzeRequest request) {

        String text = request.getText().toLowerCase();

        System.out.println("🔥 SERVICE RUNNING: " + text);

        double misinfoScore;

        // 🔥 Simple NLP logic
        if (text.contains("breaking") || text.contains("shocking") || text.contains("urgent") || text.contains("fake")) {
            misinfoScore = 0.8;
        } else {
            misinfoScore = 0.2;
        }

        // 🔥 Dummy coordination logic
        double coordinationScore = 0.7;

        return new AnalyzeResponse(misinfoScore, coordinationScore);
    }
}

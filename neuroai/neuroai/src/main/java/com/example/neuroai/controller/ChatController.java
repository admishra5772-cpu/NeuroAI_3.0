package com.example.neuroai.controller;


import com.example.neuroai.dto.ChatRequest;
import com.example.neuroai.dto.ChatResponse;
import com.example.neuroai.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
@CrossOrigin("*")
public class ChatController {

    private final ChatService chatService;

    @PostMapping
    public ChatResponse chat(
            @RequestBody ChatRequest request
    ) {

        String answer =
                chatService.askQuestion(
                        request.getMessage()
                );

        return new ChatResponse(answer);
    }
}
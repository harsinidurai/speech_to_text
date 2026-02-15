// ClearView - Arduino UNO Code
// LED on pin 13 (220Ω resistor)
// Piezo buzzer on pin 8
// Commands: LED_ON, LED_OFF, BUZZER_ON, BUZZER_OFF, LED_BLINK

#define LED_PIN 13
#define BUZZER_PIN 8

String input = "";

void setup() {
  Serial.begin(9600);
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);

  digitalWrite(LED_PIN, LOW);
  digitalWrite(BUZZER_PIN, LOW);
}

void blinkLED() {
  for (int i = 0; i < 3; i++) {
    digitalWrite(LED_PIN, HIGH);
    delay(200);
    digitalWrite(LED_PIN, LOW);
    delay(200);
  }
}

void loop() {
  if (Serial.available()) {
    input = Serial.readStringUntil('\n');
    input.trim();

    if (input == "LED_ON") {
      digitalWrite(LED_PIN, HIGH);
    }
    else if (input == "LED_OFF") {
      digitalWrite(LED_PIN, LOW);
    }
    else if (input == "BUZZER_ON") {
      digitalWrite(BUZZER_PIN, HIGH);
    }
    else if (input == "BUZZER_OFF") {
      digitalWrite(BUZZER_PIN, LOW);
    }
    else if (input == "LED_BLINK") {
      blinkLED();  // Blink when speech recording starts
    }
  }
}

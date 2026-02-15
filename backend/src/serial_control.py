import serial
import time

class ArduinoController:
    def __init__(self, port="COM9", baudrate=9600):
        self.port = port
        self.baudrate = baudrate
        self.ser = None
        self._connected = False
        self.connect()

    def connect(self):
        try:
            self.ser = serial.Serial(self.port, self.baudrate, timeout=1)
            time.sleep(2)
            self._connected = True
            print(f"[OK] Connected to Arduino at {self.port}")
        except Exception as e:
            print("[WARN] Arduino not connected:", e)
            self.ser = None
            self._connected = False

    def is_connected(self) -> bool:
        return self._connected and self.ser is not None and self.ser.is_open

    def send(self, message: str):
        if not self.ser:
            print("[WARN] Serial not available. Skipping:", message)
            return
        try:
            self.ser.write((message + "\n").encode())
            print("[SEND]", message)
        except Exception as e:
            print("[ERROR] Failed to send:", e)
            self._connected = False

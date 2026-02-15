import whisper
import sounddevice as sd
import numpy as np
import scipy.io.wavfile as wav
import os
import tempfile

model = whisper.load_model("base")  # can change to "small" if laptop is strong

def transcribe_from_mic(duration=4, samplerate=16000):
    print("[INFO] Recording...")
    recording = sd.rec(int(duration * samplerate), samplerate=samplerate, channels=1, dtype=np.int16)
    sd.wait()
    print("[INFO] Recording done")

    with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as tmp:
        wav.write(tmp.name, samplerate, recording)
        audio_path = tmp.name

    result = model.transcribe(audio_path, language="en")
    os.remove(audio_path)

    text = result.get("text", "").strip()
    print("[WHISPER]", text)
    return text

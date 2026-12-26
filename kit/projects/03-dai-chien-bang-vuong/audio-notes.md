# Âm thanh cho *Ngôi sao thứ ba mươi tám*

## Lời kể

Một giọng nữ tổng hợp đọc cả lời dẫn và lời nhân vật. Bản dựng dùng 36 tệp WAV mono 48 kHz, 16 bit, từ `voice/001.wav` đến `voice/036.wav`. Mỗi câu được tạo riêng từ lời phim bằng Piper 1.9.2 với [mô hình tiếng Việt vi_VN-vais1000-medium](https://huggingface.co/rhasspy/piper-voices/tree/main/vi/vi_VN/vais1000/medium). Nguồn dữ liệu huấn luyện là [VAIS 1000 Vietnamese Speech Synthesis Corpus](https://ieee-dataport.org/documents/vais-1000-vietnamese-speech-synthesis-corpus), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Các câu đã được chỉnh nhịp đọc, ngắt hơi, lọc âm, cân mức và chuyển từ 22,05 kHz sang 48 kHz. Không có đoạn thu mẫu nào trong phim.

Để dựng lại với giọng đã thu, chạy từ thư mục `kit` bằng Python của bộ dựng. Cần có FFmpeg trong PATH.

```sh
P=projects/03-dai-chien-bang-vuong
python studio.py voice "$P" --voice-dir "$P/voice"
python "$P/speech.py"
python "$P/audio.py"
```

`studio.py voice` đặt từng câu vào mốc bắt đầu trong `story.json`. Điểm kết thúc phụ đề lấy theo thời lượng WAV thật. `speech.py` đối chiếu mẫu âm thanh, khoảng lặng và giới hạn từng câu. Tệp `build/audio-voice.json` ghi kết quả cho từng đoạn. Khi ghép phim, `studio.py mix` tự chạy lại `audio.py` và tạo cả hai bản có lời và không lời.

Nếu sửa lời thoại, hãy cài `piper-tts==1.9.2` trong môi trường riêng. Đặt tệp mô hình ONNX cạnh tệp cấu hình cùng tên có thêm đuôi `.json`. Chạy `python "$P/speech.py" /path/to/vi_VN-vais1000-medium.onnx --only 6 8` để thu lại câu 6 và 8. Bỏ `--only 6 8` để thu lại toàn bộ. Mỗi lần tổng hợp có thể cho kết quả hơi khác. Giữ nguyên bộ WAV khi cần dựng lại bản đã duyệt.

## Nhạc và hiệu ứng

Toàn bộ nhạc và hiệu ứng được tổng hợp cho phim trong `audio.py`. Bản nhạc mở đầu bằng tiếng chuông và dây gảy ở giọng Mi thứ. Bốn đoạn hành động tăng nhịp, kết hợp trống trầm, bè dây và kèn. Nhạc dừng từ 124,90 đến 133,95 giây, để lộ tiếng kim đồng hồ và ba tiếng gõ vào băng ở 132,60, 133,10 và 133,80 giây. Khi cô Mai trả lời, bè dây mở rộng dần rồi chuyển sang Sol trưởng với tiếng chuông xe trượt tuyết.

Trong 180 giây có 147 mốc hiệu ứng thuộc 18 nhóm, gồm 22 lần đặt chân. Hai tệp `build/music.wav` và `build/fx.wav` là âm thanh stereo 48 kHz. Phần nhạc lùi xuống khi có lời rồi nâng lên giữa hai câu.

## Kết quả kiểm tra âm thanh cục bộ

Tổng thời lượng 36 đoạn đọc là 107,147 giây, kể cả ngắt câu trong từng tệp. Tất cả khớp với mẫu âm thanh trên trục thời gian 180 giây. Không câu nào bị cắt hoặc cần tăng tốc sau khi thu. Bản AAC cục bộ dùng cùng chuỗi lọc với `studio.py` trên FFmpeg 9.1.

| Bản nghe | Độ lớn tích hợp | Đỉnh thực | Mẫu bị quá mức |
|---|---:|---:|---:|
| Lời, nhạc và hiệu ứng | −16,07 LUFS | −2,90 dBTP | 0 |
| Nhạc và hiệu ứng | −19,31 LUFS | −1,97 dBTP | 0 |

Phải đo lại AAC sau khi ghép trên máy dựng, do phiên bản FFmpeg có thể khác.

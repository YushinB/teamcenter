# Teamcenter & NX — Personal Learning Hub

Bộ tài liệu tự học Siemens Teamcenter/Teamcenter X và NX, được xây dựng theo lộ trình hướng đến chứng chỉ **Teamcenter (X) Associate**, sau đó là **NX Design Associate**. Nội dung kết hợp ghi chú có cấu trúc, bài học HTML tương tác, thuật ngữ và tài liệu tham khảo.

> Đây là notebook học tập cá nhân, không phải tài liệu chính thức của Siemens. Hãy đối chiếu các nội dung luyện thi với tài liệu và cấu hình Teamcenter thực tế của bạn.

## Mục tiêu học tập

- **Tuần 1–6:** ưu tiên Teamcenter (X) Associate; tập trung vào tác vụ người dùng, cấu trúc sản phẩm, quy trình phát hành, cài đặt/triển khai và cấu hình BMIDE.
- **Tuần 7–9:** chuyển sang NX Design Associate.
- Ghi chú bằng văn bản trước, sau đó củng cố các chủ đề bằng sơ đồ tương tác và câu hỏi tự kiểm tra.

Kế hoạch và phạm vi chi tiết được ghi trong [MISSION.md](MISSION.md). Các ghi chú về tiến độ và quyết định học tập nằm trong [NOTES.md](NOTES.md).

## Bắt đầu

Không cần cài đặt dependencies hoặc chạy lệnh build. Mở trực tiếp một tệp `.html` trong thư mục `lessons/` bằng trình duyệt:

1. Chọn bài học cần xem.
2. Đọc nội dung và làm phần thực hành trong NX hoặc Teamcenter khi bài học yêu cầu.
3. Trả lời câu hỏi từ trí nhớ trước khi xem giải thích.
4. Dùng glossary và nguồn tham khảo để tra cứu thuật ngữ hoặc kiểm chứng nội dung.

Các bài học sử dụng JavaScript và CSS cục bộ trong `assets/`; không cần máy chủ web để xem các bài hiện có.

## Bài học

| Tệp | Chủ đề |
| --- | --- |
| [0001-first-part-and-interface.html](lessons/0001-first-part-and-interface.html) | NX: giao diện và tạo chi tiết đầu tiên |
| [0002-item-revision-dataset.html](lessons/0002-item-revision-dataset.html) | Teamcenter: Item, Item Revision và Dataset |
| [0003-core-concept-map.html](lessons/0003-core-concept-map.html) | Teamcenter: bản đồ các khái niệm cốt lõi |
| [0004-opening-and-viewing-product-structures.html](lessons/0004-opening-and-viewing-product-structures.html) | Teamcenter: mở và xem cấu trúc sản phẩm |
| [0005-four-tier-request-flow.html](lessons/0005-four-tier-request-flow.html) | Teamcenter: luồng yêu cầu qua kiến trúc bốn tầng |
| [0006-revision-control-and-revision-rules.html](lessons/0006-revision-control-and-revision-rules.html) | Teamcenter: revision control và revision rules |
| [0007-revision-rule-entries-first-match-wins.html](lessons/0007-revision-rule-entries-first-match-wins.html) | Teamcenter: revision rule là danh sách entry có thứ tự, entry khớp đầu tiên thắng |
| [0008-revision-rule-visualized.html](lessons/0008-revision-rule-visualized.html) | Teamcenter: revision rule dạng hình, step-through + infographic từ NotebookLM |
| [0009-precise-and-imprecise.html](lessons/0009-precise-and-imprecise.html) | Teamcenter: precise vs imprecise, BOM lưu gì, sandbox khóa/trôi revision |
| [0010-revision-effectivity-ranges.html](lessons/0010-revision-effectivity-ranges.html) | Teamcenter: revision effectivity (khoảng ngày / số unit, End Item, open-ended), timeline tương tác |

## Cấu trúc thư mục

```text
.
├── assets/           # CSS và JavaScript dùng chung cho bài học tương tác
├── lessons/          # Bài học HTML
├── learning-records/ # Nhật ký các lần cập nhật và quyết định học tập
├── reference/        # Glossary NX và Teamcenter
├── MISSION.md        # Mục tiêu, lộ trình và phương pháp học
├── NOTES.md          # Ghi chú tiến độ và ngữ cảnh học tập
├── RESOURCES.md      # Nguồn học tập, tài liệu và các khoảng trống cần xác minh
└── *.pdf             # Tài liệu lộ trình nghề nghiệp và hướng dẫn chứng chỉ
```

### Tài liệu tham khảo nhanh

- [NX glossary](reference/glossary.html)
- [Teamcenter glossary](reference/teamcenter-glossary.html)
- [Nguồn học tập và liên kết chính thức](RESOURCES.md)
- [Teamcenter (X) Associate exam guide](cert_guide.pdf)
- [Teamcenter Associate/Professional course map](Siemens-DISW-Xcelerator-Academy-Teamcenter-A-P.pdf)
- [Career role map](Career%20Role%20Map%20-%20Binh%20(Updated%202027-2028).pdf)

## Tương tác trong bài học

Tùy bài, bạn có thể gặp câu hỏi trắc nghiệm có giải thích, sơ đồ theo từng bước, luồng kiến trúc có thể phát lại hoặc bài tập dự đoán kết quả của revision rule. Các thành phần này chạy bằng JavaScript thuần và không cần thư viện ngoài.

## Nguyên tắc sử dụng tài liệu

- Ưu tiên luyện nhớ lại và thực hành trên hệ thống hơn là chỉ đọc.
- Không sử dụng hoặc chia sẻ câu hỏi thi thật; chỉ luyện bằng câu hỏi tự biên soạn.
- Một số ghi chú trong bài học được đánh dấu là chưa xác minh hoặc dựa trên tài liệu khóa học/nguồn thứ cấp. Hãy kiểm tra ghi chú nguồn ngay trong bài và đối chiếu với tài liệu Siemens phù hợp với phiên bản đang dùng.
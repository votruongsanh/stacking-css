# CSS z-index & Stacking Context

> Mục tiêu: Hiểu **z-index hoạt động thế nào**, **khi nào không có tác dụng**, và **cách áp dụng đúng trong flex / grid** để tránh bug UI.

---

## 0. Khái niệm cốt lõi (rất quan trọng)

**z-index KHÔNG hoạt động độc lập**. Nó chỉ có ý nghĩa **bên trong một stacking context**.

👉 Muốn hiểu z-index, phải hiểu **stacking context** trước.

---

## 1. Stacking Context là gì?

Stacking context là một "thế giới xếp chồng" độc lập.

- Con **không thể vượt lên trên cha** nếu cha tạo stacking context
- z-index chỉ so sánh được **giữa các element cùng context**

### Các cách tạo stacking context phổ biến

| Thuộc tính | Điều kiện |
|----------|----------|
| position | relative / absolute / fixed / sticky + z-index ≠ auto |
| transform | khác `none` |
| opacity | < 1 |
| filter | khác `none` |
| perspective | khác `none` |
| isolation | isolate |
| will-change | transform, opacity… |
| flex / grid item | có z-index khác auto |

👉 **transform / opacity < 1 là sát thủ z-index hay gặp nhất**

---

## 2. z-index bị ảnh hưởng bởi position, transform, opacity, overflow

### 2.1 position

```css
div {
  position: relative;
  z-index: 10;
}
```

✔ Có tác dụng nếu:
- position ≠ static
- element **không bị giới hạn bởi stacking context cha**

❌ Không có tác dụng nếu:
- position: static
- cha đã tạo stacking context và có z-index thấp hơn

---

### 2.2 transform

```css
.parent {
  transform: translateZ(0);
}
```

⚠️ **Luôn tạo stacking context**

Hệ quả:
- Con dù z-index: 9999 cũng **không vượt ra ngoài cha**
- Rất hay gặp khi dùng animation / GPU acceleration

---

### 2.3 opacity

```css
.box {
  opacity: 0.9;
}
```

⚠️ opacity < 1 → tạo stacking context

- z-index con bị "khóa" bên trong
- Dùng để fade nhưng vô tình phá layout overlay

---

### 2.4 overflow

```css
.container {
  overflow: hidden;
}
```

❗ overflow **KHÔNG tạo stacking context**

Nhưng:
- Nó **cắt hiển thị** (clip)
- Tooltip / dropdown có thể bị che dù z-index cao

👉 overflow là vấn đề **render**, không phải **z-index**

---

## 3. Quy tắc vàng khi dùng z-index

### Rule 1: Đừng dùng z-index nếu không cần

- Thứ tự DOM + position thường đã đủ
- z-index là dấu hiệu layout đang có vấn đề

---

### Rule 2: z-index chỉ dùng cho element có position

```css
z-index: 10; /* vô nghĩa nếu position: static */
```

---

### Rule 3: Tạo hệ thống z-index (scale)

❌ Sai:
```css
z-index: 9999;
```

✅ Đúng:
```css
--z-base: 1;
--z-dropdown: 100;
--z-modal: 1000;
--z-toast: 1100;
```

---

### Rule 4: Tránh transform trên wrapper lớn

❌ Dễ gây bug:
```css
.page {
  transform: translate3d(0,0,0);
}
```

✔ Chỉ dùng transform đúng nơi cần animation

---

### Rule 5: Debug bằng stacking context

Checklist khi z-index không hoạt động:
1. Element có position chưa?
2. Cha có transform / opacity < 1 không?
3. Có overflow hidden không?
4. Có phải khác stacking context không?

---

## 4. z-index trong Flexbox

### 4.1 Flex item + z-index

```css
.flex {
  display: flex;
}
.item {
  z-index: 2;
}
```

✔ Flex item **được phép dùng z-index**

- Nếu z-index ≠ auto → **tạo stacking context**
- Không cần position (khác với block thường)

---

### 4.2 Thứ tự ưu tiên trong flex

1. z-index
2. Order trong DOM
3. order property (flex-order)

---

## 5. z-index trong Grid

Grid gần giống flex nhưng mạnh hơn

```css
grid-item {
  z-index: 1;
}
```

✔ Grid item:
- Có thể overlap nhau
- z-index hoạt động **không cần position**

⚠️ Grid container có transform → tạo stacking context

---

## 6. So sánh nhanh

| Layout | Cần position? | z-index hoạt động |
|------|---------------|------------------|
| Block | Có | Có |
| Flex item | Không | Có |
| Grid item | Không | Có |
| Inline | Không | Không ổn định |

---

## 7. Slide outline (dùng cho thuyết trình)

**Slide 1:** Vấn đề thường gặp với z-index

**Slide 2:** Stacking context là gì?

**Slide 3:** Các thuộc tính tạo stacking context

**Slide 4:** transform & opacity – bug phổ biến

**Slide 5:** overflow không phải z-index

**Slide 6:** 5 rules vàng khi dùng z-index

**Slide 7:** z-index trong Flex

**Slide 8:** z-index trong Grid

**Slide 9:** Checklist debug thực tế

**Slide 10:** Best practice cho team

---

## 8. Best practice cho team CSS

- Mỗi project có **z-index map** chung
- Hạn chế transform trên layout root
- Tooltip / modal đặt ngoài root có overflow
- Debug stacking context trước khi tăng z-index

---

Nếu bạn muốn:
- Chuyển tài liệu này sang **slide PowerPoint / Google Slides**
- Thêm **case thực tế (modal, tooltip, dropdown)**
- Viết **cheat sheet 1 trang cho team**

👉 nói mình biết format bạn muốn 👍


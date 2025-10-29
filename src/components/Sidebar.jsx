import React, { useState } from "react";

export default function Sidebar({
  current,
  setCurrent,
  numbers,
  remainingLabel,
  remaining,
  progress,
  answers,
  onPrevious,
  onNext,
  onReload,
  questionsPerPage,
}) {
  const rows = 6;
  const cols = 5;
  const [expanded, setExpanded] = useState(false);

  return (
    <aside className="sidebar">
      <div className="sidebar-card">
        <div className="timer-section">
          <div
            className="timer-bar"
            style={{ "--progress": `${progress}%` }}
          ></div>
          <div className="timer-label">{remainingLabel}</div>
          <div className="timer-clock">{remaining}</div>
        </div>

        <div className="grid">
          <div
            className="grid-inner"
            style={{
              gridTemplateColumns: `repeat(${cols}, 1fr)`,
              gridTemplateRows: `repeat(${rows}, auto)`,
            }}
          >
            {numbers.map((n) => {
              const idx = n.id;
              const isActive = idx === current;
              const isAnswered = Boolean(answers[idx]) || answers[idx] === 0;
              return (
                <button
                  key={idx}
                  className={`grid-btn ${isActive ? "active" : ""} ${
                    isAnswered ? "answered" : ""
                  }`}
                  onClick={() => setCurrent(idx)}
                >
                  {idx}
                </button>
              );
            })}
          </div>
        </div>

        <div className="nav-row">
          <button className="nav-btn prev" onClick={onPrevious}>
            <span>←</span> Trước
          </button>
          <button className="nav-btn reload" onClick={onReload}>
            <span>⟳</span> Tải lại
          </button>
          <button className="nav-btn next" onClick={onNext}>
            Tiếp theo <span>→</span>
          </button>
        </div>

        <div className="bottom-actions">
          <div className="action-row">
            <button className="action-btn submit">📄 Nộp bài</button>
            <button className="action-btn save">💾 Lưu bài làm</button>
          </div>

          <button
            className="expand-toggle"
            onClick={() => setExpanded(!expanded)}
          >
            Lưu ý khi làm bài {expanded ? "△" : "▽"}
          </button>

          {expanded && (
            <div className="instructions">
              <ul>
                <li>Thí sinh chú ý thời gian làm bài</li>
                <li>Tiến trình thi sẽ được lưu mỗi 15 phút</li>
                <li>
                  Để đảm bảo tiến trình, sinh viên có thể chủ động lưu tiến
                  trình
                </li>
                <li>
                  Liên hệ cán bộ coi thi nếu có bất cứ vấn đề gì nảy phát sinh
                </li>
                <li>Kiểm tra làm thật kỹ trước khi nộp bài</li>
                <li>
                  Không được thay đổi tỉ lệ zoom màn hình, nếu thay đổi sẽ không
                  thể làm bài thi
                </li>
                <li>
                  Nếu muốn chỉnh sửa tỉ lệ zoom phải chỉnh sửa từ màn hình đăng
                  nhập và giữ nguyên suốt quá trình thi
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

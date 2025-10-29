import React, { useState } from "react";

export default function SettingsModal({ isOpen, onClose, settings, onSave }) {
  const [localSettings, setLocalSettings] = useState(settings);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(localSettings);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Cài đặt bài thi</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="setting-group">
            <label>Môn học:</label>
            <select
              value={localSettings.subject}
              onChange={(e) =>
                setLocalSettings({ ...localSettings, subject: e.target.value })
              }
            >
              <option value="VNR202">VNR202 - Lịch sử Đảng</option>
              <option value="MLN131">MLN131 - Chủ nghĩa Mác - Lênin</option>
            </select>
          </div>

          <div className="setting-group">
            <label>Số lượng câu hỏi:</label>
            <input
              type="number"
              min="1"
              max="100"
              value={localSettings.questionCount}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  questionCount: parseInt(e.target.value),
                })
              }
            />
          </div>

          <div className="setting-group">
            <label>Thời gian (phút):</label>
            <input
              type="number"
              min="5"
              max="180"
              value={localSettings.duration}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  duration: parseInt(e.target.value),
                })
              }
            />
          </div>

          <div className="setting-group">
            <label>Số câu hỏi mỗi trang:</label>
            <select
              value={localSettings.questionsPerPage}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  questionsPerPage: parseInt(e.target.value),
                })
              }
            >
              <option value="1">1 câu/trang</option>
              <option value="3">3 câu/trang</option>
              <option value="5">5 câu/trang</option>
              <option value="10">10 câu/trang</option>
              <option value="all">Tất cả</option>
            </select>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>
            Hủy
          </button>
          <button className="btn-save" onClick={handleSave}>
            Lưu & Bắt đầu
          </button>
        </div>
      </div>
    </div>
  );
}

export interface TarotCard {
  id: number;
  name: string;
  image: string;
  meaning: string;
}

export const MAJOR_ARCANA: TarotCard[] = [
  { id: 0, name: "The Fool", image: "https://upload.wikimedia.org/wikipedia/commons/9/90/RWS_Tarot_00_Fool.jpg", meaning: "Khởi đầu mới, sự tự phát, niềm tin, ngây thơ." },
  { id: 1, name: "The Magician", image: "https://upload.wikimedia.org/wikipedia/commons/d/de/RWS_Tarot_01_Magician.jpg", meaning: "Sự hiện thực hóa, sức mạnh, trí lực sắc bén." },
  { id: 2, name: "The High Priestess", image: "https://upload.wikimedia.org/wikipedia/commons/8/88/RWS_Tarot_02_High_Priestess.jpg", meaning: "Trực giác, sức mạnh tiềm thức, sự bí ẩn." },
  { id: 3, name: "The Empress", image: "https://upload.wikimedia.org/wikipedia/commons/d/d2/RWS_Tarot_03_Empress.jpg", meaning: "Sự nuôi dưỡng, sinh sôi, sự phong phú." },
  { id: 4, name: "The Emperor", image: "https://upload.wikimedia.org/wikipedia/commons/c/c3/RWS_Tarot_04_Emperor.jpg", meaning: "Cấu trúc, sự ổn định, quyền lực, luật lệ." },
  { id: 5, name: "The Hierophant", image: "https://upload.wikimedia.org/wikipedia/commons/8/88/RWS_Tarot_05_Hierophant.jpg", meaning: "Truyền thống, tâm linh, hệ thống niềm tin." },
  { id: 6, name: "The Lovers", image: "https://upload.wikimedia.org/wikipedia/commons/d/d5/RWS_Tarot_06_Lovers.jpg", meaning: "Tình yêu, sự hòa hợp, sự lựa chọn." },
  { id: 7, name: "The Chariot", image: "https://upload.wikimedia.org/wikipedia/commons/9/9b/RWS_Tarot_07_Chariot.jpg", meaning: "Quyết tâm, ý chí, vượt qua khó khăn." },
  { id: 8, name: "Strength", image: "https://upload.wikimedia.org/wikipedia/commons/f/f5/RWS_Tarot_08_Strength.jpg", meaning: "Sức mạnh nội tâm, lòng dũng cảm, sự bao dung." },
  { id: 9, name: "The Hermit", image: "https://upload.wikimedia.org/wikipedia/commons/4/4d/RWS_Tarot_09_Hermit.jpg", meaning: "Sự nội tâm, chiêm nghiệm, dẫn dắt tâm linh." },
  { id: 10, name: "Wheel of Fortune", image: "https://upload.wikimedia.org/wikipedia/commons/3/3c/RWS_Tarot_10_Wheel_of_Fortune.jpg", meaning: "May mắn, nghiệp quả, chu kỳ cuộc sống." },
  { id: 11, name: "Justice", image: "https://upload.wikimedia.org/wikipedia/commons/d/d7/RWS_Tarot_11_Justice.jpg", meaning: "Sự thật, công bằng, nhân quả." },
  { id: 12, name: "The Hanged Man", image: "https://upload.wikimedia.org/wikipedia/commons/2/2b/RWS_Tarot_12_Hanged_Man.jpg", meaning: "Sự buông bỏ, thay đổi góc nhìn, hiến dâng." },
  { id: 13, name: "Death", image: "https://upload.wikimedia.org/wikipedia/commons/d/d7/RWS_Tarot_13_Death.jpg", meaning: "Sự kết thúc, chuyển giao, tái sinh." },
  { id: 14, name: "Temperance", image: "https://upload.wikimedia.org/wikipedia/commons/f/f8/RWS_Tarot_14_Temperance.jpg", meaning: "Sự cân bằng, điềm tĩnh, chữa lành." },
  { id: 15, name: "The Devil", image: "https://upload.wikimedia.org/wikipedia/commons/5/55/RWS_Tarot_15_Devil.jpg", meaning: "Sự cám dỗ, ràng buộc bề nổi, ham muốn." },
  { id: 16, name: "The Tower", image: "https://upload.wikimedia.org/wikipedia/commons/5/53/RWS_Tarot_16_Tower.jpg", meaning: "Sự sụp đổ bất ngờ, thảm họa, thức tỉnh." },
  { id: 17, name: "The Star", image: "https://upload.wikimedia.org/wikipedia/commons/d/db/RWS_Tarot_17_Star.jpg", meaning: "Hy vọng, niềm tin, thanh lọc tâm hồn." },
  { id: 18, name: "The Moon", image: "https://upload.wikimedia.org/wikipedia/commons/7/7f/RWS_Tarot_18_Moon.jpg", meaning: "Ảo tưởng, sợ hãi vô thức, trực giác mờ ảo." },
  { id: 19, name: "The Sun", image: "https://upload.wikimedia.org/wikipedia/commons/1/17/RWS_Tarot_19_Sun.jpg", meaning: "Niềm vui, thành công, năng lượng sống." },
  { id: 20, name: "Judgement", image: "https://upload.wikimedia.org/wikipedia/commons/d/dd/RWS_Tarot_20_Judgement.jpg", meaning: "Sự phán xét, thức tỉnh từ bên trong, tha thứ." },
  { id: 21, name: "The World", image: "https://upload.wikimedia.org/wikipedia/commons/f/f5/RWS_Tarot_21_World.jpg", meaning: "Sự hoàn thành, trọn vẹn, đạt được mục tiêu." }
];

// Sửa file này để đổi bài học: [tiếng Anh, nghĩa, hình (để "" nếu không có), chữ cái ngữ âm]
const TARGET = 15; // số câu đúng để chiến thắng
const WORDS = [
  ["pizza","bánh pizza","🍕","Pp"],["pasta","mì Ý","🍝","Pp"],["popcorn","bắp rang","🍿","Pp"],
  ["pie","bánh nướng","🥧","Pp"],["pear","quả lê","🍐","Pp"],
  ["kite","con diều","🪁","Kk"],["bike","xe đạp","🚲","Kk"],["kitten","mèo con","🐱","Kk"],
  ["key","chìa khóa","🔑","Kk"],["king","nhà vua","🤴","Kk"],
  ["sail","cánh buồm","⛵","Ss"],["sand","cát","🏖️","Ss"],["sea","biển","🌊","Ss"],
  ["seal","hải cẩu","🦭","Ss"],["socks","đôi tất","🧦","Ss"],
  ["rainbow","cầu vồng","🌈","Rr"],["river","dòng sông","","Rr"],["road","con đường","🛣️","Rr"],
  ["rabbit","con thỏ","🐰","Rr"],["rose","hoa hồng","🌹","Rr"],["robot","người máy","🤖","Rr"],
  ["question","câu hỏi","❓","Qq"],["square","hình vuông","🟦","Qq"],["quiz","câu đố","","Qq"],
  ["queen","nữ hoàng","👸","Qq"],["quilt","chăn bông","","Qq"],["quiet","yên lặng","🤫","Qq"],
  ["box","cái hộp","📦","Xx"],["fox","con cáo","🦊","Xx"],["ox","con bò đực","🐂","Xx"],
  ["wax","sáp ong","","Xx"],["six","số sáu","6️⃣","Xx"],
  ["juice","nước ép","🧃","Jj"],["jelly","thạch","","Jj"],["jam","mứt","","Jj"],
  ["jet","máy bay phản lực","✈️","Jj"],["jumper","áo len","","Jj"],
  ["village","ngôi làng","🏘️","Vv"],["van","xe tải nhỏ","🚐","Vv"],
  ["volleyball","bóng chuyền","🏐","Vv"],["violin","đàn vi-ô-lông","🎻","Vv"],["vest","áo gi-lê","🦺","Vv"]
];
// Ngữ âm: [chữ cái, âm]
const SOUNDS = [["Pp","/p/"],["Kk","/k/"],["Ss","/s/"],["Rr","/r/"],["Qq","/kw/"],["Xx","/ks/"],["Jj","/dʒ/"],["Vv","/v/"]];

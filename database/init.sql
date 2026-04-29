-- 创建数据库
CREATE DATABASE IF NOT EXISTS art_gallery 
    CHARACTER SET utf8mb4 
    COLLATE utf8mb4_unicode_ci;

USE art_gallery;

-- 用户表
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'ADMIN',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 艺术家表
CREATE TABLE IF NOT EXISTS artists (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    avatar VARCHAR(500),
    bio TEXT,
    experience TEXT,
    education TEXT,
    awards TEXT,
    sort_order INT DEFAULT 0,
    active BOOLEAN DEFAULT TRUE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 作品系列表
CREATE TABLE IF NOT EXISTS artwork_series (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    cover_image VARCHAR(500),
    sort_order INT DEFAULT 0,
    active BOOLEAN DEFAULT TRUE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 作品表
CREATE TABLE IF NOT EXISTS artworks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    description TEXT,
    year VARCHAR(20),
    medium VARCHAR(100),
    size VARCHAR(50),
    series_id BIGINT,
    artist_id BIGINT,
    sort_order INT DEFAULT 0,
    active BOOLEAN DEFAULT TRUE,
    featured BOOLEAN DEFAULT FALSE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (series_id) REFERENCES artwork_series(id),
    FOREIGN KEY (artist_id) REFERENCES artists(id)
);

-- 新闻动态表
CREATE TABLE IF NOT EXISTS news (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    category ENUM('EXHIBITION', 'MEDIA', 'EVENT') NOT NULL,
    title VARCHAR(200) NOT NULL,
    subtitle VARCHAR(200),
    cover_image VARCHAR(500),
    summary TEXT,
    content LONGTEXT,
    date DATE,
    location VARCHAR(200),
    sort_order INT DEFAULT 0,
    active BOOLEAN DEFAULT TRUE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 轮播图表
CREATE TABLE IF NOT EXISTS carousels (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    subtitle VARCHAR(200),
    image_url VARCHAR(500) NOT NULL,
    link VARCHAR(500),
    sort_order INT DEFAULT 0,
    active BOOLEAN DEFAULT TRUE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 插入示例数据

-- 插入示例艺术家
INSERT INTO artists (name, bio, experience, education, awards, sort_order, active) VALUES
('李明', '青年艺术家，现居北京。专注于当代油画创作，作品以探索人与自然的关系为主题。', '2015年至今 职业艺术家
2018年 在北京举办首次个展"山水之间"
2020年 参加上海当代艺术博览会
2022年 作品被中国美术馆收藏', '2011-2015 中央美术学院 油画系 本科
2015-2018 中国艺术研究院 硕士研究生', '2017 中国当代青年艺术家奖 铜奖
2019 "新力量"艺术展 优秀奖
2021 亚洲青年艺术家提名展 金奖', 1, TRUE);

-- 插入示例系列
INSERT INTO artwork_series (name, description, cover_image, sort_order, active) VALUES
('山水系列', '这一系列作品探索中国传统山水画与当代艺术的融合，通过抽象的表现手法展现自然之美。', NULL, 1, TRUE),
('城市印象', '以城市景观为主题，捕捉现代都市生活的节奏与韵律，表现人与城市环境的互动关系。', NULL, 2, TRUE),
('梦境系列', '基于艺术家的梦境记录，用超现实的手法展现潜意识世界的奇妙景象。', NULL, 3, TRUE);

-- 插入示例作品
INSERT INTO artworks (title, image_url, description, year, medium, size, series_id, artist_id, sort_order, active, featured) VALUES
('山水之一', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=contemporary%20chinese%20ink%20landscape%20painting%20abstract%20mountain%20mist%20minimalist%20style&image_size=landscape_16_9', '这幅作品以传统水墨为灵感，运用抽象手法表现山水意境。画面中的山与云在虚实之间流动，营造出深远的空间感。', '2023', '布面油画', '180 x 120 cm', 1, 1, 1, TRUE, TRUE),
('山水之二', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=abstract%20landscape%20painting%20blue%20tones%20water%20reflection%20minimalist%20art%20gallery&image_size=landscape_16_9', '延续山水系列的探索，此作更注重水的表现，用层层叠叠的蓝色调展现湖泊的宁静与深邃。', '2023', '布面油画', '150 x 100 cm', 1, 1, 2, TRUE, TRUE),
('城市黄昏', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cityscape%20painting%20sunset%20orange%20sky%20modern%20buildings%20reflection%20contemporary%20art&image_size=landscape_16_9', '捕捉城市黄昏时分的光影变化，暖色调与冷色调的对比表现都市生活的双重性。', '2022', '布面丙烯', '200 x 150 cm', 2, 1, 1, TRUE, TRUE),
('夜归', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=night%20city%20street%20painting%20neon%20lights%20rain%20reflection%20moody%20atmosphere%20art&image_size=landscape_16_9', '雨夜归途中的城市景象，霓虹灯光在湿滑路面上的倒影，营造出孤独而诗意的氛围。', '2022', '布面油画', '120 x 80 cm', 2, 1, 2, TRUE, FALSE),
('梦境之门', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=surreal%20painting%20dream%20doorway%20floating%20clouds%20mystical%20light%20fantasy%20art&image_size=landscape_16_9', '梦境中出现的神秘之门，通向未知的世界。这是艺术家记录的一个真实梦境的视觉化表达。', '2024', '布面油画', '160 x 120 cm', 3, 1, 1, TRUE, TRUE),
('时间之河', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=abstract%20flowing%20river%20painting%20time%20concept%20soft%20colors%20ethereal%20art%20gallery&image_size=landscape_16_9', '以流动的线条和渐变的色彩表现时间的流逝，象征生命的延续与变化。', '2024', '布面丙烯', '140 x 100 cm', 3, 1, 2, TRUE, FALSE);

-- 插入示例轮播图
INSERT INTO carousels (title, subtitle, image_url, link, sort_order, active) VALUES
('2024 新作展', '"梦境"系列首次亮相', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=art%20gallery%20exhibition%20banner%20contemporary%20painting%20elegant%20minimalist%20white%20space&image_size=landscape_16_9', '/artworks', 1, TRUE),
('一屿艺术空间', '探索当代艺术的无限可能', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20art%20gallery%20interior%20white%20walls%20large%20paintings%20natural%20light%20elegant&image_size=landscape_16_9', '/about', 2, TRUE),
('最新展览', '城市印象系列展即将开幕', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20cityscape%20art%20exhibition%20banner%20urban%20landscape%20sophisticated%20design&image_size=landscape_16_9', '/news', 3, TRUE);

-- 插入示例新闻
INSERT INTO news (category, title, subtitle, cover_image, summary, content, date, location, sort_order, active) VALUES
('EXHIBITION', '"梦境"系列个展即将在北京开幕', '一屿艺术空间呈现李明最新创作', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=art%20exhibition%20opening%20event%20gallery%20people%20paintings%20elegant%20atmosphere&image_size=landscape_16_9', 
'一屿艺术空间荣幸宣布，青年艺术家李明的最新个展"梦境"将于2024年6月15日在北京开幕。

本次展览将展出艺术家近两年来创作的"梦境系列"作品共12幅。这一系列作品基于艺术家的梦境记录，用超现实的手法展现潜意识世界的奇妙景象。

展览将持续至2024年8月15日，欢迎各界艺术爱好者莅临参观。

开幕酒会：2024年6月15日 15:00-18:00
展览时间：2024年6月15日 - 2024年8月15日
开放时间：周二至周日 10:00-18:00', '2024-06-15', '北京市朝阳区798艺术区 一屿艺术空间', 1, TRUE),

('MEDIA', '《艺术中国》专访李明：在梦境与现实之间', '探讨当代艺术家的创作之路', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=artist%20interview%20magazine%20feature%20painter%20in%20studio%20professional%20portrait%20elegant&image_size=landscape_16_9', 
'近日，《艺术中国》杂志专访了青年艺术家李明，深入探讨了他的创作理念和艺术之路。

李明表示："我的创作更多是来自内心的感受和对生活的观察。梦境系列的灵感来源于我多年来记录梦境的习惯，我试图捕捉那些稍纵即逝的意象。"

在谈到未来的创作计划时，李明透露正在筹备一个融合传统与当代的新系列，希望能在今年年底与观众见面。

完整采访内容请参阅《艺术中国》2024年5月号。', '2024-05-20', NULL, 1, TRUE),

('EVENT', '艺术工作坊：与艺术家一起创作', '面向公众的互动体验活动', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=art%20workshop%20people%20painting%20together%20creative%20activity%20bright%20studio&image_size=landscape_16_9', 
'一屿艺术空间将于每周六下午举办艺术工作坊，邀请艺术家与公众一起创作。

活动内容包括：
- 艺术家创作演示
- 亲手创作体验
- 作品点评与交流

时间：每周六 14:00-17:00
地点：一屿艺术空间 多功能厅
费用：198元/人（含材料）
名额：每期限10人

报名方式：请通过公众号"一屿艺术"报名，或致电010-12345678。', '2024-07-01', '北京市朝阳区798艺术区 一屿艺术空间', 1, TRUE);

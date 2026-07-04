// earth.js - 3D 地球模块（离线版：使用全局 THREE，非 ES 模块，可 file:// 直接打开）
const THREE = window.THREE;

// 国家数据库（包含经纬度、首都、人口、面积等）
const COUNTRIES = [
    { name: '中国', nameEn: 'China', flag: '🇨🇳', lat: 35.0, lon: 105.0, capital: '北京', population: '14.1亿', area: '960万 km²', continent: '亚洲', desc: '世界上人口最多的国家之一，拥有五千年悠久历史，经济总量位居世界第二，是联合国安理会常任理事国。' },
    { name: '美国', nameEn: 'United States', flag: '🇺🇸', lat: 38.0, lon: -97.0, capital: '华盛顿', population: '3.34亿', area: '983万 km²', continent: '北美洲', desc: '世界第一大经济体，由50个州组成的联邦共和国，科技、文化、军事影响力遍及全球。' },
    { name: '日本', nameEn: 'Japan', flag: '🇯🇵', lat: 36.0, lon: 138.0, capital: '东京', population: '1.25亿', area: '37.8万 km²', continent: '亚洲', desc: '位于东亚的岛国，发达的工业国家，以汽车、电子、动漫文化闻名于世。' },
    { name: '英国', nameEn: 'United Kingdom', flag: '🇬🇧', lat: 54.0, lon: -2.0, capital: '伦敦', population: '6770万', area: '24.4万 km²', continent: '欧洲', desc: '由英格兰、苏格兰、威尔士和北爱尔兰组成的联合王国，工业革命的发源地。' },
    { name: '法国', nameEn: 'France', flag: '🇫🇷', lat: 46.0, lon: 2.0, capital: '巴黎', population: '6780万', area: '64.3万 km²', continent: '欧洲', desc: '欧洲大陆最大的国家之一，以艺术、时尚、美食和浪漫文化著称。' },
    { name: '德国', nameEn: 'Germany', flag: '🇩🇪', lat: 51.0, lon: 9.0, capital: '柏林', population: '8330万', area: '35.7万 km²', continent: '欧洲', desc: '欧盟最大经济体，工业制造强国，以汽车、机械、化工享誉全球。' },
    { name: '俄罗斯', nameEn: 'Russia', flag: '🇷🇺', lat: 60.0, lon: 100.0, capital: '莫斯科', population: '1.44亿', area: '1709万 km²', continent: '欧亚', desc: '世界上面积最大的国家，横跨欧亚大陆，资源丰富，文化底蕴深厚。' },
    { name: '巴西', nameEn: 'Brazil', flag: '🇧🇷', lat: -14.0, lon: -51.0, capital: '巴西利亚', population: '2.15亿', area: '851万 km²', continent: '南美洲', desc: '南美洲最大的国家，拥有亚马逊雨林，足球与桑巴文化的故乡。' },
    { name: '印度', nameEn: 'India', flag: '🇮🇳', lat: 20.0, lon: 78.0, capital: '新德里', population: '14.2亿', area: '328万 km²', continent: '亚洲', desc: '南亚次大陆国家，世界第一人口大国，IT产业和宝莱坞电影享誉世界。' },
    { name: '澳大利亚', nameEn: 'Australia', flag: '🇦🇺', lat: -25.0, lon: 133.0, capital: '堪培拉', population: '2600万', area: '769万 km²', continent: '大洋洲', desc: '世界上唯一一个独占整块大陆的国家，自然资源和独特生态系统闻名于世。' },
    { name: '加拿大', nameEn: 'Canada', flag: '🇨🇦', lat: 56.0, lon: -106.0, capital: '渥太华', population: '3890万', area: '998万 km²', continent: '北美洲', desc: '世界上面积第二大的国家，多元文化国家，自然风光壮丽。' },
    { name: '埃及', nameEn: 'Egypt', flag: '🇪🇬', lat: 26.0, lon: 30.0, capital: '开罗', population: '1.05亿', area: '100万 km²', continent: '非洲', desc: '四大文明古国之一，金字塔与尼罗河文明的发源地，连接非洲与亚洲。' },
    { name: '南非', nameEn: 'South Africa', flag: '🇿🇦', lat: -30.0, lon: 25.0, capital: '比勒陀利亚', population: '6000万', area: '122万 km²', continent: '非洲', desc: '位于非洲最南端，拥有三个首都，经济发达，矿产资源丰富。' },
    { name: '韩国', nameEn: 'South Korea', flag: '🇰🇷', lat: 37.5, lon: 127.5, capital: '首尔', population: '5180万', area: '10万 km²', continent: '亚洲', desc: '东亚发达国家，电子科技、流行文化（K-pop）和韩剧享誉全球。' },
    { name: '意大利', nameEn: 'Italy', flag: '🇮🇹', lat: 42.0, lon: 12.5, capital: '罗马', population: '5900万', area: '30万 km²', continent: '欧洲', desc: '文艺复兴的发源地，时尚、艺术、美食与历史文化的瑰宝。' },
    { name: '西班牙', nameEn: 'Spain', flag: '🇪🇸', lat: 40.0, lon: -4.0, capital: '马德里', population: '4750万', area: '50.6万 km²', continent: '欧洲', desc: '位于伊比利亚半岛，拥有热情的弗拉门戈舞、足球文化和悠久的殖民历史。' },
    { name: '阿根廷', nameEn: 'Argentina', flag: '🇦🇷', lat: -38.0, lon: -64.0, capital: '布宜诺斯艾利斯', population: '4580万', area: '278万 km²', continent: '南美洲', desc: '南美洲第二大国，探戈、足球、牛肉和马尔贝克葡萄酒闻名世界。' },
    { name: '墨西哥', nameEn: 'Mexico', flag: '🇲🇽', lat: 23.0, lon: -102.0, capital: '墨西哥城', population: '1.28亿', area: '197万 km²', continent: '北美洲', desc: '玛雅与阿兹特克文明发源地，色彩斑斓的文化、美食和热情的人民。' },
    { name: '泰国', nameEn: 'Thailand', flag: '🇹🇭', lat: 15.0, lon: 100.0, capital: '曼谷', population: '7000万', area: '51.3万 km²', continent: '亚洲', desc: '东南亚旅游胜地，佛教文化深厚，以热带风光和美食著称。' },
    { name: '沙特阿拉伯', nameEn: 'Saudi Arabia', flag: '🇸🇦', lat: 24.0, lon: 45.0, capital: '利雅得', population: '3540万', area: '215万 km²', continent: '亚洲', desc: '阿拉伯半岛最大国家，世界石油储量最多的国家之一，伊斯兰教圣地所在。' },
];

// 大洲标签（最早显示，缩放 ≥ 1.05 即可见）
const CONTINENTS = [
    { name: '亚洲',    nameEn: 'Asia',          lat: 45,  lon: 90,   minScale: 1.05 },
    { name: '欧洲',    nameEn: 'Europe',        lat: 54,  lon: 15,   minScale: 1.05 },
    { name: '非洲',    nameEn: 'Africa',        lat: 5,   lon: 20,   minScale: 1.05 },
    { name: '北美洲',  nameEn: 'North America', lat: 45,  lon: -100, minScale: 1.05 },
    { name: '南美洲',  nameEn: 'South America', lat: -15, lon: -60,  minScale: 1.05 },
    { name: '大洋洲',  nameEn: 'Oceania',       lat: -25, lon: 135,  minScale: 1.05 },
    { name: '南极洲',  nameEn: 'Antarctica',    lat: -82, lon: 0,    minScale: 1.05 },
];

// 地理知识点（首都 / 河流 / 山脉 / 沙漠 / 地标 / 著名城市 / 海洋）
// type: capital(首都) river(河流) mountain(山脉) desert(沙漠) landmark(地标) city(城市) ocean(海洋) lake(湖)
const LANDMARKS = [
    // ========= 海洋（缩放 ≥ 1.15 显示） =========
    { name: '太平洋',     icon: '🌊', type: 'ocean', lat: 0,    lon: -150, minScale: 1.15 },
    { name: '大西洋',     icon: '🌊', type: 'ocean', lat: 0,    lon: -30,  minScale: 1.15 },
    { name: '印度洋',     icon: '🌊', type: 'ocean', lat: -15,  lon: 75,   minScale: 1.15 },
    { name: '北冰洋',     icon: '🧊', type: 'ocean', lat: 80,   lon: 0,    minScale: 1.15 },
    { name: '南海',       icon: '🌊', type: 'ocean', lat: 15,   lon: 115,  minScale: 1.6  },
    { name: '地中海',     icon: '🌊', type: 'ocean', lat: 35,   lon: 18,   minScale: 1.6  },
    { name: '加勒比海',   icon: '🌊', type: 'ocean', lat: 15,   lon: -75,  minScale: 1.6  },
    { name: '红海',       icon: '🌊', type: 'ocean', lat: 22,   lon: 38,   minScale: 1.7  },

    // ========= 首都（缩放 ≥ 1.4 显示） =========
    { name: '北京',       icon: '⭐', type: 'capital', lat: 39.9,  lon: 116.4, minScale: 1.4, country: '中国' },
    { name: '华盛顿',     icon: '⭐', type: 'capital', lat: 38.9,  lon: -77.0, minScale: 1.4, country: '美国' },
    { name: '东京',       icon: '⭐', type: 'capital', lat: 35.7,  lon: 139.7, minScale: 1.4, country: '日本' },
    { name: '伦敦',       icon: '⭐', type: 'capital', lat: 51.5,  lon: -0.1,  minScale: 1.4, country: '英国' },
    { name: '巴黎',       icon: '⭐', type: 'capital', lat: 48.9,  lon: 2.35,  minScale: 1.4, country: '法国' },
    { name: '柏林',       icon: '⭐', type: 'capital', lat: 52.5,  lon: 13.4,  minScale: 1.4, country: '德国' },
    { name: '莫斯科',     icon: '⭐', type: 'capital', lat: 55.75, lon: 37.6,  minScale: 1.4, country: '俄罗斯' },
    { name: '新德里',     icon: '⭐', type: 'capital', lat: 28.6,  lon: 77.2,  minScale: 1.4, country: '印度' },
    { name: '罗马',       icon: '⭐', type: 'capital', lat: 41.9,  lon: 12.5,  minScale: 1.4, country: '意大利' },
    { name: '马德里',     icon: '⭐', type: 'capital', lat: 40.4,  lon: -3.7,  minScale: 1.4, country: '西班牙' },
    { name: '开罗',       icon: '⭐', type: 'capital', lat: 30.0,  lon: 31.2,  minScale: 1.4, country: '埃及' },
    { name: '巴西利亚',   icon: '⭐', type: 'capital', lat: -15.8, lon: -47.9, minScale: 1.4, country: '巴西' },
    { name: '堪培拉',     icon: '⭐', type: 'capital', lat: -35.3, lon: 149.1, minScale: 1.4, country: '澳大利亚' },
    { name: '渥太华',     icon: '⭐', type: 'capital', lat: 45.4,  lon: -75.7, minScale: 1.4, country: '加拿大' },
    { name: '首尔',       icon: '⭐', type: 'capital', lat: 37.6,  lon: 127.0, minScale: 1.4, country: '韩国' },
    { name: '曼谷',       icon: '⭐', type: 'capital', lat: 13.75, lon: 100.5, minScale: 1.4, country: '泰国' },
    { name: '利雅得',     icon: '⭐', type: 'capital', lat: 24.7,  lon: 46.7,  minScale: 1.4, country: '沙特阿拉伯' },
    { name: '布宜诺斯艾利斯', icon: '⭐', type: 'capital', lat: -34.6, lon: -58.4, minScale: 1.4, country: '阿根廷' },
    { name: '墨西哥城',   icon: '⭐', type: 'capital', lat: 19.4,  lon: -99.1, minScale: 1.4, country: '墨西哥' },

    // ========= 大型河流（缩放 ≥ 1.5 显示） =========
    { name: '长江',       icon: '🌊', type: 'river', lat: 30.0,  lon: 112.0, minScale: 1.5, country: '中国' },
    { name: '黄河',       icon: '🌊', type: 'river', lat: 36.0,  lon: 110.0, minScale: 1.5, country: '中国' },
    { name: '尼罗河',     icon: '🌊', type: 'river', lat: 22.0,  lon: 31.5,  minScale: 1.5, country: '埃及' },
    { name: '亚马逊河',   icon: '🌊', type: 'river', lat: -3.5,  lon: -62,   minScale: 1.5, country: '巴西' },
    { name: '密西西比河', icon: '🌊', type: 'river', lat: 35.0,  lon: -91,   minScale: 1.5, country: '美国' },
    { name: '伏尔加河',   icon: '🌊', type: 'river', lat: 50.0,  lon: 46,    minScale: 1.5, country: '俄罗斯' },
    { name: '多瑙河',     icon: '🌊', type: 'river', lat: 45.0,  lon: 22,    minScale: 1.5 },
    { name: '莱茵河',     icon: '🌊', type: 'river', lat: 50.0,  lon: 7,     minScale: 1.5 },
    { name: '恒河',       icon: '🌊', type: 'river', lat: 25.5,  lon: 85,    minScale: 1.5, country: '印度' },
    { name: '湄公河',     icon: '🌊', type: 'river', lat: 13.0,  lon: 105,   minScale: 1.5 },
    { name: '刚果河',     icon: '🌊', type: 'river', lat: -1,    lon: 21,    minScale: 1.5 },
    { name: '叶尼塞河',   icon: '🌊', type: 'river', lat: 65,    lon: 88,    minScale: 1.6 },

    // ========= 著名山脉（缩放 ≥ 1.5 显示） =========
    { name: '喜马拉雅山', icon: '⛰️', type: 'mountain', lat: 28.0, lon: 84.0,  minScale: 1.5 },
    { name: '珠穆朗玛峰', icon: '🏔️', type: 'mountain', lat: 27.99, lon: 86.93, minScale: 1.7 },
    { name: '阿尔卑斯山', icon: '⛰️', type: 'mountain', lat: 46.5,  lon: 9.5,   minScale: 1.5 },
    { name: '安第斯山脉', icon: '⛰️', type: 'mountain', lat: -20,   lon: -68,   minScale: 1.5 },
    { name: '落基山脉',   icon: '⛰️', type: 'mountain', lat: 44,    lon: -110,  minScale: 1.5 },
    { name: '阿巴拉契亚山脉', icon: '⛰️', type: 'mountain', lat: 38,    lon: -80,   minScale: 1.7 },
    { name: '乌拉尔山脉', icon: '⛰️', type: 'mountain', lat: 60,    lon: 60,    minScale: 1.6 },
    { name: '天山山脉',   icon: '⛰️', type: 'mountain', lat: 42,    lon: 80,    minScale: 1.6 },
    { name: '富士山',     icon: '🗻', type: 'mountain', lat: 35.36, lon: 138.7, minScale: 1.7, country: '日本' },
    { name: '乞力马扎罗山', icon: '🏔️', type: 'mountain', lat: -3.07, lon: 37.35, minScale: 1.7 },

    // ========= 沙漠（缩放 ≥ 1.5 显示） =========
    { name: '撒哈拉沙漠', icon: '🏜️', type: 'desert', lat: 23,    lon: 13,    minScale: 1.5 },
    { name: '戈壁沙漠',   icon: '🏜️', type: 'desert', lat: 42,    lon: 105,   minScale: 1.6 },
    { name: '阿拉伯沙漠', icon: '🏜️', type: 'desert', lat: 25,    lon: 50,    minScale: 1.6 },
    { name: '阿塔卡马沙漠', icon: '🏜️', type: 'desert', lat: -24,  lon: -69,   minScale: 1.7 },
    { name: '维多利亚大沙漠', icon: '🏜️', type: 'desert', lat: -28, lon: 128,   minScale: 1.7 },

    // ========= 地标 / 古迹（缩放 ≥ 1.7 显示） =========
    { name: '万里长城',   icon: '🧱', type: 'landmark', lat: 40.43, lon: 116.57, minScale: 1.7, country: '中国' },
    { name: '金字塔',     icon: '🔺', type: 'landmark', lat: 29.98, lon: 31.13,  minScale: 1.7, country: '埃及' },
    { name: '埃菲尔铁塔', icon: '🗼', type: 'landmark', lat: 48.86, lon: 2.29,   minScale: 1.7, country: '法国' },
    { name: '自由女神像', icon: '🗽', type: 'landmark', lat: 40.69, lon: -74.05, minScale: 1.7, country: '美国' },
    { name: '泰姬陵',     icon: '🕌', type: 'landmark', lat: 27.17, lon: 78.04,  minScale: 1.7, country: '印度' },
    { name: '罗马斗兽场', icon: '🏛️', type: 'landmark', lat: 41.89, lon: 12.49,  minScale: 1.7, country: '意大利' },
    { name: '悉尼歌剧院', icon: '🎭', type: 'landmark', lat: -33.86, lon: 151.21, minScale: 1.7, country: '澳大利亚' },
    { name: '马丘比丘',   icon: '🏔️', type: 'landmark', lat: -13.16, lon: -72.55, minScale: 1.7 },
    { name: '克里姆林宫', icon: '🏛️', type: 'landmark', lat: 55.75, lon: 37.62,  minScale: 1.7, country: '俄罗斯' },

    // ========= 著名湖泊（缩放 ≥ 1.6 显示） =========
    { name: '里海',       icon: '💧', type: 'lake', lat: 41,    lon: 51,    minScale: 1.6 },
    { name: '贝加尔湖',   icon: '💧', type: 'lake', lat: 53.5,  lon: 108,   minScale: 1.6 },
    { name: '苏必利尔湖', icon: '💧', type: 'lake', lat: 47.7,  lon: -87.5, minScale: 1.7 },
    { name: '维多利亚湖', icon: '💧', type: 'lake', lat: -1,    lon: 33,    minScale: 1.7 },

    // ========= 主要城市（非首都，缩放 ≥ 1.6 显示） =========
    { name: '上海',       icon: '🏙️', type: 'city', lat: 31.23, lon: 121.47, minScale: 1.6, country: '中国' },
    { name: '香港',       icon: '🏙️', type: 'city', lat: 22.32, lon: 114.17, minScale: 1.7, country: '中国' },
    { name: '纽约',       icon: '🏙️', type: 'city', lat: 40.71, lon: -74.0,  minScale: 1.6, country: '美国' },
    { name: '洛杉矶',     icon: '🏙️', type: 'city', lat: 34.05, lon: -118.24, minScale: 1.7, country: '美国' },
    { name: '迪拜',       icon: '🏙️', type: 'city', lat: 25.2,  lon: 55.27,  minScale: 1.7 },
    { name: '新加坡',     icon: '🏙️', type: 'city', lat: 1.35,  lon: 103.82, minScale: 1.7 },
    { name: '伊斯坦布尔', icon: '🏙️', type: 'city', lat: 41.0,  lon: 28.97,  minScale: 1.7 },
    { name: '里约热内卢', icon: '🏙️', type: 'city', lat: -22.9, lon: -43.2,  minScale: 1.7, country: '巴西' },
    { name: '悉尼',       icon: '🏙️', type: 'city', lat: -33.87, lon: 151.21, minScale: 1.7, country: '澳大利亚' },
    { name: '开普敦',     icon: '🏙️', type: 'city', lat: -33.92, lon: 18.42,  minScale: 1.7, country: '南非' },

    // ========= 极地 / 特殊地理（缩放 ≥ 1.6 显示） =========
    { name: '北极',       icon: '🧭', type: 'pole', lat: 89,    lon: 0,     minScale: 1.6 },
    { name: '南极',       icon: '🧭', type: 'pole', lat: -89,   lon: 0,     minScale: 1.6 },
    { name: '赤道',       icon: '➖', type: 'line', lat: 0,     lon: -10,   minScale: 1.5 },
];

// 地理坐标转 3D 坐标
function latLonToVector3(lat, lon, radius = 1) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const x = -radius * Math.sin(phi) * Math.cos(theta);
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
}

// 创建地球纹理（程序化生成 - 备用方案）
function createEarthTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    // 海洋渐变
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    oceanGrad.addColorStop(0, '#0a3a6e');
    oceanGrad.addColorStop(0.5, '#1565a8');
    oceanGrad.addColorStop(1, '#0a3a6e');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 简化的陆地形状（大致轮廓）
    ctx.fillStyle = '#2d6a4f';
    const continents = [
        // [中心x%, 中心y%, 宽度%, 高度%]
        // 欧亚大陆
        { x: 0.55, y: 0.32, w: 0.32, h: 0.22, color: '#3a7d5f' },
        // 非洲
        { x: 0.52, y: 0.55, w: 0.10, h: 0.22, color: '#7a8c3f' },
        // 北美洲
        { x: 0.20, y: 0.32, w: 0.18, h: 0.22, color: '#3a7d5f' },
        // 南美洲
        { x: 0.30, y: 0.65, w: 0.08, h: 0.20, color: '#4a8c5f' },
        // 澳大利亚
        { x: 0.83, y: 0.72, w: 0.08, h: 0.06, color: '#9c7d3f' },
        // 格陵兰
        { x: 0.40, y: 0.18, w: 0.05, h: 0.08, color: '#e0e8ff' },
        // 南极洲
        { x: 0.5, y: 0.95, w: 0.5, h: 0.08, color: '#ffffff' },
    ];

    continents.forEach(c => {
        ctx.fillStyle = c.color;
        ctx.beginPath();
        ctx.ellipse(
            c.x * canvas.width,
            c.y * canvas.height,
            c.w * canvas.width,
            c.h * canvas.height,
            0, 0, Math.PI * 2
        );
        ctx.fill();
    });

    // 添加噪点纹理
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
        const noise = (Math.random() - 0.5) * 30;
        data[i] = Math.max(0, Math.min(255, data[i] + noise));
        data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + noise));
        data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + noise));
    }
    ctx.putImageData(imageData, 0, 0);

    return new THREE.CanvasTexture(canvas);
}

class EarthScene {
    constructor(canvas, labelsContainer = null) {
        this.canvas = canvas;
        this.labelsContainer = labelsContainer;
        this.autoRotate = true;
        this.showMarkers = true;
        this.markers = [];
        this.geoLabels = [];   // HTML 标签层
        this.targetRotationY = 0;
        this.targetRotationX = 0;
        this.targetScale = 1;
        this.currentScale = 1;
        // 平移偏移（屏幕坐标 -> 世界坐标），让用户可以把地球拖到屏幕任意位置
        this.targetPanX = 0;
        this.targetPanY = 0;
        this.currentPanX = 0;
        this.currentPanY = 0;
        this.onCountryClick = null;
        this.onCountryHover = null;
        this.hoveredCountry = null;

        this.init();
        this.createEarth();
        this.createMarkers();
        this.createGeoLabels();
        this.bindEvents();
        this.animate();
    }

    init() {
        // 场景
        this.scene = new THREE.Scene();

        // 相机
        const aspect = window.innerWidth / window.innerHeight;
        this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
        this.camera.position.set(0, 0, 4.5);

        // 渲染器（透明背景，叠在摄像头视频背景之上）
        // 关键说明：浏览器把 WebGL canvas 与下层 HTML 合成时，默认按
        // "预乘 alpha (premultipliedAlpha)" 处理。如果显式关掉
        // premultipliedAlpha: false，canvas 输出的 RGBA 在合成阶段会被错误地
        // 当成 "已预乘" 重新除法，导致地球贴图整体看起来发淡甚至完全透明，
        // 仅剩高亮的标记和云层可见——这正是用户截图看到的"玻璃地球"现象。
        // 因此必须保持 premultipliedAlpha 为默认值 true。
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: true,
        });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        // clearAlpha = 1（不透明黑底）会让地球之外的区域也变黑，遮住摄像头背景。
        // 这里用 clearAlpha = 1 + 不透明的星空 / 地球本体，
        // 可以彻底阻止"地球透出摄像头画面"。
        // 但用户希望保留摄像头作为外层背景，因此只保证地球本体范围不透明，
        // canvas 整体仍然透明 —— 通过下面的 earthBase 实心球来兜底。
        this.renderer.setClearColor(0x000000, 0);
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        // 关闭 ToneMapping，避免地球贴图色彩被压缩、看起来发淡发灰
        this.renderer.toneMapping = THREE.NoToneMapping;
        this.renderer.toneMappingExposure = 1.0;

        // 光照：仅使用均匀的环境光，让地球整体被均匀照亮（不分昼夜）
        const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
        this.scene.add(ambientLight);

        // 射线（用于点击）
        this.raycaster = new THREE.Raycaster();
        this.pointer = new THREE.Vector2();

        // 自适应
        window.addEventListener('resize', () => this.onResize());
    }

    createEarth() {
        // 地球组（用于整体旋转）
        this.earthGroup = new THREE.Group();
        this.scene.add(this.earthGroup);

        const loader = new THREE.TextureLoader();
        loader.crossOrigin = 'anonymous';
        const fallbackTexture = createEarthTexture();

        const tryLoadTexture = (urls, onLoad, srgb = true) => {
            const tryNext = (i) => {
                if (i >= urls.length) return;
                loader.load(
                    urls[i],
                    (tex) => {
                        tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
                        // 顶级过滤参数 -> 放大后依然清晰
                        const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
                        tex.anisotropy = Math.min(16, maxAniso);
                        tex.minFilter = THREE.LinearMipmapLinearFilter;
                        tex.magFilter = THREE.LinearFilter;
                        tex.generateMipmaps = true;
                        tex.needsUpdate = true;
                        onLoad(tex);
                    },
                    undefined,
                    () => tryNext(i + 1)
                );
            };
            tryNext(0);
        };

        // ==== 不透明底层：在地球本体内侧再放一颗稍小的实心球 ====
        // 作用：彻底阻止背景摄像头从海洋区域 / 贴图加载未完成时透过来
        // 使用深海蓝色，与地球海洋色调融合，即使主贴图加载失败也是一颗完整的"行星"
        const baseGeometry = new THREE.SphereGeometry(0.998, 64, 64);
        const baseMaterial = new THREE.MeshBasicMaterial({
            color: 0x0a2540,
            transparent: false,
            opacity: 1.0,
            depthWrite: true,
            depthTest: true,
            side: THREE.FrontSide,
        });
        this.earthBase = new THREE.Mesh(baseGeometry, baseMaterial);
        this.earthBase.renderOrder = -2;   // 最先渲染，确保任何半透明层都基于这层做混合
        this.earthGroup.add(this.earthBase);

        // ==== 地球本体：使用 MeshBasicMaterial 避免昼夜阴影，整体均匀照亮 ====
        // 显式声明完全不透明 + 写深度，确保地球是实心球体，不会透出背景摄像头画面
        const earthMaterial = new THREE.MeshBasicMaterial({
            map: fallbackTexture,
            transparent: false,
            opacity: 1.0,
            depthWrite: true,
            depthTest: true,
            side: THREE.FrontSide,
        });

        // 高分辨率球体（更细分，减少放大时的多边形棱角）
        const geometry = new THREE.SphereGeometry(1, 256, 256);
        this.earth = new THREE.Mesh(geometry, earthMaterial);
        this.earth.renderOrder = -1;   // 紧随 earthBase，先于云层/细节层
        this.earthGroup.add(this.earth);

        // 加载日间彩色贴图：本地优先(离线可用),在线时可回退到高清版
        tryLoadTexture([
            // 本地贴图(离线打包,file:// 也能用)
            './textures/earth_atmos_2048.jpg',
            // 在线高清增强(仅联网时)
            'https://eoimages.gsfc.nasa.gov/images/imagerecords/74000/74518/world.200412.3x5400x2700.jpg',
            'https://unpkg.com/three-globe@2.31.1/example/img/earth-blue-marble.jpg',
            'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg',
        ], (tex) => {
            earthMaterial.map = tex;
            earthMaterial.needsUpdate = true;
        });

        // ==== 凹凸贴图：放大时山脉、地形会有立体感 ====
        // 注：MeshBasicMaterial 不支持 normalMap，但我们可以加载到一个 emissive-style 的轻量层
        // 用第二个球体叠加地形细节，增强放大时的细节感
        const detailGeometry = new THREE.SphereGeometry(1.001, 256, 256);
        const detailMaterial = new THREE.MeshBasicMaterial({
            transparent: true,
            opacity: 0.0,         // 默认隐藏，缩放时按比例显示
            depthWrite: false,
            blending: THREE.NormalBlending,
            color: 0xffffff,
        });
        this.detailLayer = new THREE.Mesh(detailGeometry, detailMaterial);
        this.earthGroup.add(this.detailLayer);

        // 加载地形细节贴图（黑白，作为乘法混合层增强山脉/地形立体感）
        tryLoadTexture([
            './textures/earth_normal_2048.jpg',
            'https://unpkg.com/three-globe@2.31.1/example/img/earth-topology.png',
            'https://threejs.org/examples/textures/planets/earth_normal_2048.jpg',
        ], (tex) => {
            detailMaterial.map = tex;
            detailMaterial.needsUpdate = true;
        }, false);

        // ==== 云层（独立旋转） ====
        const cloudGeometry = new THREE.SphereGeometry(1.012, 96, 96);
        const cloudMaterial = new THREE.MeshBasicMaterial({
            transparent: true,
            opacity: 0.35,
            depthWrite: false,
            color: 0xffffff,
        });
        this.clouds = new THREE.Mesh(cloudGeometry, cloudMaterial);
        this.earthGroup.add(this.clouds);

        tryLoadTexture([
            './textures/earth_clouds_1024.png',
            'https://unpkg.com/three-globe@2.31.1/example/img/earth-clouds.png',
            'https://threejs.org/examples/textures/planets/earth_clouds_1024.png',
        ], (tex) => {
            cloudMaterial.map = tex;
            cloudMaterial.alphaMap = tex;
            cloudMaterial.needsUpdate = true;
        });

        // 注：已按用户需求移除蓝色大气层光晕与外层 glow

        // 星空背景粒子
        this.createStars();
    }

    createStars() {
        const starsGeometry = new THREE.BufferGeometry();
        const starsCount = 800;
        const positions = new Float32Array(starsCount * 3);
        for (let i = 0; i < starsCount; i++) {
            const r = 30 + Math.random() * 50;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = r * Math.cos(phi);
        }
        starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const starsMaterial = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 0.15,
            transparent: true,
            opacity: 0.8,
        });
        this.stars = new THREE.Points(starsGeometry, starsMaterial);
        this.scene.add(this.stars);
    }

    createMarkers() {
        this.markersGroup = new THREE.Group();
        this.earthGroup.add(this.markersGroup);

        // 共用一张柔光圆点贴图（径向高斯渐变），让 sprite 看起来是发光的小光点而不是硬边的多边形球
        const glowTexture = (() => {
            const c = document.createElement('canvas');
            c.width = c.height = 128;
            const g = c.getContext('2d');
            const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
            grad.addColorStop(0.00, 'rgba(255,255,255,1)');
            grad.addColorStop(0.20, 'rgba(180,255,255,0.95)');
            grad.addColorStop(0.45, 'rgba(80,220,255,0.55)');
            grad.addColorStop(0.75, 'rgba(0,180,255,0.18)');
            grad.addColorStop(1.00, 'rgba(0,180,255,0)');
            g.fillStyle = grad;
            g.fillRect(0, 0, 128, 128);
            return new THREE.CanvasTexture(c);
        })();

        COUNTRIES.forEach((country) => {
            const position = latLonToVector3(country.lat, country.lon, 1.005);

            // === 核心点：极小的实心高亮点（始终面向相机）===
            const coreMaterial = new THREE.SpriteMaterial({
                map: glowTexture,
                color: 0xffffff,
                transparent: true,
                opacity: 0.95,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
            });
            const marker = new THREE.Sprite(coreMaterial);
            marker.scale.set(0.022, 0.022, 1);
            marker.position.copy(position);
            marker.userData.country = country;
            marker.userData.baseScale = 0.022;

            // === 外层光晕：稍大的柔光，加法混合，营造灯塔光感 ===
            const haloMaterial = new THREE.SpriteMaterial({
                map: glowTexture,
                color: 0x22d3ee,
                transparent: true,
                opacity: 0.55,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
            });
            const pillar = new THREE.Sprite(haloMaterial);   // 沿用旧字段名 pillar，以兼容动画/可见性逻辑
            pillar.scale.set(0.05, 0.05, 1);
            pillar.position.copy(position);
            pillar.userData.baseScale = 0.05;

            // === 脉冲扩散环：贴在地球表面，向外扩散 ===
            const ringGeometry = new THREE.RingGeometry(0.018, 0.024, 48);
            const ringMaterial = new THREE.MeshBasicMaterial({
                color: 0x22d3ee,
                transparent: true,
                opacity: 0.6,
                side: THREE.DoubleSide,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
            });
            const ring = new THREE.Mesh(ringGeometry, ringMaterial);
            ring.position.copy(position).multiplyScalar(1.002);
            ring.lookAt(position.clone().multiplyScalar(2));
            ring.userData.baseScale = 1;

            this.markersGroup.add(marker);
            this.markersGroup.add(pillar);
            this.markersGroup.add(ring);

            this.markers.push({ marker, pillar, ring, country, position });
        });
    }

    // ============ 地理知识 HTML 标签层 ============
    createGeoLabels() {
        if (!this.labelsContainer) return;

        // 合并所有要显示的标签：大洲 + 国家中心 + LANDMARKS
        const all = [];

        // 大洲
        CONTINENTS.forEach(c => {
            all.push({
                kind: 'continent',
                type: 'continent',
                name: c.name,
                icon: '🌐',
                lat: c.lat,
                lon: c.lon,
                minScale: c.minScale,
                position: latLonToVector3(c.lat, c.lon, 1.02),
            });
        });

        // 国家中心（中等缩放）
        COUNTRIES.forEach(c => {
            all.push({
                kind: 'country',
                type: 'country',
                name: c.name,
                icon: c.flag,
                lat: c.lat,
                lon: c.lon,
                minScale: 1.25,
                country: c,
                position: latLonToVector3(c.lat, c.lon, 1.02),
            });
        });

        // 地理知识点
        LANDMARKS.forEach(lm => {
            all.push({
                kind: 'landmark',
                type: lm.type,
                name: lm.name,
                icon: lm.icon,
                lat: lm.lat,
                lon: lm.lon,
                minScale: lm.minScale,
                country: lm.country || null,
                position: latLonToVector3(lm.lat, lm.lon, 1.015),
            });
        });

        // 创建 DOM
        all.forEach(item => {
            const el = document.createElement('div');
            el.className = `geo-label geo-${item.type}`;
            el.innerHTML = `<span class="geo-ico">${item.icon}</span><span class="geo-txt">${item.name}</span>`;
            this.labelsContainer.appendChild(el);
            this.geoLabels.push({ ...item, el });
        });

        // 复用一个临时向量
        this._tmpVec = new THREE.Vector3();
    }

    // 每帧投影到屏幕
    updateGeoLabels() {
        if (!this.labelsContainer || this.geoLabels.length === 0) return;

        const w = window.innerWidth;
        const h = window.innerHeight;
        const cameraPos = this.camera.position;
        const scale = this.currentScale;

        // 标签层级阈值：currentScale 决定显示哪些标签
        // 标签默认隐藏；scale ≥ 1.05 才开始显示大洲；具体由各 item.minScale 决定
        for (const item of this.geoLabels) {
            const el = item.el;

            // 1. 缩放未到阈值 -> 隐藏
            if (scale < item.minScale) {
                if (el.style.display !== 'none') el.style.display = 'none';
                continue;
            }

            // 2. 计算世界坐标（earthGroup 的旋转 + 缩放）
            this._tmpVec.copy(item.position);
            this._tmpVec.applyMatrix4(this.earthGroup.matrixWorld);

            // 3. 背面剔除：标签的法向（从地心指向标签）必须朝向相机
            //    earthGroup 中心 = 世界原点；标签世界位置 - 相机位置 与 标签法向（标签位置 - 地心）的关系
            const toCamera = this._tmpVec.clone().sub(cameraPos).normalize();
            const normal = this._tmpVec.clone().normalize();
            const facing = -toCamera.dot(normal); // > 0 表示朝向相机
            if (facing < 0.05) {
                if (el.style.display !== 'none') el.style.display = 'none';
                continue;
            }

            // 4. 投影到屏幕
            const proj = this._tmpVec.clone().project(this.camera);
            // 在视口外 -> 隐藏
            if (proj.x < -1.1 || proj.x > 1.1 || proj.y < -1.1 || proj.y > 1.1 || proj.z > 1) {
                if (el.style.display !== 'none') el.style.display = 'none';
                continue;
            }

            const sx = (proj.x * 0.5 + 0.5) * w;
            const sy = (-proj.y * 0.5 + 0.5) * h;

            // 5. 显示并更新位置 + 透明度（边缘渐隐，更自然）
            el.style.display = 'flex';
            el.style.transform = `translate(-50%, -50%) translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
            // 越靠近边缘越淡
            const alpha = Math.max(0.25, Math.min(1, (facing - 0.05) / 0.45));
            el.style.opacity = alpha.toFixed(2);
        }
    }

    bindEvents() {
        // ====== 鼠标交互（PC） ======
        let isDragging = false;
        let dragMode = 'rotate'; // 'rotate' 旋转  |  'pan' 平移
        let prevX = 0, prevY = 0;
        let dragMoved = false;

        const onPointerDown = (e) => {
            // 只处理鼠标，触摸由独立逻辑处理
            if (e.pointerType && e.pointerType !== 'mouse') return;
            isDragging = true;
            dragMoved = false;
            // 右键 / 中键 / Shift+左键 / Ctrl+左键 / Alt+左键 -> 平移
            const isPan =
                (e.button !== undefined && (e.button === 1 || e.button === 2)) ||
                e.shiftKey || e.ctrlKey || e.altKey;
            dragMode = isPan ? 'pan' : 'rotate';

            prevX = e.clientX;
            prevY = e.clientY;
        };

        const onPointerMove = (e) => {
            // 只处理鼠标，触摸由独立逻辑处理
            if (e.pointerType && e.pointerType !== 'mouse') return;
            // 更新指针位置（用于拾取）
            this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
            this.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;

            if (isDragging) {
                const dx = e.clientX - prevX;
                const dy = e.clientY - prevY;
                if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved = true;

                if (dragMode === 'pan') {
                    const wpp = this._worldPerPixel();
                    this.targetPanX += dx * wpp;
                    this.targetPanY -= dy * wpp;
                    this._clampPan();
                } else {
                    this.targetRotationY += dx * 0.005;
                    this.targetRotationX += dy * 0.005;
                    this.targetRotationX = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, this.targetRotationX));
                    this.autoRotate = false;
                }
                prevX = e.clientX;
                prevY = e.clientY;
            }
        };

        const onPointerUp = (e) => {
            if (e.pointerType && e.pointerType !== 'mouse') return;
            if (isDragging && !dragMoved && dragMode === 'rotate') {
                this.handleClick();
            }
            isDragging = false;
        };

        const onWheel = (e) => {
            e.preventDefault();

            // 不同设备 deltaY 量纲差异极大：
            //   - 鼠标滚轮：每格 ±100（DOM_DELTA_PIXEL）
            //   - 触控板平滑滚动：每事件 ±2~10，但触发频率高（120Hz+）
            //   - DOM_DELTA_LINE：每行 ±3~5
            // 先把 deltaY 统一规约到"等效像素量"
            let dy = e.deltaY;
            if (e.deltaMode === 1) dy *= 16;          // LINE -> px
            else if (e.deltaMode === 2) dy *= window.innerHeight; // PAGE -> px

            // 用 tanh 软化：单次事件最多贡献相当于 |dy|=120 的效果，避免大滚轮一下子跳太多 → 顿挫感
            // 对小步长（触控板）几乎线性，对大步长（鼠标滚轮）平滑收敛
            const SOFT = 120;
            const softDy = Math.tanh(dy / SOFT) * SOFT;

            const oldScale = this.targetScale;
            // 步长系数：保持 0.0028 的整体强度
            let newScale = oldScale + softDy * -0.0028 * Math.max(1, oldScale);
            newScale = Math.max(0.6, Math.min(6.0, newScale));
            const factor = newScale / oldScale;
            if (factor === 1) return;

            // 鼠标在屏幕中相对屏幕中心的偏移（像素）
            const mx = e.clientX - window.innerWidth / 2;
            const my = e.clientY - window.innerHeight / 2;
            const wpp = this._worldPerPixel();
            // 鼠标在世界坐标系（z=0 平面）中的位置
            const worldMx = mx * wpp;
            const worldMy = -my * wpp;
            // 缩放前地球中心相对鼠标的偏移
            const offX = this.targetPanX - worldMx;
            const offY = this.targetPanY - worldMy;
            // 缩放后让该相对偏移按 factor 倍变化（保持鼠标下的世界点不动）
            this.targetPanX = worldMx + offX * factor;
            this.targetPanY = worldMy + offY * factor;
            this.targetScale = newScale;
            // ⚠️ 关键：不再在事件回调里强推 currentScale。
            // 高频 wheel 事件（特别是触控板）连续强推 0.7 会让画面出现一帧帧的"楼梯式"跳变，
            // 表现就是用户感受到的"顿挫"。把平滑完全交给 animate() 里的 lerp，
            // 配合下方提高后的插值系数（0.32），既跟手又不顿挫。
            this._clampPan();
        };

        this.canvas.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
        this.canvas.addEventListener('wheel', onWheel, { passive: false });
        // 屏蔽右键菜单，使其可以用于平移
        this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

        // ====== 触摸交互（移动端） ======
        // 单指：旋转地球
        // 双指捏合：缩放
        // 双指同向移动：平移
        // 单指轻点（未移动）：触发点击
        let touchMode = null;          // 'rotate' | 'pinch'
        let touchPrevX = 0, touchPrevY = 0;
        let touchStartDist = 0;
        let touchStartScale = 1;
        let touchPrevMidX = 0, touchPrevMidY = 0;
        let touchMoved = false;
        let touchStartTime = 0;
        let touchStartTouchX = 0, touchStartTouchY = 0;

        const getTouchDist = (t) => {
            const dx = t[0].clientX - t[1].clientX;
            const dy = t[0].clientY - t[1].clientY;
            return Math.sqrt(dx * dx + dy * dy);
        };
        const getTouchMid = (t) => ({
            x: (t[0].clientX + t[1].clientX) / 2,
            y: (t[0].clientY + t[1].clientY) / 2,
        });

        const onTouchStart = (e) => {
            e.preventDefault();
            touchMoved = false;
            touchStartTime = Date.now();
            const t = e.touches;
            if (t.length === 1) {
                touchMode = 'rotate';
                touchPrevX = t[0].clientX;
                touchPrevY = t[0].clientY;
                touchStartTouchX = t[0].clientX;
                touchStartTouchY = t[0].clientY;
                // 单指落下时把 pointer 同步过来，便于落下即点击
                this.pointer.x = (t[0].clientX / window.innerWidth) * 2 - 1;
                this.pointer.y = -(t[0].clientY / window.innerHeight) * 2 + 1;
            } else if (t.length >= 2) {
                touchMode = 'pinch';
                touchStartDist = getTouchDist(t);
                touchStartScale = this.targetScale;
                const mid = getTouchMid(t);
                touchPrevMidX = mid.x;
                touchPrevMidY = mid.y;
                touchMoved = true; // 双指意图明确不是点击
            }
        };

        const onTouchMove = (e) => {
            e.preventDefault();
            const t = e.touches;
            if (touchMode === 'rotate' && t.length === 1) {
                const dx = t[0].clientX - touchPrevX;
                const dy = t[0].clientY - touchPrevY;
                if (Math.abs(t[0].clientX - touchStartTouchX) > 6 ||
                    Math.abs(t[0].clientY - touchStartTouchY) > 6) {
                    touchMoved = true;
                }
                this.targetRotationY += dx * 0.006;
                this.targetRotationX += dy * 0.006;
                this.targetRotationX = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, this.targetRotationX));
                this.autoRotate = false;
                touchPrevX = t[0].clientX;
                touchPrevY = t[0].clientY;
                // 同步 pointer
                this.pointer.x = (t[0].clientX / window.innerWidth) * 2 - 1;
                this.pointer.y = -(t[0].clientY / window.innerHeight) * 2 + 1;
            } else if (touchMode === 'pinch' && t.length >= 2) {
                const mid = getTouchMid(t);
                // 1) 缩放（以双指中点为锚点局部放大）
                const dist = getTouchDist(t);
                if (touchStartDist > 0) {
                    const oldScale = this.targetScale;
                    const newScale = Math.max(0.6, Math.min(6.0, touchStartScale * (dist / touchStartDist)));
                    const factor = newScale / oldScale;
                    if (factor !== 1) {
                        const mxp = mid.x - window.innerWidth / 2;
                        const myp = mid.y - window.innerHeight / 2;
                        const wpp0 = this._worldPerPixel();
                        const worldMx = mxp * wpp0;
                        const worldMy = -myp * wpp0;
                        const offX = this.targetPanX - worldMx;
                        const offY = this.targetPanY - worldMy;
                        this.targetPanX = worldMx + offX * factor;
                        this.targetPanY = worldMy + offY * factor;
                        this.targetScale = newScale;
                    }
                }
                // 2) 双指中点位移 -> 平移
                const mdx = mid.x - touchPrevMidX;
                const mdy = mid.y - touchPrevMidY;
                const wpp = this._worldPerPixel();
                this.targetPanX += mdx * wpp;
                this.targetPanY -= mdy * wpp;
                this._clampPan();
                touchPrevMidX = mid.x;
                touchPrevMidY = mid.y;
            }
        };

        const onTouchEnd = (e) => {
            // 单指轻点（短时间且未移动）-> 触发点击
            if (touchMode === 'rotate' && !touchMoved && (Date.now() - touchStartTime) < 350) {
                this.handleClick();
            }
            // 如果剩余 1 指（双指变单指），切回 rotate 模式
            if (e.touches && e.touches.length === 1) {
                touchMode = 'rotate';
                touchPrevX = e.touches[0].clientX;
                touchPrevY = e.touches[0].clientY;
                touchMoved = true;
            } else if (!e.touches || e.touches.length === 0) {
                touchMode = null;
            }
        };

        this.canvas.addEventListener('touchstart', onTouchStart, { passive: false });
        this.canvas.addEventListener('touchmove', onTouchMove, { passive: false });
        this.canvas.addEventListener('touchend', onTouchEnd, { passive: false });
        this.canvas.addEventListener('touchcancel', onTouchEnd, { passive: false });
    }

    // 屏幕像素 -> three 世界单位换算（基于当前相机 FOV 和距离）
    _worldPerPixel() {
        const dist = this.camera.position.z;
        const vFov = (this.camera.fov * Math.PI) / 180;
        const worldHeight = 2 * Math.tan(vFov / 2) * dist;
        return worldHeight / window.innerHeight;
    }

    // 限制地球不会被拖出屏幕太远（保持地球至少在屏幕内可见）
    _clampPan() {
        const wpp = this._worldPerPixel();
        // 屏幕半宽/半高（世界坐标）
        const halfW = (window.innerWidth / 2) * wpp;
        const halfH = (window.innerHeight / 2) * wpp;
        // 地球当前世界半径（球体半径 1，乘以缩放）
        const r = 1 * (this.targetScale || 1);
        // 允许地球中心移到屏幕边缘外，但保留一小部分仍在屏幕内
        const marginRatio = 0.6; // 允许把 60% 的球体推出屏幕
        const maxX = halfW + r * marginRatio;
        const maxY = halfH + r * marginRatio;
        if (this.targetPanX > maxX) this.targetPanX = maxX;
        if (this.targetPanX < -maxX) this.targetPanX = -maxX;
        if (this.targetPanY > maxY) this.targetPanY = maxY;
        if (this.targetPanY < -maxY) this.targetPanY = -maxY;
    }

    handleClick() {
        this.raycaster.setFromCamera(this.pointer, this.camera);
        const markerMeshes = this.markers.map(m => m.marker);
        const intersects = this.raycaster.intersectObjects(markerMeshes);

        if (intersects.length > 0) {
            const country = intersects[0].object.userData.country;
            if (this.onCountryClick) this.onCountryClick(country);
            return country;
        }

        // 检测点击地球（找最近的国家）
        const earthIntersects = this.raycaster.intersectObject(this.earth);
        if (earthIntersects.length > 0) {
            const point = earthIntersects[0].point;
            // 转回到地球本地坐标系
            const localPoint = this.earthGroup.worldToLocal(point.clone());
            // 找最近的国家
            let nearestCountry = null;
            let minDist = Infinity;
            this.markers.forEach(m => {
                const dist = localPoint.distanceTo(m.position);
                if (dist < minDist && dist < 0.25) {
                    minDist = dist;
                    nearestCountry = m.country;
                }
            });
            if (nearestCountry && this.onCountryClick) {
                this.onCountryClick(nearestCountry);
                return nearestCountry;
            }
        }
        return null;
    }

    // 检测当前指针指向的国家（hover）
    checkHover() {
        this.raycaster.setFromCamera(this.pointer, this.camera);
        const markerMeshes = this.markers.map(m => m.marker);
        const intersects = this.raycaster.intersectObjects(markerMeshes);

        const newHovered = intersects.length > 0 ? intersects[0].object.userData.country : null;
        if (newHovered !== this.hoveredCountry) {
            this.hoveredCountry = newHovered;
            if (this.onCountryHover) this.onCountryHover(newHovered);
        }
    }

    // 由手势控制旋转（增量）
    rotateBy(dx, dy) {
        this.targetRotationY += dx;
        this.targetRotationX += dy;
        this.targetRotationX = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, this.targetRotationX));
        this.autoRotate = false;
    }

    // 由手势控制缩放
    scaleBy(factor) {
        this.targetScale *= factor;
        this.targetScale = Math.max(0.6, Math.min(6.0, this.targetScale));
    }

    // 设置自动旋转
    setAutoRotate(value) {
        this.autoRotate = value;
    }

    toggleAutoRotate() {
        this.autoRotate = !this.autoRotate;
        return this.autoRotate;
    }

    setMarkersVisible(visible) {
        this.showMarkers = visible;
        this.markersGroup.visible = visible;
        if (this.labelsContainer) {
            this.labelsContainer.style.display = visible ? '' : 'none';
        }
    }

    toggleMarkers() {
        this.setMarkersVisible(!this.showMarkers);
        return this.showMarkers;
    }

    reset() {
        this.targetRotationX = 0;
        this.targetRotationY = 0;
        this.targetScale = 1;
        this.targetPanX = 0;
        this.targetPanY = 0;
        this.autoRotate = true;
    }

    // 由手势的归一化坐标触发点击
    triggerClickAt(normX, normY) {
        this.pointer.x = normX;
        this.pointer.y = normY;
        return this.handleClick();
    }

    onResize() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const time = Date.now() * 0.001;

        // 自动旋转
        if (this.autoRotate) {
            this.targetRotationY += 0.0015;
        }

        // 平滑插值（旋转保持温和；缩放/平移用较高 lerp 系数，配合 onWheel 的软化跳变，做到既跟手又顺滑）
        this.earthGroup.rotation.y += (this.targetRotationY - this.earthGroup.rotation.y) * 0.08;
        this.earthGroup.rotation.x += (this.targetRotationX - this.earthGroup.rotation.x) * 0.08;
        this.currentScale += (this.targetScale - this.currentScale) * 0.32;
        this.earthGroup.scale.setScalar(this.currentScale);
        // 平移插值并应用到地球组的位置
        this.currentPanX += (this.targetPanX - this.currentPanX) * 0.34;
        this.currentPanY += (this.targetPanY - this.currentPanY) * 0.34;
        this.earthGroup.position.set(this.currentPanX, this.currentPanY, 0);

        // 细节层透明度：放大越多，地形细节越明显
        if (this.detailLayer) {
            // scale = 1 时透明；放大时小幅增加，避免乘法混合让地球整体发灰
            const detailOpacity = Math.max(0, Math.min(0.25, (this.currentScale - 1.0) * 0.2));
            this.detailLayer.material.opacity = detailOpacity;
        }

        // 标记动画（脉冲）
        this.markers.forEach((m, i) => {
            const phase = time * 1.6 + i * 0.7;
            // 核心点：极轻微呼吸（不让光点明显变大）
            const corePulse = 1 + Math.sin(phase) * 0.08;
            const cs = m.marker.userData.baseScale * corePulse;
            m.marker.scale.set(cs, cs, 1);

            // 光晕：轻微呼吸 + 透明度起伏
            const haloPulse = 1 + Math.sin(phase) * 0.18;
            const hs = m.pillar.userData.baseScale * haloPulse;
            m.pillar.scale.set(hs, hs, 1);
            m.pillar.material.opacity = 0.45 + Math.sin(phase) * 0.18;

            // 脉冲扩散环：从内向外扩散并淡出
            const ringPulse = 1 + (Math.sin(phase) + 1) * 0.55;   // 1.0 ~ 2.1
            m.ring.scale.setScalar(ringPulse);
            m.ring.material.opacity = 0.55 - Math.sin(phase) * 0.35;

            // 高亮 hover 的国家
            const isHovered = this.hoveredCountry && this.hoveredCountry === m.country;
            const accentColor = isHovered ? 0xfde047 : 0x22d3ee;   // 悬停时变金色
            m.marker.material.color.setHex(isHovered ? 0xffffff : 0xffffff);
            m.pillar.material.color.setHex(accentColor);
            m.ring.material.color.setHex(accentColor);
        });

        // 星空缓慢自转
        if (this.stars) this.stars.rotation.y += 0.0001;

        // 云层独立旋转（比地球稍快，营造真实感）
        if (this.clouds) {
            this.clouds.rotation.y += 0.0006;
        }

        this.checkHover();

        // 更新 earthGroup 的世界矩阵，确保 HTML 标签投影使用最新位置
        this.earthGroup.updateMatrixWorld(true);
        this.updateGeoLabels();

        this.renderer.render(this.scene, this.camera);
    }
}

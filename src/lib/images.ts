// ============================================================
// Unsplash 高质量真实照片 — 半导体/企业/团队场景
// 使用 Unsplash Source API, 免费、无需 key
// 格式: https://images.unsplash.com/photo-{id}?w={width}&h={height}&fit=crop&auto=format
// ============================================================

const BASE = 'https://images.unsplash.com'

export const images = {
  // 办公室/团队场景
  office: {
    team: `${BASE}/photo-1522071820081-009f0129c71c?w=800&h=500&fit=crop&auto=format`,
    meeting: `${BASE}/photo-1600880292203-757bb62b4baf?w=800&h=500&fit=crop&auto=format`,
    workspace: `${BASE}/photo-1497366216548-37526070297c?w=800&h=500&fit=crop&auto=format`,
  },

  // 实验室/质检/芯片检测
  lab: {
    inspection: `${BASE}/photo-1581091226825-a6a2a5aee158?w=800&h=500&fit=crop&auto=format`,
    microscope: `${BASE}/photo-1532094349884-543bc11b234d?w=800&h=500&fit=crop&auto=format`,
    testing: `${BASE}/photo-1532188363366-3a1b2acb4ee0?w=800&h=500&fit=crop&auto=format`,
  },

  // 仓库/物流/供应链
  warehouse: {
    storage: `${BASE}/photo-1553413077-190dd3058710?w=800&h=500&fit=crop&auto=format`,
    logistics: `${BASE}/photo-1586528116311-ad8dd3c8310d?w=800&h=500&fit=crop&auto=format`,
  },

  // 证书/资质/荣誉
  cert: {
    certificate: `${BASE}/photo-1450101499163-c8848c66ca85?w=600&h=450&fit=crop&auto=format`,
    award: `${BASE}/photo-1567427017941-bc3b8b9d51b9?w=600&h=450&fit=crop&auto=format`,
  },

  // 全球/地图/网络
  global: {
    network: `${BASE}/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop&auto=format`,
    world: `${BASE}/photo-1526778548025-fa2f459cd5c0?w=800&h=500&fit=crop&auto=format`,
  },

  // 芯片/电子元件
  chip: {
    board: `${BASE}/photo-1518770660439-4636190af475?w=800&h=500&fit=crop&auto=format`,
    components: `${BASE}/photo-1555664424-778a1e5e1b48?w=800&h=500&fit=crop&auto=format`,
  },
} as const

// 备用：如果 Unsplash 加载失败，返回空字符串（不阻塞页面）
export function img(src: string, alt: string) {
  return { src, alt }
}

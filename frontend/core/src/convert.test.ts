import { describe, expect, it } from 'vitest';
import { documentToXML } from './convert';
import type { DesignerDocument } from './types';

/** DI 航点必须 dock 在形状边界：userTask 宽 100，出边起点是 x+100 而非中心
 * x+50——中心 dock 的 DI 线会从方块内部穿出、压在节点标签上。 */
describe('documentToXML DI waypoints', () => {
  const doc: DesignerDocument = {
    version: 1,
    key: 't',
    name: 't',
    nodes: [
      { id: 'start', type: 'startEvent', ui: { x: 160, y: 100 } },
      { id: 'task', type: 'userTask', name: '审批', ui: { x: 360, y: 100 } },
      { id: 'end', type: 'endEvent', ui: { x: 560, y: 100 } },
    ],
    edges: [
      { id: 'f1', source: 'start', target: 'task' },
      { id: 'f2', source: 'task', target: 'end' },
    ],
  };

  it('出边起点 = 源节点右边界（userTask 为 x+100，不是中心 x+50），y=行中心', () => {
    const xml = documentToXML(doc);
    // start(160,100) 右边界 x=196；task(360,100) 右边界 x=460；行中心 y=140
    expect(xml).toContain('<di:waypoint x="196" y="140"/>');
    expect(xml).toContain('<di:waypoint x="460" y="140"/>');
    expect(xml).not.toContain('x="410"'); // 旧的中心 dock（360+50）
  });

  it('入边终点 = 目标节点左边界，y=行中心（水平连线）', () => {
    const xml = documentToXML(doc);
    expect(xml).toContain('<di:waypoint x="360" y="140"/>'); // task 左边界
    expect(xml).toContain('<di:waypoint x="560" y="140"/>'); // end 左边界
  });

  it('矮形状（事件）边界按行高 80 垂直居中——与连线 y 轴对齐', () => {
    const xml = documentToXML(doc);
    // start 事件 y = 100 + (80-36)/2 = 122（中心 140 = 行中心）
    expect(xml).toContain('<dc:Bounds x="160" y="122" width="36" height="36"/>');
    // task 恰好 80 高：y 不偏移
    expect(xml).toContain('<dc:Bounds x="360" y="100" width="100" height="80"/>');
  });
});

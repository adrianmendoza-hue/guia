export type OAId = 'OA16' | 'OA17' | 'OA18' | 'OA19' | 'OA20';

export interface OAInfo {
  id: OAId;
  code: string;
  shortTitle: string;
  description: string;
  keyFormula: string;
}

export type DiagramId =
  | 'q1_protractor'
  | 'q2_estimate_obtuse'
  | 'q3_right_triangle_ext'
  | 'q4_prism_net'
  | 'q5_cube_3d'
  | 'q6_cube_net_options'
  | 'q7_square_prism_net'
  | 'q8_prism_meters'
  | 'q9_complementary'
  | 'q10_intersecting_lines'
  | 'q11_prism_volume'
  | 'q12_cube_net_face_area'
  | 'q13_parallel_corresponding'
  | 'q14_triangle_exterior'
  | 'q15_quad_sum'
  | 'q16_vertical_angles'
  | 'q17_cube_net_edge'
  | 'q18_tall_prism_volume'
  | 'q19_unit_cubes'
  | 'q20_parallel_supplementary'
  | 'q21_classify_acute';

export interface MultipleChoiceQuestion {
  id: number;
  oa: OAId;
  prompt: string;
  diagram: DiagramId;
  options: {
    letter: 'A' | 'B' | 'C' | 'D';
    label: string;
  }[];
  correctLetter: 'A' | 'B' | 'C' | 'D';
  hint: string;
  explanation: string;
}

export interface MatchingItem {
  id: string;
  label: string;
  correctOptionNumber: number;
  angleDeg: number;
  contextType: 'ramp' | 'roof' | 'ladder' | 'pole';
}

export interface AngleClassificationItem {
  id: string;
  letter: string;
  angleDeg: number;
  rotationDeg: number;
  correct: 'lt90' | 'gt90';
}

export interface PolygonAngleProblem {
  id: string;
  title: string;
  type: 'triangle1' | 'triangle2' | 'quadrilateral';
  variableName: string;
  correctValue: number;
  hint: string;
  explanation: string;
}

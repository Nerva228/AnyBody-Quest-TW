export const BODY_ATLAS_ZONES = [
  {
    id: 'head-neck',
    label: '頭頸 (Head & Neck)',
    shortLabel: '頭頸',
    cx: 120,
    cy: 42,
    icon: '🧠',
    ammrPaths: [
      'AMMR/Body/AAUHuman/Trunk/SegmentsCervicalSpine.any',
      'AMMR/Application/Examples/MaxForceNeckModel',
      'AMMR/Application/Examples/SeatedHumanFullWithNeck'
    ],
    outputs: [
      'Main.HumanModel.BodyModel.SelectedOutput.Trunk.JointReactionForce.C0C1',
      'Main.HumanModel.BodyModel.Interface.Trunk.NeckExtension'
    ],
    metrics: ['C0–C7 椎間盤壓迫力', '航太/頭盔負荷力矩', '頸椎屈伸與側彎 DOF'],
    lessonIds: ['01', '02', '14'],
    sandboxPreset: 'spine-exo',
    paperTags: ['spine', 'exoskeleton', 'aerospace']
  },
  {
    id: 'shoulder-arm',
    label: '肩臂與手 (Shoulder & Arm)',
    shortLabel: '肩臂',
    cx: 170,
    cy: 98,
    icon: '💪',
    ammrPaths: [
      'AMMR/Body/AAUHuman/Arm',
      'AMMR/Application/Examples/ArmCurl',
      'AMMR/Application/Examples/ShoulderBag',
      'AMMR/Application/Examples/WheelChairRancho'
    ],
    outputs: [
      'Main.HumanModel.BodyModel.SelectedOutput.Right.ShoulderArm.JointReactionForce.GlenohumeralJoint_GH_Distraction',
      'Main.HumanModel.BodyModel.SelectedOutput.Right.ShoulderArm.JointReactionForce.GlenohumeralJoint_GH_AnteriorPosterior'
    ],
    metrics: ['GH 穩定比（剪力/壓迫力）', '旋轉肌袖撕裂代償', 'YXY 歐拉角避開肩關節鎖死'],
    lessonIds: ['03', '07', '15'],
    sandboxPreset: 'shoulder-rehab',
    paperTags: ['shoulder', 'rehab', 'upper-limb']
  },
  {
    id: 'spine-trunk',
    label: '脊椎與軀幹 (Spine & Trunk)',
    shortLabel: '脊椎',
    cx: 120,
    cy: 132,
    icon: '🦾',
    ammrPaths: [
      'AMMR/Body/AAUHuman/Trunk',
      'AMMR/Application/Examples/StandingLift',
      'AMMR/Application/Examples/ExoskeletonTrunk',
      'AMMR/Application/Examples/SpineFixationWithForceDepKinematics'
    ],
    outputs: [
      'Main.HumanModel.BodyModel.SelectedOutput.Trunk.JointReactionForce.L4L5Compression',
      'Main.HumanModel.BodyModel.SelectedOutput.Trunk.JointReactionForce.L4L5Shear',
      'Main.HumanModel.BodyModel.SelectedOutput.Trunk.JointMoment.L4L5FlexionExtension'
    ],
    metrics: ['L4/L5 壓迫與剪力（NIOSH 3400 N）', '腹內壓 IAP 卸載貢獻', '被動/主動背部外骨骼減負 %'],
    lessonIds: ['05', '08', '14'],
    sandboxPreset: 'spine-exo',
    paperTags: ['spine', 'exoskeleton', 'ergonomics']
  },
  {
    id: 'pelvis-hip',
    label: '骨盆與髖 (Pelvis & Hip)',
    shortLabel: '骨盆髖',
    cx: 120,
    cy: 186,
    icon: '🦴',
    ammrPaths: [
      'AMMR/Body/AAUHuman/LegTLEM2.1',
      'AMMR/Application/Examples/SeatedHuman',
      'AMMR/Application/Examples/THA-KneeBendDemo'
    ],
    outputs: [
      'Main.HumanModel.BodyModel.SelectedOutput.Right.Leg.JointReactionForce.Hip_MediolateralForce',
      'Main.HumanModel.BodyModel.SelectedOutput.Right.Leg.JointReactionForce.Hip_ProximoDistalForce'
    ],
    metrics: ['髖關節接觸力 HCF（BW 倍數）', '骨盆傾角與腰骨盆節律', '坐墊/划船滑座接觸反力'],
    lessonIds: ['02', '04', '12', '16'],
    sandboxPreset: 'rowing',
    paperTags: ['hip', 'ergometer', 'fea']
  },
  {
    id: 'knee-ankle',
    label: '膝與踝 (Knee & Ankle)',
    shortLabel: '膝踝',
    cx: 144,
    cy: 274,
    icon: '🦵',
    ammrPaths: [
      'AMMR/Application/Examples/KneeForcesExample',
      'AMMR/Application/Examples/KneeSimulator',
      'AMMR/Application/MocapExamples/Plug-in-gait_Simple',
      'AMMR/Application/Examples/LegPressMachine'
    ],
    outputs: [
      'Main.HumanModel.BodyModel.SelectedOutput.Right.Leg.JointReactionForce.Knee_ProximoDistalForce',
      'Main.HumanModel.BodyModel.SelectedOutput.Right.Leg.JointReactionForce.Ankle_ProximoDistalForce'
    ],
    metrics: ['內外側膝室負荷分配 (M-L)', 'FDK 韌帶應變與 TKA 接觸力', '無測力板 GRF Prediction 誤差'],
    lessonIds: ['10', '11', '18', '20'],
    sandboxPreset: 'rotation-driver',
    paperTags: ['knee', 'gait', 'fdk', 'fea']
  },
  {
    id: 'rowing-wholebody',
    label: '全身划船測功儀 (Rowing Ergometer)',
    shortLabel: '划船全身',
    cx: 66,
    cy: 162,
    icon: '🚣',
    ammrPaths: [
      'AMMR/Application/Examples/SeatedHuman',
      'AMMR/Application/Examples/CrossTrainer',
      'AMMR/Application/Examples/BikeModel',
      'anyscript-demos/ClassExamples/AnyMetabModel.any'
    ],
    outputs: [
      'Main.Studies.InverseDynamicStudy.Output.Pmet',
      'Main.Studies.InverseDynamicStudy.Output.Pmet2',
      'Main.HumanModel.BodyModel.SelectedOutput.Trunk.JointReactionForce.L4L5Compression'
    ],
    metrics: ['Catch→Drive→Finish→Recovery 四期姿態', '上肢/軀幹/下肢分區代謝功耗 Pmet2', '閉鏈手把/滑座/腳踏反力平衡'],
    lessonIds: ['09', '16', '17', '19'],
    sandboxPreset: 'rowing',
    paperTags: ['rowing', 'ergometer', 'metabolic']
  }
];

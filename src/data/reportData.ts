// Mock data for report prototype

export const projectInfo = {
  projectName: "대전산업단지 재생에너지 통합설계 프로젝트",
  siteName: "대전산업단지",
  address: "대전광역시 중구 용전동 일원",
  selectedBuildings: 43,
  totalBuildings: 69,
  analysisObjective: ["전기요금 절감", "RE100 대응", "탄소중립"],
  analysisStartDate: "2024-01-01",
  analysisEndDate: "2024-12-31",
  reportDate: "2025-06-25",
  totalArea: 1250000, // ㎡
  contractPower: 4500, // kW
  annualEnergyConsumption: 29978974, // kWh
  peakDemandPower: 4353, // kW
};

export const buildingListData = [
  { id: 1, address: "대전광역시 중구 용전동 123-1", company: "삼성전자 협력업체", industrial: "전기·전자", area: 28500, status: "데이터 완보" },
  { id: 2, address: "대전광역시 중구 용전동 125-2", company: "LG디스플레이", industrial: "전기·전자", area: 32000, status: "데이터 완보" },
  { id: 3, address: "대전광역시 중구 용전동 130-3", company: "현대모터스", industrial: "금속가공", area: 18500, status: "데이터 완보" },
  { id: 4, address: "대전광역시 중구 용전동 135-4", company: "SK하이닉스 협력업체", industrial: "전기·전자", area: 25000, status: "데이터 완보" },
  { id: 5, address: "대전광역시 중구 용전동 140-5", company: "대전물류센터", industrial: "물류", area: 45000, status: "데이터 완보" },
];

// 시간별 부하 데이터 (0시~23시)
export const hourlyLoadData = [
  { hour: "00:00", load: 2100, avgLoad: 2150 },
  { hour: "01:00", load: 1950, avgLoad: 2000 },
  { hour: "02:00", load: 1850, avgLoad: 1900 },
  { hour: "03:00", load: 1750, avgLoad: 1800 },
  { hour: "04:00", load: 1680, avgLoad: 1700 },
  { hour: "05:00", load: 1750, avgLoad: 1750 },
  { hour: "06:00", load: 2050, avgLoad: 2000 },
  { hour: "07:00", load: 2800, avgLoad: 2750 },
  { hour: "08:00", load: 3650, avgLoad: 3600 },
  { hour: "09:00", load: 3850, avgLoad: 3800 },
  { hour: "10:00", load: 4000, avgLoad: 3950 },
  { hour: "11:00", load: 4100, avgLoad: 4050 },
  { hour: "12:00", load: 3900, avgLoad: 3850 },
  { hour: "13:00", load: 3750, avgLoad: 3700 },
  { hour: "14:00", load: 3950, avgLoad: 3900 },
  { hour: "15:00", load: 4150, avgLoad: 4100 },
  { hour: "16:00", load: 4250, avgLoad: 4200 },
  { hour: "17:00", load: 4100, avgLoad: 4050 },
  { hour: "18:00", load: 3450, avgLoad: 3400 },
  { hour: "19:00", load: 2850, avgLoad: 2800 },
  { hour: "20:00", load: 2400, avgLoad: 2350 },
  { hour: "21:00", load: 2200, avgLoad: 2150 },
  { hour: "22:00", load: 2150, avgLoad: 2100 },
  { hour: "23:00", load: 2200, avgLoad: 2150 },
];

// 월별 전력사용량 데이터
export const monthlyConsumptionData = [
  { month: "1월", consumption: 2890000, peak: 4350 },
  { month: "2월", consumption: 2750000, peak: 4320 },
  { month: "3월", consumption: 2450000, peak: 4100 },
  { month: "4월", consumption: 2280000, peak: 3900 },
  { month: "5월", consumption: 2350000, peak: 3950 },
  { month: "6월", consumption: 2680000, peak: 4150 },
  { month: "7월", consumption: 3100000, peak: 4300 },
  { month: "8월", consumption: 3250000, peak: 4353 },
  { month: "9월", consumption: 2950000, peak: 4200 },
  { month: "10월", consumption: 2520000, peak: 4050 },
  { month: "11월", consumption: 2380000, peak: 3900 },
  { month: "12월", consumption: 2908974, peak: 4350 },
];

// 산업별 에너지 통계
export const industryStatisticsData = [
  { industry: "전기·전자", consumption: 8950000, percentage: 29.8 },
  { industry: "금속가공", consumption: 7280000, percentage: 24.3 },
  { industry: "물류", consumption: 5650000, percentage: 18.8 },
  { industry: "식품제조", consumption: 4380000, percentage: 14.6 },
  { industry: "화학", consumption: 3718974, percentage: 12.4 },
];

// 기상 시간별 데이터
export const weatherHourlyData = [
  { hour: "00:00", ghi: 0, temperature: 8.2, humidity: 72, windSpeed: 2.1, dewpoint: 3.5, pressure: 1013.2 },
  { hour: "01:00", ghi: 0, temperature: 7.9, humidity: 73, windSpeed: 2.0, dewpoint: 3.2, pressure: 1013.5 },
  { hour: "02:00", ghi: 0, temperature: 7.5, humidity: 74, windSpeed: 1.9, dewpoint: 2.8, pressure: 1013.8 },
  { hour: "03:00", ghi: 0, temperature: 7.2, humidity: 75, windSpeed: 2.0, dewpoint: 2.5, pressure: 1014.0 },
  { hour: "04:00", ghi: 0, temperature: 6.9, humidity: 76, windSpeed: 2.1, dewpoint: 2.2, pressure: 1014.2 },
  { hour: "05:00", ghi: 5, temperature: 6.8, humidity: 76, windSpeed: 2.2, dewpoint: 2.1, pressure: 1014.3 },
  { hour: "06:00", ghi: 35, temperature: 7.5, humidity: 74, windSpeed: 2.3, dewpoint: 2.8, pressure: 1014.1 },
  { hour: "07:00", ghi: 95, temperature: 8.8, humidity: 71, windSpeed: 2.5, dewpoint: 3.5, pressure: 1013.9 },
  { hour: "08:00", ghi: 185, temperature: 10.5, humidity: 68, windSpeed: 2.8, dewpoint: 4.2, pressure: 1013.6 },
  { hour: "09:00", ghi: 310, temperature: 12.8, humidity: 65, windSpeed: 3.2, dewpoint: 5.2, pressure: 1013.2 },
  { hour: "10:00", ghi: 450, temperature: 14.9, humidity: 62, windSpeed: 3.5, dewpoint: 6.2, pressure: 1012.8 },
  { hour: "11:00", ghi: 580, temperature: 16.8, humidity: 59, windSpeed: 3.6, dewpoint: 7.1, pressure: 1012.4 },
  { hour: "12:00", ghi: 680, temperature: 18.2, humidity: 57, windSpeed: 3.5, dewpoint: 7.8, pressure: 1012.0 },
  { hour: "13:00", ghi: 720, temperature: 18.9, humidity: 56, windSpeed: 3.3, dewpoint: 8.2, pressure: 1011.8 },
  { hour: "14:00", ghi: 710, temperature: 18.5, humidity: 57, windSpeed: 3.1, dewpoint: 8.0, pressure: 1011.9 },
  { hour: "15:00", ghi: 650, temperature: 17.8, humidity: 59, windSpeed: 2.9, dewpoint: 7.5, pressure: 1012.1 },
  { hour: "16:00", ghi: 540, temperature: 16.5, humidity: 61, windSpeed: 2.8, dewpoint: 6.8, pressure: 1012.4 },
  { hour: "17:00", ghi: 380, temperature: 15.2, humidity: 64, windSpeed: 2.7, dewpoint: 6.1, pressure: 1012.7 },
  { hour: "18:00", ghi: 180, temperature: 13.5, humidity: 66, windSpeed: 2.6, dewpoint: 5.2, pressure: 1013.0 },
  { hour: "19:00", ghi: 40, temperature: 12.2, humidity: 68, windSpeed: 2.5, dewpoint: 4.5, pressure: 1013.2 },
  { hour: "20:00", ghi: 5, temperature: 11.0, humidity: 70, windSpeed: 2.4, dewpoint: 3.8, pressure: 1013.4 },
  { hour: "21:00", ghi: 0, temperature: 9.8, humidity: 71, windSpeed: 2.3, dewpoint: 3.1, pressure: 1013.6 },
  { hour: "22:00", ghi: 0, temperature: 8.9, humidity: 72, windSpeed: 2.2, dewpoint: 3.2, pressure: 1013.7 },
  { hour: "23:00", ghi: 0, temperature: 8.5, humidity: 72, windSpeed: 2.1, dewpoint: 3.4, pressure: 1013.5 },
];

// PV 시간별 발전 데이터
export const pvHourlyData = [
  { hour: "00:00", pvOutput: 0, poaIrradiance: 0, systemEfficiency: 0 },
  { hour: "01:00", pvOutput: 0, poaIrradiance: 0, systemEfficiency: 0 },
  { hour: "02:00", pvOutput: 0, poaIrradiance: 0, systemEfficiency: 0 },
  { hour: "03:00", pvOutput: 0, poaIrradiance: 0, systemEfficiency: 0 },
  { hour: "04:00", pvOutput: 0, poaIrradiance: 0, systemEfficiency: 0 },
  { hour: "05:00", pvOutput: 2, poaIrradiance: 5, systemEfficiency: 0.5 },
  { hour: "06:00", pvOutput: 12, poaIrradiance: 38, systemEfficiency: 1.1 },
  { hour: "07:00", pvOutput: 38, poaIrradiance: 102, systemEfficiency: 2.3 },
  { hour: "08:00", pvOutput: 85, poaIrradiance: 198, systemEfficiency: 3.2 },
  { hour: "09:00", pvOutput: 155, poaIrradiance: 335, systemEfficiency: 3.5 },
  { hour: "10:00", pvOutput: 248, poaIrradiance: 485, systemEfficiency: 3.8 },
  { hour: "11:00", pvOutput: 340, poaIrradiance: 625, systemEfficiency: 3.9 },
  { hour: "12:00", pvOutput: 398, poaIrradiance: 735, systemEfficiency: 3.9 },
  { hour: "13:00", pvOutput: 428, poaIrradiance: 785, systemEfficiency: 3.9 },
  { hour: "14:00", pvOutput: 420, poaIrradiance: 768, systemEfficiency: 3.9 },
  { hour: "15:00", pvOutput: 385, poaIrradiance: 702, systemEfficiency: 3.8 },
  { hour: "16:00", pvOutput: 320, poaIrradiance: 585, systemEfficiency: 3.7 },
  { hour: "17:00", pvOutput: 225, poaIrradiance: 410, systemEfficiency: 3.5 },
  { hour: "18:00", pvOutput: 105, poaIrradiance: 195, systemEfficiency: 3.2 },
  { hour: "19:00", pvOutput: 18, poaIrradiance: 43, systemEfficiency: 2.0 },
  { hour: "20:00", pvOutput: 2, poaIrradiance: 5, systemEfficiency: 0.8 },
  { hour: "21:00", pvOutput: 0, poaIrradiance: 0, systemEfficiency: 0 },
  { hour: "22:00", pvOutput: 0, poaIrradiance: 0, systemEfficiency: 0 },
  { hour: "23:00", pvOutput: 0, poaIrradiance: 0, systemEfficiency: 0 },
];

// PV 월별 발전 데이터
export const pvMonthlyData = [
  { month: "1월", pvGeneration: 120000, load: 2890000, poaIrradiance: 95000 },
  { month: "2월", pvGeneration: 135000, load: 2750000, poaIrradiance: 105000 },
  { month: "3월", pvGeneration: 180000, load: 2450000, poaIrradiance: 145000 },
  { month: "4월", pvGeneration: 210000, load: 2280000, poaIrradiance: 170000 },
  { month: "5월", pvGeneration: 235000, load: 2350000, poaIrradiance: 190000 },
  { month: "6월", pvGeneration: 220000, load: 2680000, poaIrradiance: 175000 },
  { month: "7월", pvGeneration: 240000, load: 3100000, poaIrradiance: 195000 },
  { month: "8월", pvGeneration: 245000, load: 3250000, poaIrradiance: 200000 },
  { month: "9월", pvGeneration: 215000, load: 2950000, poaIrradiance: 170000 },
  { month: "10월", pvGeneration: 180000, load: 2520000, poaIrradiance: 145000 },
  { month: "11월", pvGeneration: 125000, load: 2380000, poaIrradiance: 100000 },
  { month: "12월", pvGeneration: 110000, load: 2908974, poaIrradiance: 88000 },
];

// ESS 운영 데이터 (시간별)
export const essOperationData = [
  { hour: "00:00", soc: 45, charge: 0, discharge: 85 },
  { hour: "01:00", soc: 40, charge: 0, discharge: 65 },
  { hour: "02:00", soc: 35, charge: 0, discharge: 55 },
  { hour: "03:00", soc: 30, charge: 0, discharge: 45 },
  { hour: "04:00", soc: 25, charge: 0, discharge: 38 },
  { hour: "05:00", soc: 22, charge: 0, discharge: 20 },
  { hour: "06:00", soc: 25, charge: 15, discharge: 0 },
  { hour: "07:00", soc: 35, charge: 85, discharge: 0 },
  { hour: "08:00", soc: 50, charge: 120, discharge: 0 },
  { hour: "09:00", soc: 60, charge: 180, discharge: 0 },
  { hour: "10:00", soc: 68, charge: 250, discharge: 0 },
  { hour: "11:00", soc: 75, charge: 320, discharge: 0 },
  { hour: "12:00", soc: 82, charge: 380, discharge: 0 },
  { hour: "13:00", soc: 88, charge: 420, discharge: 0 },
  { hour: "14:00", soc: 90, charge: 400, discharge: 0 },
  { hour: "15:00", soc: 87, charge: 350, discharge: 20 },
  { hour: "16:00", soc: 85, charge: 280, discharge: 50 },
  { hour: "17:00", soc: 78, charge: 150, discharge: 120 },
  { hour: "18:00", soc: 65, charge: 0, discharge: 280 },
  { hour: "19:00", soc: 52, charge: 0, discharge: 240 },
  { hour: "20:00", soc: 40, charge: 0, discharge: 180 },
  { hour: "21:00", soc: 32, charge: 0, discharge: 130 },
  { hour: "22:00", soc: 28, charge: 0, discharge: 95 },
  { hour: "23:00", soc: 25, charge: 0, discharge: 75 },
];

// 경제성 분석 현금흐름 데이터
export const cashflowData = [
  { year: 0, investmentCost: -2500000000, operatingCost: 0, savingAmount: 0, netCashflow: -2500000000, cumulativeCashflow: -2500000000 },
  { year: 1, investmentCost: 0, operatingCost: -45000000, savingAmount: 280000000, netCashflow: 235000000, cumulativeCashflow: -2265000000 },
  { year: 2, investmentCost: 0, operatingCost: -45000000, savingAmount: 280000000, netCashflow: 235000000, cumulativeCashflow: -2030000000 },
  { year: 3, investmentCost: 0, operatingCost: -45000000, savingAmount: 285000000, netCashflow: 240000000, cumulativeCashflow: -1790000000 },
  { year: 4, investmentCost: 0, operatingCost: -45000000, savingAmount: 285000000, netCashflow: 240000000, cumulativeCashflow: -1550000000 },
  { year: 5, investmentCost: 0, operatingCost: -46000000, savingAmount: 290000000, netCashflow: 244000000, cumulativeCashflow: -1306000000 },
  { year: 6, investmentCost: 0, operatingCost: -46000000, savingAmount: 290000000, netCashflow: 244000000, cumulativeCashflow: -1062000000 },
  { year: 7, investmentCost: 0, operatingCost: -47000000, savingAmount: 295000000, netCashflow: 248000000, cumulativeCashflow: -814000000 },
  { year: 8, investmentCost: 0, operatingCost: -47000000, savingAmount: 295000000, netCashflow: 248000000, cumulativeCashflow: -566000000 },
  { year: 9, investmentCost: 0, operatingCost: -48000000, savingAmount: 300000000, netCashflow: 252000000, cumulativeCashflow: -314000000 },
  { year: 10, investmentCost: 0, operatingCost: -48000000, savingAmount: 305000000, netCashflow: 257000000, cumulativeCashflow: -57000000 },
  { year: 11, investmentCost: 0, operatingCost: -49000000, savingAmount: 310000000, netCashflow: 261000000, cumulativeCashflow: 204000000 },
  { year: 12, investmentCost: 0, operatingCost: -49000000, savingAmount: 310000000, netCashflow: 261000000, cumulativeCashflow: 465000000 },
  { year: 13, investmentCost: 0, operatingCost: -50000000, savingAmount: 315000000, netCashflow: 265000000, cumulativeCashflow: 730000000 },
  { year: 14, investmentCost: 0, operatingCost: -50000000, savingAmount: 315000000, netCashflow: 265000000, cumulativeCashflow: 995000000 },
  { year: 15, investmentCost: 0, operatingCost: -51000000, savingAmount: 320000000, netCashflow: 269000000, cumulativeCashflow: 1264000000 },
  { year: 16, investmentCost: 0, operatingCost: -51000000, savingAmount: 325000000, netCashflow: 274000000, cumulativeCashflow: 1538000000 },
  { year: 17, investmentCost: 0, operatingCost: -52000000, savingAmount: 325000000, netCashflow: 273000000, cumulativeCashflow: 1811000000 },
  { year: 18, investmentCost: 0, operatingCost: -52000000, savingAmount: 330000000, netCashflow: 278000000, cumulativeCashflow: 2089000000 },
  { year: 19, investmentCost: 0, operatingCost: -53000000, savingAmount: 330000000, netCashflow: 277000000, cumulativeCashflow: 2366000000 },
  { year: 20, investmentCost: 0, operatingCost: -53000000, savingAmount: 335000000, netCashflow: 282000000, cumulativeCashflow: 2648000000 },
];

// CO2 감축 데이터
export const co2ReductionData = [
  { year: 1, annualReduction: 820, cumulativeReduction: 820 },
  { year: 2, annualReduction: 820, cumulativeReduction: 1640 },
  { year: 3, annualReduction: 835, cumulativeReduction: 2475 },
  { year: 4, annualReduction: 835, cumulativeReduction: 3310 },
  { year: 5, annualReduction: 850, cumulativeReduction: 4160 },
  { year: 6, annualReduction: 850, cumulativeReduction: 5010 },
  { year: 7, annualReduction: 865, cumulativeReduction: 5875 },
  { year: 8, annualReduction: 865, cumulativeReduction: 6740 },
  { year: 9, annualReduction: 880, cumulativeReduction: 7620 },
  { year: 10, annualReduction: 880, cumulativeReduction: 8500 },
  { year: 11, annualReduction: 895, cumulativeReduction: 9395 },
  { year: 12, annualReduction: 895, cumulativeReduction: 10290 },
  { year: 13, annualReduction: 910, cumulativeReduction: 11200 },
  { year: 14, annualReduction: 910, cumulativeReduction: 12110 },
  { year: 15, annualReduction: 925, cumulativeReduction: 13035 },
  { year: 16, annualReduction: 925, cumulativeReduction: 13960 },
  { year: 17, annualReduction: 940, cumulativeReduction: 14900 },
  { year: 18, annualReduction: 940, cumulativeReduction: 15840 },
  { year: 19, annualReduction: 955, cumulativeReduction: 16795 },
  { year: 20, annualReduction: 955, cumulativeReduction: 17750 },
];

// 열 네트워크 데이터
export const thermalNetworkData = {
  monthlyHeatLoad: [
    { month: "1월", heatLoad: 2850 },
    { month: "2월", heatLoad: 2650 },
    { month: "3월", heatLoad: 1850 },
    { month: "4월", heatLoad: 950 },
    { month: "5월", heatLoad: 450 },
    { month: "6월", heatLoad: 280 },
    { month: "7월", heatLoad: 350 },
    { month: "8월", heatLoad: 320 },
    { month: "9월", heatLoad: 580 },
    { month: "10월", heatLoad: 1250 },
    { month: "11월", heatLoad: 2150 },
    { month: "12월", heatLoad: 2880 },
  ],
  heatSourceDistribution: [
    { source: "PVT", percentage: 35, value: 2100 },
    { source: "ST", percentage: 20, value: 1200 },
    { source: "히트펌프", percentage: 30, value: 1800 },
    { source: "기타", percentage: 15, value: 900 },
  ],
};

// 주요 지표 요약
export const keyMetrics = {
  energyConsumption: 29978974,
  pvGeneration: 1850000,
  re100Achievement: 45.1,
  energyIndependence: 32.5,
  selfConsumptionRate: 86.7,
  peakReductionRate: 18.4,
  electricitySavings: 280000000,
  co2AnnualReduction: 820,
  co2CumulativeReduction: 16400,
  pvCapacity: 1200,
  essCapacity: 2000,
  pcsCapacity: 500,
  pvtCapacity: 300,
  pvUtilizationRate: 17.6,
  npv: 430000000,
  irr: 8.2,
  paybackPeriod: 7.8,
  avgAmbientTemp: 11.6,
  avgHumidity: 70.2,
  avgWindSpeed: 3.5,
  atmosphericPressure: 1013.8,
  annualGHI: 1455799,
};

// 시설 설계 정보
export const facilityDesign = {
  pv: {
    capacity: 1200,
    installationType: "지붕형",
    angle: 20,
    area: 8500,
    efficiency: 18.5,
    manufacturer: "삼성 400W",
    quantity: 3000,
  },
  ess: {
    capacity: 2000,
    pcsCapacity: 500,
    chargeStrategy: "주간 PV 잉여전력 충전",
    dischargeStrategy: "피크 시간대 및 저녁 방전",
    targetSOCRange: "20~90%",
    peakReductionOperation: true,
  },
  pvt: {
    capacity: 300,
    installationType: "벽면형",
    angle: 30,
    area: 2000,
    thermalEfficiency: 45,
  },
  st: {
    capacity: 0,
    status: "미적용",
  },
};

// 경제성 분석 조건
export const economicConditions = {
  analysisYear: 20,
  discountRate: 4.5,
  electricityRate: 160,
  recPrice: 70000,
  smp: 130,
  capex: 2500000000,
  opex: 45000000,
  maintenance: 18000000,
  equipment: 8000000,
  residualValue: 150000000,
};

// Monthly Metrics 테이블 데이터
export const monthlyMetrics = [
  {
    month: "1월",
    consumption: 2890000,
    generation: 120000,
    selfConsumption: 103800,
    gridPower: 2786200,
    excessPower: 16200,
  },
  {
    month: "2월",
    consumption: 2750000,
    generation: 135000,
    selfConsumption: 117045,
    gridPower: 2632955,
    excessPower: 17955,
  },
  {
    month: "3월",
    consumption: 2450000,
    generation: 180000,
    selfConsumption: 156060,
    gridPower: 2293940,
    excessPower: 23940,
  },
  {
    month: "4월",
    consumption: 2280000,
    generation: 210000,
    selfConsumption: 182070,
    gridPower: 2097930,
    excessPower: 27930,
  },
  {
    month: "5월",
    consumption: 2350000,
    generation: 235000,
    selfConsumption: 203605,
    gridPower: 2146395,
    excessPower: 31395,
  },
  {
    month: "6월",
    consumption: 2680000,
    generation: 220000,
    selfConsumption: 190640,
    gridPower: 2489360,
    excessPower: 29360,
  },
  {
    month: "7월",
    consumption: 3100000,
    generation: 240000,
    selfConsumption: 208080,
    gridPower: 2891920,
    excessPower: 31920,
  },
  {
    month: "8월",
    consumption: 3250000,
    generation: 245000,
    selfConsumption: 212435,
    gridPower: 3037565,
    excessPower: 32565,
  },
  {
    month: "9월",
    consumption: 2950000,
    generation: 215000,
    selfConsumption: 186305,
    gridPower: 2763695,
    excessPower: 28695,
  },
  {
    month: "10월",
    consumption: 2520000,
    generation: 180000,
    selfConsumption: 156060,
    gridPower: 2363940,
    excessPower: 23940,
  },
  {
    month: "11월",
    consumption: 2380000,
    generation: 125000,
    selfConsumption: 108375,
    gridPower: 2271625,
    excessPower: 16625,
  },
  {
    month: "12월",
    consumption: 2908974,
    generation: 110000,
    selfConsumption: 95370,
    gridPower: 2813604,
    excessPower: 14630,
  },
];

// Annual Metrics 테이블 데이터
export const annualMetrics = [
  {
    metric: "총 전력 소비량",
    value: 29978974,
    unit: "kWh",
  },
  {
    metric: "총 PV 발전량",
    value: 1850000,
    unit: "kWh",
  },
  {
    metric: "자가소비량",
    value: 1605205,
    unit: "kWh",
  },
  {
    metric: "계통 구매량",
    value: 28373769,
    unit: "kWh",
  },
  {
    metric: "잉여전력량",
    value: 244795,
    unit: "kWh",
  },
  {
    metric: "자가소비율",
    value: 86.7,
    unit: "%",
  },
  {
    metric: "에너지 자립률",
    value: 32.5,
    unit: "%",
  },
  {
    metric: "평균 시스템 효율",
    value: 17.6,
    unit: "%",
  },
];

// 월별 주소별 전력사용량 비교
export const monthlyAddressComparison = [
  {
    month: "1월",
    avgConsumption: 2890000,
    building1: 450000,
    building2: 480000,
    building3: 380000,
  },
  {
    month: "2월",
    avgConsumption: 2750000,
    building1: 430000,
    building2: 460000,
    building3: 360000,
  },
  {
    month: "3월",
    avgConsumption: 2450000,
    building1: 385000,
    building2: 410000,
    building3: 325000,
  },
  {
    month: "4월",
    avgConsumption: 2280000,
    building1: 360000,
    building2: 380000,
    building3: 300000,
  },
  {
    month: "5월",
    avgConsumption: 2350000,
    building1: 370000,
    building2: 395000,
    building3: 310000,
  },
  {
    month: "6월",
    avgConsumption: 2680000,
    building1: 420000,
    building2: 450000,
    building3: 355000,
  },
  {
    month: "7월",
    avgConsumption: 3100000,
    building1: 485000,
    building2: 520000,
    building3: 410000,
  },
  {
    month: "8월",
    avgConsumption: 3250000,
    building1: 510000,
    building2: 545000,
    building3: 430000,
  },
  {
    month: "9월",
    avgConsumption: 2950000,
    building1: 460000,
    building2: 495000,
    building3: 390000,
  },
  {
    month: "10월",
    avgConsumption: 2520000,
    building1: 395000,
    building2: 425000,
    building3: 335000,
  },
  {
    month: "11월",
    avgConsumption: 2380000,
    building1: 375000,
    building2: 400000,
    building3: 315000,
  },
  {
    month: "12월",
    avgConsumption: 2908974,
    building1: 455000,
    building2: 485000,
    building3: 383974,
  },
];

// 시간대별 주소별 평균 부하 프로파일
export const hourlyAddressProfile = [
  {
    hour: "00:00",
    avgLoad: 2150,
    building1: 340,
    building2: 365,
    building3: 288,
  },
  {
    hour: "03:00",
    avgLoad: 1800,
    building1: 286,
    building2: 306,
    building3: 241,
  },
  {
    hour: "06:00",
    avgLoad: 2000,
    building1: 318,
    building2: 340,
    building3: 268,
  },
  {
    hour: "09:00",
    avgLoad: 3800,
    building1: 604,
    building2: 646,
    building3: 509,
  },
  {
    hour: "12:00",
    avgLoad: 3850,
    building1: 612,
    building2: 655,
    building3: 516,
  },
  {
    hour: "15:00",
    avgLoad: 4100,
    building1: 652,
    building2: 698,
    building3: 550,
  },
  {
    hour: "18:00",
    avgLoad: 3400,
    building1: 541,
    building2: 579,
    building3: 456,
  },
  {
    hour: "21:00",
    avgLoad: 2150,
    building1: 342,
    building2: 366,
    building3: 288,
  },
];

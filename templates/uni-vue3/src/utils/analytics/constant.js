// 埋点上报开关：默认关闭，接入自己的日志服务后再开启
export const ANALYTICS_ENABLED = import.meta.env.VITE_ANALYTICS_ENABLED === 'true'

// 日志项目名，统一在 .env 中配置
export const LOG_CONFIG = {
	1: {
		pro: import.meta.env.VITE_ANALYTICS_LOG_PRO_1 || '',
		dev: import.meta.env.VITE_ANALYTICS_LOG_DEV_1 || ''
	},
	2: {
		pro: import.meta.env.VITE_ANALYTICS_LOG_PRO_2 || '',
		dev: import.meta.env.VITE_ANALYTICS_LOG_DEV_2 || ''
	},
	3: {
		pro: import.meta.env.VITE_ANALYTICS_LOG_PRO_3 || '',
		dev: import.meta.env.VITE_ANALYTICS_LOG_DEV_3 || ''
	}
}
// 日志服务地址，统一在 .env 中配置；留空时不会发起上报请求
export const LOG_HOST = {
	1: import.meta.env.VITE_ANALYTICS_LOG_HOST_1 || '',
	2: import.meta.env.VITE_ANALYTICS_LOG_HOST_2 || '',
	3: import.meta.env.VITE_ANALYTICS_LOG_HOST_3 || ''
}

export const POINT_CHANNEL = '2' //渠道字段，英文名称channel，渠道类型：APP :2
/**
 * 埋点类型
 */
export const pointType = {
	// 通用埋点
	COMMON: '1',
	// 行为埋点
	ACTION: '2',
	// 数据埋点
	DATA: '3'
}

/**
 * 日志类型
 */
export const logType = {
	/** entry 新项目接入SDK (架构用，防止非授权域名接入SDK) */
	ENTRY: 'entry',
	/** pv 页面访问 */
	PV: 'pv',
	/** click 页面点击事件 */
	CLICK: 'click',
	/** api 接口请求 */
	API: 'api',
	/** resource资源加载 */
	RESOURCE: 'resource',
	/** js-error 控制台错误 */
	JSERROR: 'js-error',
	/** pos-callback 硬件信息上报 */
	POSCALLBACK: 'pos-callback',
	/** pos-warn 硬件告警 */
	POSWARN: 'pos-warn',
	/** business-point 个性化埋点 */
	BUSINESSPOINT: 'business-point'
}

/**
 * 操作类型
 */
export const actionType = {
	/** sw表示加载页面[show] */
	SHOW: 'sw',
	/** ck表示点击[click] */
	CLICK: 'ck',
	/** ex表示退出[exit]（杀进程、进入后台>30min、当前页面静止不操作时间>30min、登陆用户退出账号） */
	EXIT: 'ex',
	/** in表示输入框[input] */
	INPUT: 'in',
	/** pv表示访问 */
	PV: 'pv'
}

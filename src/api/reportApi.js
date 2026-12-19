import { axiosClient } from './axiosClient'

const getData = (response) => response.data

export const reportApi = {
  getDashboard: () => axiosClient.get('/reports/dashboard').then(getData),
  /** `filters` is { from, to, byMonth }. */
  getReport: (name, filters) => axiosClient.get(`/reports/${name}`, { params: filters }).then(getData),
  getReportCsv: (name, filters) =>
    axiosClient
      .get(`/reports/${name}`, { params: { ...filters, format: 'csv' }, responseType: 'blob' })
      .then(getData),
}

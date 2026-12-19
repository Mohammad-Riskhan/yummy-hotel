import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { settingApi } from '@/api/settingApi'

const SETTINGS_KEY = ['settings']

export const useSettings = () =>
  useQuery({ queryKey: SETTINGS_KEY, queryFn: settingApi.getSettings })

const useSettingsMutation = (mutationFn) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: (settings) => queryClient.setQueryData(SETTINGS_KEY, settings),
  })
}

export const useUpdateSettings = () => useSettingsMutation(settingApi.updateSettings)
export const useUploadLogo = () => useSettingsMutation(settingApi.uploadLogo)
export const useRemoveLogo = () => useSettingsMutation(settingApi.removeLogo)

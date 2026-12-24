export function exportCsv(name: string, header: string[], rows: (string|number)[][]) {
    const escape=(value:string|number)=>'"'+String(value).replaceAll('"','""')+'"'
    const content='\uFEFF'+[header,...rows].map(row=>row.map(escape).join(';')).join('\r\n')
    const url=URL.createObjectURL(new Blob([content],{type:'text/csv;charset=utf-8'}))
    const link=document.createElement('a')
    link.href=url
    link.download=name
    link.click()
    setTimeout(()=>URL.revokeObjectURL(url),1000)
}

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://qijsmetoncxdshgrregm.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFpanNtZXRvbmN4ZHNoZ3JyZWdtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5NDUxMjYsImV4cCI6MjA5MzUyMTEyNn0.KT5HdOzEtTNhyauzO2xPgP6Aw1udwhB5TweTB-cZdFU"

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
const { data, error } = await supabase
.from('estudiantes')
.select('*')
if (error) {
console.log('Error:' , error)
} else {
console.log('Datos:' , data)
}
}
obtenerEstudiantes()

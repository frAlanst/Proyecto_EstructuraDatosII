import { createClient } from '@supabase/supabase-js';
import { supabaseConfig } from './supabase.config';
export const configured = /^https:\/\//.test(supabaseConfig.url) && !supabaseConfig.url.includes('TU-PROYECTO') && !!supabaseConfig.key && !supabaseConfig.key.includes('TU_CLAVE_PUBLICA');
export const supabase = createClient(configured ? supabaseConfig.url : 'https://example.supabase.co', configured ? supabaseConfig.key : 'not-configured', {auth:{persistSession:configured,autoRefreshToken:configured,detectSessionInUrl:configured}});
export function requireConfig(){if(!configured)throw new Error('Configura la URL y la clave pública de Supabase en src/app/core/supabase.config.ts.');}

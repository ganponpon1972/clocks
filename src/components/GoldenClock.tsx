'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

type TimeState = {
    hours: number
    minutes: number
    seconds: number
    digital: string
    dateDisplay: string
}

export const GoldenClock = () => {
    const [time, setTime] = useState<TimeState | null>(null)

    useEffect(() => {
        const update = () => {
            const now = new Date()
            const hrs = now.getHours()
            const mins = now.getMinutes()
            const secs = now.getSeconds()

            setTime({
                hours: hrs,
                minutes: mins,
                seconds: secs,
                digital: now.toLocaleTimeString('ja-JP', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: false
                }),
                dateDisplay: now.toLocaleDateString('ja-JP', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    weekday: 'short'
                }).replace(/\s+/g, '') // 余計な空白を削除して（月）や（火）のような形式に近づける
            })
        }

        update()
        const timer = setInterval(update, 1000)
        return () => clearInterval(timer)
    }, [])

    if (!time) return null

    // 角度の計算
    const secondsDeg = (time.seconds / 60) * 360
    const minutesDeg = ((time.minutes + time.seconds / 60) / 60) * 360
    const hoursDeg = (((time.hours % 12) + time.minutes / 60) / 12) * 360

    return (
        <div className="flex flex-col items-center justify-center space-y-8 p-10">
            {/* アナログ時計の外枠 */}
            <div className="relative w-80 h-80 rounded-full border-[10px] border-gold-rim shadow-2xl bg-gradient-to-br from-gray-900 to-black flex items-center justify-center overflow-hidden">
                {/* ガラス効果 */}
                <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-full" />

                {/* メモリ（目盛り） */}
                {[...Array(12)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-4 bg-gold-secondary"
                        style={{
                            transform: `rotate(${i * 30}deg) translateY(-130px)`
                        }}
                    />
                ))}

                {/* 時針 */}
                <motion.div
                    className="absolute w-2 h-20 bg-gradient-to-t from-gold-primary to-gold-light rounded-full origin-bottom"
                    animate={{ rotate: hoursDeg }}
                    transition={{ type: 'spring', stiffness: 50, damping: 10 }}
                    style={{ bottom: '50%' }}
                />

                {/* 分針 */}
                <motion.div
                    className="absolute w-1.5 h-28 bg-gradient-to-t from-gold-primary to-gold-light rounded-full origin-bottom"
                    animate={{ rotate: minutesDeg }}
                    transition={{ type: 'spring', stiffness: 50, damping: 10 }}
                    style={{ bottom: '50%' }}
                />

                {/* 秒針 */}
                <motion.div
                    className="absolute w-0.5 h-32 bg-gold-accent rounded-full origin-bottom"
                    animate={{ rotate: secondsDeg }}
                    transition={{ ease: 'linear', duration: 1 }}
                    style={{ bottom: '50%' }}
                />

                {/* 中心点 */}
                <div className="absolute w-4 h-4 bg-gold-light rounded-full shadow-inner z-10" />

                {/* デジタル表示 (時計内) */}
                <div className="absolute bottom-20 text-gold-primary font-mono text-xl tracking-widest drop-shadow-md">
                    {time.digital}
                </div>
            </div>

            {/* 詳細なデジタル表示 */}
            <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-xl border border-gold-rim/30 shadow-xl">
                <span className="text-3xl font-bold bg-gradient-to-r from-gold-light via-gold-primary to-gold-dark bg-clip-text text-transparent">
                    {time.dateDisplay}
                </span>
            </div>
        </div>
    )
}

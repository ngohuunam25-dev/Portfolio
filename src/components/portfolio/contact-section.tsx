'use client'

import React, { useMemo, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowUpRight, Check, Copy, Github, Globe, Mail, MapPin, Phone, Send } from 'lucide-react'
import { createContactSchema, type contactSchemaType } from '@/schemas/contact.schema'
import { getContacts } from '@/form-actions/contact.action'
import { getPortfolioData } from '@/data/portfolio'
import { useToast } from '@/hooks/use-toast'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

export function ContactSection() {
  const locale = useLocale()
  const t = useTranslations('Contact')
  const { personal, socials } = getPortfolioData(locale)
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)

  const schema = useMemo(() => createContactSchema(locale), [locale])

  const form = useForm<contactSchemaType>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      messages: ''
    }
  })

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email)
      setCopied(true)
      toast({
        title: t('toastCopiedTitle'),
        description: personal.email
      })
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable
    }
  }

  const onSubmit = async (values: contactSchemaType) => {
    const result = await getContacts(values, locale)

    if (result.success) {
      toast({
        title: t('toastSuccessTitle'),
        description: t('toastSuccessDesc')
      })

      const subject = encodeURIComponent(t('mailtoSubject', { name: values.name }))
      const body = encodeURIComponent(
        t('mailtoBody', {
          name: values.name,
          email: values.email,
          messages: values.messages
        })
      )
      window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
      form.reset()
    } else {
      toast({
        title: t('toastErrorTitle'),
        description: result.messages,
        variant: 'destructive'
      })
    }
  }

  return (
    <section id='contact' className='scroll-mt-24 py-16 sm:py-20'>
      <div className='mb-10 space-y-2'>
        <p className='text-primary font-mono text-xs font-semibold tracking-wider uppercase'>{t('eyebrow')}</p>
        <h2 className='text-foreground text-2xl font-bold tracking-tight sm:text-3xl'>{t('title')}</h2>
        <p className='text-muted-foreground max-w-2xl text-sm leading-relaxed sm:text-base'>{t('description')}</p>
      </div>

      <div className='grid grid-cols-1 gap-6 lg:grid-cols-12'>
        <div className='flex flex-col gap-4 lg:col-span-5'>
          <Card className='border-border/85'>
            <CardHeader className='pb-3'>
              <CardTitle className='text-lg'>{t('directCardTitle')}</CardTitle>
              <CardDescription>{t('directCardDesc')}</CardDescription>
            </CardHeader>
            <CardContent className='space-y-4'>
              <div className='bg-muted/50 border-border/70 flex items-center justify-between gap-2 rounded-xl border p-3'>
                <div className='flex min-w-0 items-center gap-3'>
                  <div className='bg-primary/12 text-primary flex size-9 shrink-0 items-center justify-center rounded-lg'>
                    <Mail className='size-4' />
                  </div>
                  <div className='min-w-0'>
                    <p className='text-muted-foreground text-xs'>{t('emailLabel')}</p>
                    <a
                      href={`mailto:${personal.email}`}
                      className='text-foreground hover:text-primary block truncate text-sm font-medium transition-colors'
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>
                <Button
                  type='button'
                  variant='ghost'
                  size='icon'
                  onClick={handleCopyEmail}
                  aria-label={t('copyEmailAria')}
                  className='size-9 shrink-0'
                >
                  {copied ? <Check className='size-4 text-emerald-500' /> : <Copy className='size-4' />}
                </Button>
              </div>

              <div className='bg-muted/50 border-border/70 flex items-center gap-3 rounded-xl border p-3'>
                <div className='bg-primary/12 text-primary flex size-9 shrink-0 items-center justify-center rounded-lg'>
                  <Phone className='size-4' />
                </div>
                <div>
                  <p className='text-muted-foreground text-xs'>{t('phoneLabel')}</p>
                  <a
                    href={`tel:${personal.phoneHref}`}
                    className='text-foreground hover:text-primary text-sm font-medium transition-colors'
                  >
                    {personal.phone}
                  </a>
                </div>
              </div>

              <div className='bg-muted/50 border-border/70 flex items-center gap-3 rounded-xl border p-3'>
                <div className='bg-primary/12 text-primary flex size-9 shrink-0 items-center justify-center rounded-lg'>
                  <MapPin className='size-4' />
                </div>
                <div>
                  <p className='text-muted-foreground text-xs'>{t('locationLabel')}</p>
                  <p className='text-foreground text-sm font-medium'>{personal.location}</p>
                </div>
              </div>

              <div className='grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2'>
                {socials
                  .filter((s) => s.id !== 'email')
                  .map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='border-border/80 hover:border-primary/40 hover:bg-accent/60 flex min-h-11 items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs transition-colors'
                    >
                      <span className='flex items-center gap-2 font-medium'>
                        {social.id === 'github' ? (
                          <Github className='text-primary size-4' />
                        ) : (
                          <Globe className='text-primary size-4' />
                        )}
                        <span>{social.label}</span>
                      </span>
                      <ArrowUpRight className='text-muted-foreground size-3.5' />
                    </a>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className='border-border/85 lg:col-span-7'>
          <CardHeader>
            <CardTitle className='text-lg'>{t('formCardTitle')}</CardTitle>
            <CardDescription>{t('formCardDesc')}</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                  <FormField
                    control={form.control}
                    name='name'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('nameLabel')}</FormLabel>
                        <FormControl>
                          <Input placeholder={t('namePlaceholder')} className='h-11' {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name='email'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('emailInputLabel')}</FormLabel>
                        <FormControl>
                          <Input type='email' placeholder={t('emailPlaceholder')} className='h-11' {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name='messages'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('messageLabel')}</FormLabel>
                      <FormControl>
                        <Textarea
                          rows={5}
                          placeholder={t('messagePlaceholder')}
                          className='min-h-[132px] resize-y'
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className='flex flex-col items-stretch justify-end gap-3 pt-2 sm:flex-row sm:items-center'>
                  <Button type='submit' size='md' disabled={form.formState.isSubmitting} className='min-h-11'>
                    <Send className='size-4' />
                    <span>{form.formState.isSubmitting ? t('submittingBtn') : t('submitBtn')}</span>
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

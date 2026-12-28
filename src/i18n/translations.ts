import type { Locale } from '../store/localeStore'

export type TranslationKey =
  | 'help.title'
  | 'legal.acceptCrm'
  | 'legal.acceptVisitor'
  | 'legal.terms'
  | 'legal.dpa'
  | 'legal.readVisitor'
  | 'legal.required'
  | 'legal.googleRequired'
  | 'legal.continue'
  | 'search.open'
  | 'search.placeholder'
  | 'search.placeholderClients'
  | 'search.placeholderVisits'
  | 'search.minLength'
  | 'search.empty'
  | 'search.failed'
  | 'search.clients'
  | 'search.visits'
  | 'search.actions'
  | 'search.newClient'
  | 'help.search'
  | 'help.onThisPage'
  | 'help.nothingFound'
  | 'help.writeTitle'
  | 'help.writeHint'
  | 'help.writeMessage'
  | 'help.writeContact'
  | 'help.writeSend'
  | 'help.writeSent'
  | 'help.writeFailed'
  | 'help.dashboard'
  | 'help.calendar'
  | 'help.clients'
  | 'help.visits'
  | 'help.inbox'
  | 'help.waitlist'
  | 'help.services'
  | 'help.schedules'
  | 'help.employees'
  | 'help.inventory'
  | 'help.loyalty'
  | 'help.finance'
  | 'help.analytics'
  | 'help.business'
  | 'help.subscription'
  | 'help.import'
  | 'help.mySalary'
  | 'help.settings'
  | 'clients.fieldFilter'
  | 'clients.fieldFilterAll'
  | 'clients.fieldValue'
  | 'clients.fieldFilled'
  | 'clients.fieldYes'
  | 'clients.fieldNo'
  | 'importWizard.salonFields'
  | 'business.clientFields.title'
  | 'business.resources.title'
  | 'business.resources.hint'
  | 'business.resources.empty'
  | 'business.resources.name'
  | 'business.resources.quantity'
  | 'business.resources.add'
  | 'business.resources.newResource'
  | 'business.resources.services'
  | 'business.resources.remove'
  | 'business.resources.confirmRemove'
  | 'business.resources.failed'
  | 'business.clientFields.hint'
  | 'business.clientFields.empty'
  | 'business.clientFields.name'
  | 'business.clientFields.type'
  | 'business.clientFields.choices'
  | 'business.clientFields.required'
  | 'business.clientFields.requiredBadge'
  | 'business.clientFields.add'
  | 'business.clientFields.remove'
  | 'business.clientFields.confirmRemove'
  | 'business.clientFields.failed'
  | 'business.clientFields.inBooking'
  | 'business.clientFields.inVisit'
  | 'business.clientFields.visibleTo'
  | 'business.clientFields.everyone'
  | 'business.clientFields.roleSees'
  | 'business.clientFields.newFieldRoles'
  | 'business.clientFields.rolesHint'
  | 'business.clientFields.inBookingOf'
  | 'business.clientFields.inVisitOf'
  | 'booking.fieldRequired'
  | 'business.clientFields.kind.text'
  | 'business.clientFields.kind.number'
  | 'business.clientFields.kind.select'
  | 'business.clientFields.kind.multiselect'
  | 'business.clientFields.kind.date'
  | 'business.clientFields.kind.datetime'
  | 'business.clientFields.kind.checkbox'
  | 'clientFields.title'
  | 'clientFields.save'
  | 'clientFields.saved'
  | 'clientFields.error'
  | 'business.clientFields.kind.file'
  | 'business.clientFields.fileNoBooking'
  | 'clientFields.fileUpload'
  | 'clientFields.fileReplace'
  | 'clientFields.fileDownload'
  | 'clientFields.fileRemove'
  | 'clientFields.fileRemoveConfirm'
  | 'clientFields.fileNone'
  | 'clientFields.fileHint'
  | 'clientFields.fileTooLarge'
  | 'today.title'
  | 'today.empty'
  | 'today.noService'
  | 'today.timeZone'
  | 'today.staffUnavailable'
  | 'today.retryStaff'
  | 'today.now'
  | 'today.next'
  | 'today.notClosed'
  | 'today.needsAttention'
  | 'today.closeFirst'
  | 'today.comingUp'
  | 'dashboard.overview'
  | 'dashboard.thisWeek'
  | 'dashboard.occupancy'
  | 'dashboard.topThisWeek'
  | 'dashboard.noVisitsThisWeek'
  | 'dashboard.visitsCount'
  | 'dashboard.visitHistory'
  | 'dashboard.openCalendar'

  | 'google.title'
  | 'google.failed'
  | 'google.unavailable'
  | 'google.linkRequired'
  | 'google.password'
  | 'google.linkConsent'
  | 'google.link'
  | 'pilot.active'
  | 'pilot.readOnly'
  | 'pilot.readOnlyInvoice'
  | 'pilot.blocked'
  | 'pilot.dataKept'
  | 'pilot.paymentUnavailable'
  | 'pilot.aiOptIn'
  | 'pilot.unavailable'
  | 'pilot.invitation'
  | 'pilot.emailUnavailable'
  | 'pilot.unavailableTitle'
  | 'pilot.emailUnavailableTitle'
  | 'pilot.aiSubscribe'
  | 'pricing.start'
  | 'pricing.standard'
  | 'pricing.business'
  | 'pricing.largeBusiness'
  | 'pricing.product'
  | 'messaging.tab'
  | 'messaging.intro'
  | 'messaging.included'
  | 'messaging.providerAccount'
  | 'messaging.perMessage'
  | 'messaging.providerFee'
  | 'messaging.whatsappWindow'
  | 'messaging.kindsTitle'
  | 'messaging.kind'
  | 'messaging.purpose'
  | 'messaging.channels'
  | 'messaging.purpose.service'
  | 'messaging.purpose.marketing'
  | 'messaging.channel.email'
  | 'messaging.channel.telegram'
  | 'messaging.channel.whatsapp'
  | 'messaging.channel.sms'
  | 'messaging.kind.booking_created'
  | 'messaging.kind.booking_reminder'
  | 'messaging.kind.booking_changed'
  | 'messaging.kind.booking_cancelled'
  | 'messaging.kind.waitlist_offer'
  | 'messaging.kind.client_portal_login'
  | 'messaging.kind.chat_reply'
  | 'messaging.kind.campaign'
  | 'messaging.howToBuy'
  | 'messaging.howToBuyLink'
  | 'messageRoutes.for'
  | 'messageRoutes.plan'
  | 'messageRoutes.plan.never'
  | 'messageRoutes.plan.backup'
  | 'messageRoutes.plan.always'
  | 'messageRoutes.plan.mixed'
  | 'messageRoutes.free'
  | 'messageRoutes.sms_backup'
  | 'messageRoutes.sms'
  | 'messageRoutes.whatsapp_backup'
  | 'messageRoutes.whatsapp'
  | 'messageRoutes.off'
  | 'messageRoutes.why.sms_no_credit'
  | 'messageRoutes.why.sms_delivery_off'
  | 'messageRoutes.why.whatsapp_not_connected'
  | 'messageRoutes.why.closed'
  | 'messageRoutes.note.sms_no_credit'
  | 'messageRoutes.note.sms_delivery_off'
  | 'messageRoutes.note.whatsapp_not_connected'
  | 'messageRoutes.note.closed'
  | 'messageRoutes.whatsappHint'
  | 'messageRoutes.connectWhatsapp'
  | 'messageRoutes.saved'
  | 'messageRoutes.saveFailed'
  | 'messageRoutes.forecast'
  | 'messageRoutes.perMonth'
  | 'messageRoutes.noSms'
  | 'messageRoutes.zeroSms'
  | 'messageRoutes.lasts'
  | 'messageRoutes.lastsYear'
  | 'messageRoutes.lastsLess'
  | 'messageRoutes.estimate'
  | 'messageRoutes.cardTitle'
  | 'messageRoutes.cardText'
  | 'messageRoutes.cardLink'
  | 'subscription.section'
  | 'subscription.plan'
  | 'smsPacks.left'
  | 'smsPacks.spent'
  | 'smsPacks.forever'
  | 'smsPacks.low'
  | 'smsPacks.empty'
  | 'smsPacks.none'
  | 'smsPacks.noneBuy'
  | 'smsPacks.ownAccount'
  | 'smsPacks.deliveryOff'
  | 'smsPacks.title'
  | 'smsPacks.each'
  | 'smsPacks.buy'
  | 'smsPacks.buyPack'
  | 'smsPacks.opening'
  | 'smsPacks.closed'
  | 'smsPacks.finalPrice'
  | 'smsPacks.buyFailed'
  | 'smsPacks.paid'
  | 'smsPacks.arrived'
  | 'smsPacks.late'
  | 'smsPacks.canceled'
  | 'smsPacks.history'
  | 'smsPacks.historyEmpty'
  | 'smsPacks.kind.purchase'
  | 'smsPacks.kind.gift'
  | 'smsPacks.kind.grant'
  | 'smsPacks.kind.spend'
  | 'smsPacks.kind.refund'
  | 'messaging.smsPacks'
  | 'messaging.perSms'
  | 'pricing.more'
  | 'pricing.less'
  | 'pricing.visits'
  | 'pricing.requests'
  | 'pricing.empty'
  | 'pricing.try'
  | 'pricing.trial'
  | 'pilot.signupClosed'

  | 'portal.title'
  | 'portal.login.title'
  | 'portal.login.subtitle'
  | 'portal.login.salon'
  | 'portal.login.salonHint'
  | 'portal.login.email'
  | 'portal.login.submit'
  | 'portal.login.sending'
  | 'portal.login.sentTitle'
  | 'portal.login.sent'
  | 'portal.login.another'
  | 'portal.login.verifying'
  | 'portal.login.invalidLink'
  | 'portal.login.failed'
  | 'portal.login.needSalon'
  | 'portal.signedInAs'
  | 'portal.logout'
  | 'portal.upcoming'
  | 'portal.past'
  | 'portal.noUpcoming'
  | 'portal.noPast'
  | 'portal.manage'
  | 'portal.openingManage'
  | 'portal.manageError'
  | 'portal.manageHint'
  | 'portal.bookAgain'
  | 'portal.bookingDisabled'
  | 'portal.certificates.title'
  | 'portal.certificates.kind.money'
  | 'portal.certificates.kind.package'
  | 'portal.certificates.moneyLeft'
  | 'portal.certificates.visitsLeft'
  | 'portal.certificates.validUntil'
  | 'portal.certificates.code'
  | 'portal.certificates.boughtFor'
  | 'portal.certificates.status.active'
  | 'portal.certificates.status.exhausted'
  | 'portal.certificates.status.expired'
  | 'portal.certificates.status.cancelled'
  | 'portal.loyalty.title'
  | 'portal.loyalty.points'
  | 'portal.loyalty.cashback'
  | 'portal.loyalty.level'
  | 'portal.loyalty.benefits'
  | 'portal.loyalty.empty'
  | 'portal.forms.title'
  | 'portal.forms.empty'
  | 'portal.forms.version'
  | 'portal.forms.answers'
  | 'portal.forms.noAnswers'
  | 'portal.sessionExpiredTitle'
  | 'portal.sessionExpiredText'
  | 'portal.goToLogin'
  | 'portal.loadError'
  | 'portal.visitNumber'
  | 'legacy.title'
  | 'legacy.subtitle'
  | 'legacy.pin'
  | 'legacy.show'
  | 'legacy.showing'
  | 'legacy.invalid'
  | 'legacy.locked'
  | 'legacy.missingCode'
  | 'legacy.client'
  | 'legacy.visits'
  | 'legacy.noVisits'
  | 'legacy.back'
  | 'legacy.qr'
  | 'legacy.qrHint'
  | 'visits.savedLoyaltyWarning'
  | 'validation.localTime'
  | 'validation.visitEnd'
  | 'validation.commission'
  | 'validation.salary'
  | 'validation.price'
  | 'loyalty.businessRequired'
  | 'common.item'
  | 'common.value'
  | 'subscription.changePlan'
  | 'subscription.switchPlan'
  | 'subscription.switchViaSupport'
  | 'subscription.switchInterval'
  | 'subscription.switchConfirm'
  | 'subscription.switchFailed'
  | 'subscription.confirmCancel'
  | 'visits.viewOnly'
  | 'subscription.paidByOwner'
  | 'subscription.ownerPlanInactive'
  | 'unit.pcs'
  | 'unit.ml'
  | 'unit.l'
  | 'unit.g'
  | 'unit.kg'
  | 'unit.m'
  | 'unit.pack'
  | 'expenseCategories.title'
  | 'expenseCategories.add'
  | 'expenseCategories.name'
  | 'expenseCategories.type'
  | 'expenseCategories.color'
  | 'expenseCategories.fixed'
  | 'expenseCategories.variable'
  | 'expenseCategories.hide'
  | 'expenseCategories.show'
  | 'expenseCategories.hidden'
  | 'expenseCategories.system'
  | 'expenseCategories.failed'
  | 'expenseCategory.rent'
  | 'expenseCategory.salaries'
  | 'expenseCategory.stock_purchase'
  | 'expenseCategory.marketing'
  | 'expenseCategory.utilities'
  | 'expenseCategory.subscriptions'
  | 'expenseCategory.other'
  | 'expenseSource.salary_payment'
  | 'plan.admin_up_to_3_employees'
  | 'plan.admin_up_to_7_employees'
  | 'plan.admin_up_to_15_employees'
  | 'plan.admin_unlimited_monthly'
  | 'plan.admin_unlimited_yearly'
  | 'plan.solo_basic'
  | 'plan.solo_pro'
  | 'plan.features.admin_up_to_3_employees'
  | 'plan.features.admin_up_to_7_employees'
  | 'plan.features.admin_up_to_15_employees'
  | 'plan.features.admin_unlimited_monthly'
  | 'plan.features.admin_unlimited_yearly'
  | 'plan.features.solo_basic'
  | 'plan.features.solo_pro'
  | 'clientForm.existsPhone'
  | 'clientForm.existsEmail'
  | 'clientForm.existsNameBirth'
  | 'clientForm.exists'
  | 'clientForm.openExisting'
  | 'import.alreadyInList'
  | 'import.openClient'
  | 'login.twoFactorPrompt'
  | 'login.twoFactorCode'
  | 'login.twoFactorWrong'
  | 'login.twoFactorBack'
  | 'login.twoFactorTelegram'
  | 'login.twoFactorResend'
  | 'login.forgotPassword'
  | 'forgot.subtitle'
  | 'forgot.email'
  | 'forgot.submit'
  | 'forgot.sending'
  | 'forgot.successTitle'
  | 'forgot.success'
  | 'forgot.backToLogin'
  | 'forgot.failed'
  | 'reset.subtitle'
  | 'reset.newPassword'
  | 'reset.confirmPassword'
  | 'reset.submit'
  | 'reset.saving'
  | 'reset.successTitle'
  | 'reset.success'
  | 'reset.invalidTitle'
  | 'reset.invalid'
  | 'reset.requestNew'
  | 'reset.backToLogin'
  | 'reset.failed'
  | 'errors.tooManyRequests'
  | 'errors.tooManyRequestsLater'
  | 'errors.loginThrottled'
  | 'errors.loginThrottledLater'
  | 'errors.notFound'
  | 'errors.methodNotAllowed'
  | 'errors.noConnection'
  | 'errors.subscriptionRequired'
  | 'errors.employeeLimit'
  | 'errors.planTooSmallForStaff'
  | 'errors.planIntervalChange'
  | 'errors.visitLimit'
  | 'time.seconds'
  | 'time.minutes'
  | 'validation.code.missing'
  | 'validation.code.empty'
  | 'validation.code.string_too_short'
  | 'validation.code.string_too_long'
  | 'validation.code.webhook_url_invalid'
  | 'salonApi.title'
  | 'salonApi.hint'
  | 'salonApi.keys'
  | 'salonApi.keyName'
  | 'salonApi.issue'
  | 'salonApi.keyOnce'
  | 'salonApi.revoke'
  | 'salonApi.confirmRevoke'
  | 'salonApi.webhooks'
  | 'salonApi.webhooksHint'
  | 'salonApi.webhookUrl'
  | 'salonApi.addWebhook'
  | 'salonApi.secretOnce'
  | 'salonApi.remove'
  | 'salonApi.confirmRemove'
  | 'salonApi.failed'
  | 'validation.code.iban_invalid'
  | 'bankQr.title'
  | 'bankQr.hint'
  | 'bankQr.iban'
  | 'bankQr.currencyNote'
  | 'bankQr.save'
  | 'bankQr.saved'
  | 'bankQr.failed'
  | 'bankQr.payTitle'
  | 'bankQr.payHint'
  | 'bankQr.qrAlt'
  | 'bankQr.account'
  | 'bankQr.amount'
  | 'bankQr.variableSymbol'
  | 'bankQr.reference'
  | 'validation.code.greater_than_equal'
  | 'validation.code.greater_than'
  | 'validation.code.less_than_equal'
  | 'validation.code.less_than'
  | 'validation.code.number'
  | 'validation.code.date'
  | 'validation.code.date_out_of_range'
  | 'validation.code.invalid_time_range'
  | 'validation.code.end_before_start'
  | 'validation.code.weak_password'
  | 'validation.code.invalid_phone'
  | 'validation.code.invalid_email'
  | 'validation.code.reserved_email_domain'
  | 'validation.code.invalid_birth_date'
  | 'validation.code.invalid_currency'
  | 'validation.code.invalid_timezone'
  | 'validation.code.invalid_choice'
  | 'validation.code.payment_method_required'
  | 'validation.code.string_type'
  | 'validation.code.bool'
  | 'field.full_name'
  | 'field.name'
  | 'field.email'
  | 'field.phone'
  | 'field.password'
  | 'field.birth_date'
  | 'field.date_start'
  | 'field.date_end'
  | 'field.price'
  | 'field.amount'
  | 'field.quantity'
  | 'field.base_salary'
  | 'field.commission_rate'
  | 'field.currency'
  | 'field.duration_minutes'
  | 'field.unit'
  | 'pagination.previous'
  | 'pagination.next'
  | 'pagination.range'
  | 'pagination.perPage'
  | 'pagination.label'

  | 'clientForm.fullName'
  | 'clientForm.birthDate'
  | 'clientForm.gender'
  | 'clientForm.select'
  | 'clientForm.phoneHint'
  | 'clientForm.emailHint'
  | 'clientForm.pregnancy'
  | 'clientForm.personalNotes'
  | 'clientForm.personalNotesPlaceholder'
  | 'clientForm.create'
  | 'clientForm.update'
  | 'clientForm.nameRequired'
  | 'clientForm.invalidEmail'
  | 'clientForm.invalidPhone'
  | 'clientForm.saveError'
  | 'business.title'
  | 'business.create'
  | 'business.edit'
  | 'business.update'
  | 'business.name'
  | 'business.type'
  | 'business.address'
  | 'business.description'
  | 'business.currency'
  | 'business.empty'
  | 'business.namePlaceholder'
  | 'business.addressPlaceholder'
  | 'business.descriptionPlaceholder'
  | 'business.saveError'
  | 'business.assistant'
  | 'business.assistantHint'
  | 'business.assistantName'
  | 'business.assistantGender'
  | 'business.assistantGender.female'
  | 'business.assistantGender.male'
  | 'business.assistantGender.neuter'
  | 'business.assistantDefault'
  | 'business.assistantNameTooLong'
  | 'business.assistantNameInvalid'
  | 'business.publicBooking.title'
  | 'business.publicBooking.description'
  | 'business.publicBooking.enabled'
  | 'business.publicBooking.disabled'
  | 'business.publicBooking.enable'
  | 'business.publicBooking.disable'
  | 'business.publicBooking.saving'
  | 'business.publicBooking.saveError'
  | 'business.publicBooking.link'
  | 'business.publicBooking.copy'
  | 'business.publicBooking.copied'
  | 'business.publicBooking.copyError'
  | 'business.publicBooking.changeAddress'
  | 'business.publicBooking.address'
  | 'business.publicBooking.addressHint'
  | 'business.publicBooking.addressWillBe'
  | 'business.publicBooking.addressWarning'
  | 'business.publicBooking.addressInvalid'
  | 'business.publicBooking.addressTaken'
  | 'business.publicBooking.saveAddress'
  | 'business.publicBooking.addressSaved'
  | 'business.publicBooking.ready'
  | 'business.publicBooking.notReady'
  | 'business.publicBooking.servicesReady'
  | 'business.publicBooking.servicesMissing'
  | 'business.publicBooking.scheduleReady'
  | 'business.publicBooking.scheduleMissing'
  | 'business.publicBooking.freeFrom'
  | 'business.publicBooking.noFreeTime'
  | 'business.publicBooking.checkSchedule'
  | 'business.publicBooking.setupServices'
  | 'business.publicBooking.setupSchedule'
  | 'business.publicBooking.disabledHint'
  | 'business.publicBooking.embedTitle'
  | 'business.publicBooking.embedHint'
  | 'business.publicBooking.embedCode'
  | 'business.publicBooking.embedCopy'
  | 'business.publicBooking.embedFrameTitle'
  | 'business.publicBooking.enabledNotReady'
  | 'booking.title'
  | 'booking.servicesTitle'
  | 'booking.noServices'
  | 'booking.priceOnRequest'
  | 'booking.unavailableTitle'
  | 'booking.unavailableText'
  | 'public.salonPausedTitle'
  | 'public.salonPausedText'
  | 'booking.contacts'
  | 'booking.noAccount'
  | 'booking.chooseService'
  | 'booking.multiHint'
  | 'booking.selectedServices'
  | 'booking.clearSelection'
  | 'booking.selectedCount'
  | 'booking.chainTotal'
  | 'booking.chainDuration'
  | 'booking.chainBackToBack'
  | 'booking.chooseMasterEach'
  | 'booking.chooseMaster'
  | 'booking.chooseTime'
  | 'booking.anyMaster'
  | 'booking.noStaff'
  | 'booking.noSlots'
  | 'booking.onlyFreeTimes'
  | 'booking.timezone'
  | 'booking.back'
  | 'booking.yourDetails'
  | 'booking.contactHint'
  | 'booking.nameRequired'
  | 'booking.contactRequired'
  | 'booking.invalidEmail'
  | 'booking.invalidPhone'
  | 'booking.phoneHint'
  | 'booking.processingConsent'
  | 'booking.processingConsentRequired'
  | 'booking.marketingConsent'
  | 'booking.continue'
  | 'booking.summary'
  | 'booking.service'
  | 'booking.master'
  | 'booking.dateTime'
  | 'booking.price'
  | 'booking.contact'
  | 'booking.confirm'
  | 'booking.submitting'
  | 'booking.chooseAnotherTime'
  | 'booking.cancelWindowNote'
  | 'booking.cancelUntilStartNote'
  | 'booking.waitlist.cta'
  | 'booking.waitlist.noSlotsHint'
  | 'booking.waitlist.title'
  | 'booking.waitlist.notBooking'
  | 'booking.waitlist.explanation'
  | 'booking.waitlist.join'
  | 'booking.waitlist.decline'
  | 'booking.waitlist.joinedTitle'
  | 'booking.waitlist.joinedText'
  | 'booking.waitlist.leave'
  | 'booking.waitlist.leftTitle'
  | 'booking.waitlist.leftText'
  | 'booking.waitlist.emailRequired'
  | 'booking.waitlist.dateRange'
  | 'booking.waitlist.timePreference'
  | 'booking.waitlist.timeAny'
  | 'booking.waitlist.timeMorning'
  | 'booking.waitlist.timeAfternoon'
  | 'booking.waitlist.timeEvening'
  | 'booking.waitlist.dateFrom'
  | 'booking.waitlist.dateTo'
  | 'booking.waitlist.processingConsent'
  | 'waitlist.title'
  | 'waitlist.subtitle'
  | 'waitlist.offersOff'
  | 'waitlist.offersOffLink'
  | 'waitlist.filter.status'
  | 'waitlist.filter.service'
  | 'waitlist.filter.anyService'
  | 'waitlist.filter.dateFrom'
  | 'waitlist.filter.dateTo'
  | 'waitlist.filter.reset'
  | 'waitlist.status.all'
  | 'waitlist.status.active'
  | 'waitlist.status.cancelled'
  | 'waitlist.status.fulfilled'
  | 'waitlist.offer.pending'
  | 'waitlist.offer.accepted'
  | 'waitlist.offer.declined'
  | 'waitlist.offer.expired'
  | 'waitlist.offer.conflict'
  | 'waitlist.empty'
  | 'waitlist.table.guest'
  | 'waitlist.table.preferences'
  | 'waitlist.table.offer'
  | 'waitlist.table.created'
  | 'waitlist.table.actions'
  | 'waitlist.table.expires'
  | 'waitlist.table.noOffer'
  | 'waitlist.cancel'
  | 'waitlist.cancelConfirm'
  | 'waitlistOffer.title'
  | 'waitlistOffer.subtitle'
  | 'waitlistOffer.unavailableTitle'
  | 'waitlistOffer.unavailableText'
  | 'waitlistOffer.loadError'
  | 'waitlistOffer.notReserved'
  | 'waitlistOffer.expires'
  | 'waitlistOffer.accept'
  | 'waitlistOffer.accepting'
  | 'waitlistOffer.decline'
  | 'waitlistOffer.declining'
  | 'waitlistOffer.acceptedTitle'
  | 'waitlistOffer.acceptedText'
  | 'waitlistOffer.declinedTitle'
  | 'waitlistOffer.declinedText'
  | 'waitlistOffer.closedText'
  | 'waitlistOffer.actionError'
  | 'waitlistOffer.status.accepted'
  | 'waitlistOffer.status.declined'
  | 'waitlistOffer.status.expired'
  | 'waitlistOffer.status.conflict'
  | 'waitlistOffer.status.cancelled'
  | 'booking.successTitle'
  | 'booking.successTextEmail'
  | 'business.publicBooking.emailsOff'
  | 'business.publicBooking.emailsOffLink'
  | 'booking.successText'
  | 'booking.bookingNumber'
  | 'booking.newBooking'
  | 'booking.manageLink'
  | 'booking.manageHint'
  | 'booking.depositTermsTitle'
  | 'booking.depositFixed'
  | 'booking.depositPercent'
  | 'booking.depositAmount'
  | 'booking.remainingAmount'
  | 'booking.holdMinutes'
  | 'booking.holdNote'
  | 'booking.heldTitle'
  | 'booking.heldText'
  | 'booking.payDeposit'
  | 'booking.payBefore'
  | 'payment.deposit'
  | 'payment.remaining'
  | 'payment.sandboxTitle'
  | 'payment.sandboxBadge'
  | 'payment.sandboxText'
  | 'payment.sandboxPay'
  | 'payment.sandboxFail'
  | 'payment.sandboxSending'
  | 'payment.alreadySettled'
  | 'payment.checkStatus'
  | 'payment.invalidLink'
  | 'payment.invalidLinkText'
  | 'payment.returnTitle'
  | 'payment.checking'
  | 'payment.waitingTitle'
  | 'payment.waitingText'
  | 'payment.waitingHint'
  | 'payment.checkAgain'
  | 'payment.paidTitle'
  | 'payment.paidText'
  | 'payment.failedTitle'
  | 'payment.failedText'
  | 'payment.expiredTitle'
  | 'payment.expiredText'
  | 'payment.cancelledTitle'
  | 'payment.cancelledText'
  | 'payment.reviewTitle'
  | 'payment.reviewText'
  | 'payment.loadError'
  | 'payment.status.pending'
  | 'payment.status.paid'
  | 'payment.status.failed'
  | 'payment.status.expired'
  | 'payment.status.cancelled'
  | 'payment.status.reconcile'
  | 'payment.status.partially_refunded'
  | 'payment.status.refunded'
  | 'finance.servicePayments.title'
  | 'finance.servicePayments.subtitle'
  | 'finance.servicePayments.empty'
  | 'finance.servicePayments.loadError'
  | 'finance.servicePayments.filter'
  | 'finance.servicePayments.allStatuses'
  | 'finance.servicePayments.client'
  | 'finance.servicePayments.service'
  | 'finance.servicePayments.visit'
  | 'finance.servicePayments.status'
  | 'finance.servicePayments.amount'
  | 'finance.servicePayments.refunded'
  | 'finance.servicePayments.refundable'
  | 'finance.servicePayments.holdExpires'
  | 'finance.servicePayments.refund'
  | 'finance.servicePayments.refundTitle'
  | 'finance.servicePayments.amountLabel'
  | 'finance.servicePayments.amountHint'
  | 'finance.servicePayments.reason'
  | 'finance.servicePayments.reasonPlaceholder'
  | 'finance.servicePayments.submit'
  | 'finance.servicePayments.submitting'
  | 'finance.servicePayments.cancel'
  | 'finance.servicePayments.done'
  | 'finance.servicePayments.error'
  | 'finance.servicePayments.refundsTitle'
  | 'business.publicBooking.depositTitle'
  | 'business.publicBooking.depositHint'
  | 'business.publicBooking.depositType'
  | 'business.publicBooking.depositNone'
  | 'business.publicBooking.depositFixed'
  | 'business.publicBooking.depositPercentage'
  | 'business.publicBooking.depositValue'
  | 'business.publicBooking.depositHold'
  | 'business.publicBooking.depositSave'
  | 'business.publicBooking.depositSaving'
  | 'business.publicBooking.depositSaved'
  | 'business.publicBooking.depositUnavailable'
  | 'business.publicBooking.depositInvalid'
  | 'validation.code.invalid_assistant_name'
  | 'field.assistant_name'
  | 'field.assistant_gender'
  | 'serviceForm.details'
  | 'serviceForm.team'
  | 'serviceForm.name'
  | 'serviceForm.duration'
  | 'serviceForm.primary'
  | 'serviceForm.loading'
  | 'serviceForm.additional'
  | 'serviceForm.hint'
  | 'serviceForm.primaryBadge'
  | 'serviceForm.seats'
  | 'serviceForm.seatsHint'
  | 'serviceForm.seatsGroup'
  | 'serviceForm.placeholder'
  | 'serviceForm.create'
  | 'serviceForm.update'
  | 'serviceForm.saveError'
  | 'register.contactRequired'
  | 'register.namePlaceholder'
  | 'employeeForm.passwordInfo'
  | 'employeeForm.created'
  | 'employeeForm.password'
  | 'employeeForm.passwordHint'
  | 'employeeForm.copy'
  | 'employeeForm.copied'
  | 'register.passwordHint'
  | 'register.passwordMismatch'
  | 'register.failed'
  | 'register.creating'
  | 'import.row'
  | 'import.moreErrors'
  | 'import.moreRows'
  | 'visits.saveError'
  | 'visits.loyaltyError'
  | 'dashboard.remaining'
  | 'dashboard.today'
  | 'dashboard.versus'
  | 'inventory.businessRequired'
  | 'finance.businessRequired'
  | 'inventory.createError'

  | 'common.loadError'
  | 'common.noAccess'
  | 'common.retry'
  | 'common.offline'

  | 'common.save'
  | 'common.cancel'
  | 'common.delete'
  | 'common.edit'
  | 'common.create'
  | 'common.search'
  | 'common.filter'
  | 'common.loading'
  | 'common.error'
  | 'common.success'
  | 'common.export'
  | 'common.noData'
  | 'common.print'
  | 'export.title'
  | 'export.format'
  | 'export.reportType'
  | 'export.export'
  | 'export.print'
  | 'export.exporting'
  | 'export.error'
  | 'export.includeCharts'
  | 'export.itemsCount'
  | 'export.items'
  | 'export.clientReport'
  | 'export.clientProfile'
  | 'export.clientContacts'
  | 'export.clientVisits'
  | 'export.clientFinance'
  | 'export.visitsReport'
  | 'export.servicesReport'
  | 'export.financeReport'
  | 'export.payments'
  | 'export.revenue'
  | 'export.periods'
  | 'export.employeesReport'
  | 'export.employeeVisits'
  | 'export.employeeServices'
  | 'export.employeeSalary'
  | 'export.analyticsReport'
  | 'export.attendance'
  | 'export.topMetrics'
  | 'export.inventoryReport'
  | 'export.stockRemaining'
  | 'export.movements'
  | 'export.writeoffs'
  | 'export.expensesReport'
  | 'export.expenseItems'
  | 'export.amounts'
  | 'export.selectPeriod'
  | 'export.selectReportType'
  | 'export.period'
  | 'export.fromDate'
  | 'export.toDate'
  | 'export.personalReport'
  | 'export.selectData'
  | 'export.allData'
  | 'export.filteredData'
  | 'export.selectedRows'
  | 'import.title'
  | 'import.selectFile'
  | 'import.fileFormat'
  | 'import.preview'
  | 'import.selectOtherFile'
  | 'import.totalRows'
  | 'import.validRows'
  | 'import.errors'
  | 'import.validationErrors'
  | 'import.status'
  | 'import.error'
  | 'import.ready'
  | 'import.result'
  | 'import.successCount'
  | 'import.skippedCount'
  | 'import.import'
  | 'import.importing'
  | 'import.nameRequired'
  | 'import.invalidEmail'
  | 'import.invalidPhone'
  | 'import.duplicateInFile'
  | 'import.duplicateExists'
  | 'import.emptyFile'
  | 'import.nameColumnNotFound'
  | 'import.parseError'
  | 'import.importWithErrors'
  | 'import.importError'
  | 'specialistType.massage'
  | 'specialistType.cosmetologist'
  | 'specialistType.barber'
  | 'specialistType.hairdresser'
  | 'specialistType.esthetician'
  | 'specialistType.nailTechnician'
  | 'specialistType.lashTechnician'
  | 'specialistType.pmuArtist'
  | 'specialistType.depilationSpecialist'
  | 'specialistType.makeupArtist'
  | 'specialistType.physiotherapist'
  | 'specialistType.nutritionist'
  | 'specialistType.aromatherapist'
  | 'specialistType.fitnessCoach'
  | 'specialistType.yogaInstructor'
  | 'specialistType.psychologist'
  | 'specialistType.psychotherapist'
  | 'specialistType.therapist'
  | 'specialistType.dentist'
  | 'specialistType.dermatologist'
  | 'specialistType.doctor'
  | 'specialistType.cardiologist'
  | 'specialistType.neurologist'
  | 'specialistType.orthopedist'
  | 'specialistType.gynecologist'
  | 'specialistType.urologist'
  | 'specialistType.ophthalmologist'
  | 'specialistType.endocrinologist'
  | 'specialistType.pediatrician'
  | 'specialistType.surgeon'
  | 'specialistType.oncologist'
  | 'category.beauty'
  | 'category.wellness'
  | 'category.healthcare'
  | 'businessType.individual'
  | 'businessType.salon'
  | 'businessType.clinic'
  | 'businessType.medical'
  | 'businessType.dental'
  | 'businessType.hospital'
  | 'businessType.barbershop'
  | 'businessType.rehabCenter'
  | 'register.title'
  | 'register.trial_badge'
  | 'register.trial_desc'
  | 'register.ai_bonus'
  | 'register.fullName'
  | 'register.email'
  | 'register.phone'
  | 'register.password'
  | 'register.confirmPassword'
  | 'register.role'
  | 'role.admin'
  | 'role.businessOwner'
  | 'role.specialist'
  | 'role.employee'
  | 'role.client'
  | 'register.specialistType'
  | 'register.selectSpecialistType'
  | 'register.createAccount'
  | 'register.alreadyHaveAccount'
  | 'register.signIn'
  | 'register.accountCreatedSignIn'
  | 'register.specialistTypeRequired'
  | 'clientForm.allergies'
  | 'clientForm.chronicDiseases'
  | 'clientForm.messageLanguage'
  | 'clientForm.messageLanguageHint'
  | 'clientForm.preferredChannel'
  | 'clientForm.preferredChannelSalon'
  | 'clientForm.preferredChannelHint'
  | 'clientForm.languageFromPhone'
  | 'clientForm.healthcareRequired'
  | 'clientForm.healthcareRequiredDescription'
  | 'specialistProfile.title'
  | 'specialistProfile.notFound'
  | 'specialistProfile.saveError'
  | 'specialistProfile.typesLoadError'
  | 'specialistProfile.verificationPending'
  | 'specialistProfile.verified'
  | 'specialistProfile.basicInfo'
  | 'specialistProfile.specialistType'
  | 'specialistProfile.category'
  | 'specialistProfile.specialization'
  | 'specialistProfile.specializationPlaceholder'
  | 'specialistProfile.experience'
  | 'specialistProfile.experienceYears'
  | 'specialistProfile.years'
  | 'specialistProfile.education'
  | 'specialistProfile.educationPlaceholder'
  | 'specialistProfile.certifications'
  | 'specialistProfile.certificationsPlaceholder'
  | 'specialistProfile.businessInfo'
  | 'specialistProfile.businessName'
  | 'specialistProfile.businessType'
  | 'specialistProfile.address'
  | 'specialistProfile.additionalInfo'
  | 'specialistProfile.description'
  | 'specialistProfile.descriptionPlaceholder'
  | 'specialistProfile.languages'
  | 'specialistProfile.languagesPlaceholder'
  | 'nav.dashboard'
  | 'nav.clients'
  | 'nav.visits'
  | 'nav.calendar'
  | 'nav.services'
  | 'nav.waitlist'
  | 'nav.profile'
  | 'nav.logout'
  | 'nav.inventory'
  | 'login.title'
  | 'login.subtitle'
  | 'login.sessionEnded'
  | 'visits.draftFound'
  | 'visits.draftRestore'
  | 'visits.draftDiscard'
  | 'login.email'
  | 'login.password'
  | 'login.signIn'
  | 'login.loggingIn'
  | 'login.dontHaveAccount'
  | 'login.signUp'
  | 'login.failed'
  | 'dashboard.title'
  | 'dashboard.subtitle'
  | 'dashboard.greeting.morning'
  | 'dashboard.greeting.afternoon'
  | 'dashboard.greeting.evening'
  | 'dashboard.monthlyRevenue'
  | 'dashboard.monthlyProfit'
  | 'dashboard.monthlyExpenses'
  | 'dashboard.profitMargin'
  | 'dashboard.margin'
  | 'dashboard.thisMonth'
  | 'dashboard.reservations'
  | 'dashboard.totalVisits'
  | 'dashboard.completedVisits'
  | 'dashboard.plannedVisits'
  | 'dashboard.cancelledVisits'
  | 'dashboard.totalClients'
  | 'dashboard.newClients'
  | 'dashboard.averageSpending'
  | 'dashboard.quickStatus'
  | 'dashboard.noVisits'
  | 'dashboard.noVisitsDescription'
  | 'dashboard.noClients'
  | 'dashboard.noClientsDescription'
  | 'dashboard.noData'
  | 'dashboard.noProfitData'
  | 'clients.title'
  | 'clients.addClient'
  | 'clients.searchPlaceholder'
  | 'clients.allGenders'
  | 'clients.male'
  | 'clients.female'
  | 'clients.other'
  | 'clients.clearFilters'
  | 'clients.noClientsMatch'
  | 'clients.noClientsFound'
  | 'clients.emptyTitle'
  | 'clients.emptyBody'
  | 'onboarding.import.cta'
  | 'clients.name'
  | 'clients.phone'
  | 'clients.email'
  | 'clients.open'
  | 'clientWorkspace.fullPage'
  | 'clientWorkspace.record'
  | 'clientWorkspace.back'
  | 'clientWorkspace.totalVisits'
  | 'clientWorkspace.completedVisits'
  | 'clientWorkspace.cancelledVisits'
  | 'clientWorkspace.paidTotal'
  | 'clientWorkspace.nextVisit'
  | 'clientWorkspace.noUpcoming'
  | 'clientWorkspace.history'
  | 'clientWorkspace.historyLimited'
  | 'clientWorkspace.lastVisit'
  | 'clientWorkspace.noVisits'
  | 'clientWorkspace.details'
  | 'clientWorkspace.hideDetails'
  | 'clientWorkspace.questionnaire'
  | 'clientWorkspace.noQuestionnaire'
  | 'clientWorkspace.attachments'
  | 'clientWorkspace.noAttachments'
  | 'common.download'
  | 'clientWorkspace.fileUnavailable'
  | 'clientWorkspace.notes'
  | 'clientWorkspace.noNotes'
  | 'clientWorkspace.notePlaceholder'
  | 'clientWorkspace.addNote'
  | 'clientWorkspace.deleteNoteConfirm'
  | 'clientWorkspace.noteError'
  | 'clientWorkspace.tags'
  | 'clientConsent.title'
  | 'clientInvite.title'
  | 'clientInvite.hint'
  | 'clientInvite.email'
  | 'clientInvite.create'
  | 'clientInvite.link'
  | 'clientInvite.copy'
  | 'clientInvite.copied'
  | 'clientInvite.terms'
  | 'clientInvite.failed'
  | 'clientConsent.subscribed'
  | 'clientConsent.unsubscribed'
  | 'clientConsent.never'
  | 'clientConsent.withdraw'
  | 'clientConsent.withdrawFailed'
  | 'clientConsent.history'
  | 'clientConsent.agreed'
  | 'clientConsent.withdrew'
  | 'clientConsent.source.public_booking'
  | 'clientConsent.source.waitlist'
  | 'clientConsent.source.unsubscribe_link'
  | 'clientConsent.source.owner_request'
  | 'notifications.reviews'
  | 'notifications.reviewsHint'
  | 'notifications.googleReviewUrl'
  | 'notifications.googleReviewUrlHint'
  | 'reviews.title'
  | 'reviews.onlyLow'
  | 'reviews.empty'
  | 'reviews.loadError'
  | 'reviewPage.title'
  | 'reviewPage.rating'
  | 'reviewPage.comment'
  | 'reviewPage.send'
  | 'reviewPage.sending'
  | 'reviewPage.thanks'
  | 'reviewPage.google'
  | 'reviewPage.invalid'
  | 'reviewPage.missing'
  | 'reviewPage.error'
  | 'validation.code.invalid_url'
  | 'clientDuplicates.title'
  | 'clientDuplicates.hint'
  | 'clientDuplicates.none'
  | 'clientDuplicates.reason.phone'
  | 'clientDuplicates.reason.email'
  | 'clientDuplicates.reason.name_birthday'
  | 'clientDuplicates.mergeInto'
  | 'clientDuplicates.preview'
  | 'clientDuplicates.nothingMoves'
  | 'clientDuplicates.tagsAfter'
  | 'clientDuplicates.contactsAdded'
  | 'clientDuplicates.contactsNotAdded'
  | 'clientDuplicates.mergeShared'
  | 'clientDuplicates.merge'
  | 'clientDuplicates.mergeFailed'
  | 'clientDuplicates.recent'
  | 'clientDuplicates.merged'
  | 'clientDuplicates.undo'
  | 'clientDuplicates.undoFailed'
  | 'clientDuplicates.area.visits'
  | 'clientDuplicates.area.notes'
  | 'clientDuplicates.area.field_values'
  | 'clientDuplicates.area.consents'
  | 'clientDuplicates.area.loyalty'
  | 'clientDuplicates.area.cashback'
  | 'clientDuplicates.area.conversations'
  | 'clientDuplicates.area.telegram'
  | 'clientDuplicates.area.waitlist'
  | 'clientDuplicates.area.questionnaires'
  | 'clientDuplicates.area.online_bookings'
  | 'clientDuplicates.area.product_usage'
  | 'clientDuplicates.area.specialists'
  | 'clientSegments.segment'
  | 'clientSegments.all'
  | 'clientSegments.new'
  | 'clientSegments.returning'
  | 'clientSegments.lost'
  | 'clientSegments.sleeping'
  | 'clientSegments.no_next_visit'
  | 'clientSegments.birthday_week'
  | 'clientSegments.vip'
  | 'clientSegments.no_show'
  | 'clientSegments.debtors'
  | 'clientSegments.saved'
  | 'clientSegments.saveAs'
  | 'clientSegments.name'
  | 'clientSegments.delete'
  | 'clientSegments.saveFailed'
  | 'clients.tagFilter'
  | 'clients.tagFilterAll'
  | 'clients.select'
  | 'clients.selectAll'
  | 'clients.tagBulkInput'
  | 'clients.tagBulkAdd'
  | 'clients.tagBulkRemove'
  | 'clients.tagBulkDone'
  | 'clients.tagBulkFailed'
  | 'clientTags.title'
  | 'clientTags.hint'
  | 'clientTags.empty'
  | 'clientTags.clients'
  | 'clientTags.colour'
  | 'clientTags.noColour'
  | 'clientTags.color.amber'
  | 'clientTags.color.blue'
  | 'clientTags.color.green'
  | 'clientTags.color.pink'
  | 'clientTags.color.red'
  | 'clientTags.rename'
  | 'clientTags.newName'
  | 'clientTags.remove'
  | 'clientTags.removeConfirm'
  | 'clientTags.saveFailed'
  | 'clientWorkspace.noTags'
  | 'clientWorkspace.tagPlaceholder'
  | 'clientWorkspace.addTag'
  | 'clientWorkspace.preferences'
  | 'clientWorkspace.preferencesPlaceholder'
  | 'clientWorkspace.saveProfile'
  | 'clientWorkspace.profileError'
  | 'clientWorkspace.forbidden'
  | 'clientWorkspace.dataUnavailable'
  | 'services.subtitle'
  | 'services.editService'
  | 'services.title'
  | 'services.stats.total'
  | 'services.stats.avgPrice'
  | 'services.stats.avgDuration'
  | 'services.addService'
  | 'services.searchPlaceholder'
  | 'services.allServices'
  | 'services.activeOnly'
  | 'services.inactiveOnly'
  | 'services.clearFilters'
  | 'services.noServicesMatch'
  | 'services.noServicesFound'
  | 'services.name'
  | 'services.duration'
  | 'services.price'
  | 'services.status'
  | 'services.active'
  | 'services.inactive'
  | 'services.min'
  | 'visits.title'
  | 'visits.editVisit'
  | 'visits.newVisit'
  | 'visits.searchPlaceholder'
  | 'visits.allStatuses'
  | 'visits.planned'
  | 'visits.inProgress'
  | 'visits.completed'
  | 'visits.cancelled'
  | 'visits.clearFilters'
  | 'visits.fromDate'
  | 'visits.toDate'
  | 'visits.noVisitsMatch'
  | 'visits.noVisitsFound'
  | 'visits.date'
  | 'visits.service'
  | 'visits.specialist'
  | 'visits.status'
  | 'visits.client'
  | 'visits.serviceName'
  | 'visits.startDateTime'
  | 'visits.endDateTime'
  | 'visits.price'
  | 'visits.notes'
  | 'visits.selectClient'
  | 'visits.selectService'
  | 'visits.createVisit'
  | 'visits.updateVisit'
  | 'visits.timesInZone'
  | 'visits.addService'
  | 'visits.removeService'
  | 'visits.moveServiceUp'
  | 'visits.moveServiceDown'
  | 'visits.chainHint'
  | 'visits.sameTimeAsPrevious'
  | 'visits.moreOptions'
  | 'visits.moreOptionsHint'
  | 'visits.created'
  | 'visits.openVisit'
  | 'visits.itemsIncomplete'
  | 'visits.chainTotal'
  | 'visits.chainDuration'
  | 'visits.chainEnd'
  | 'visits.selectPaymentMethod'
  | 'visits.promoCode'
  | 'referrals.title'
  | 'referrals.whoBrought'
  | 'referrals.broughtBy'
  | 'referrals.clear'
  | 'referrals.brought'
  | 'referrals.rewarded'
  | 'referrals.waiting'
  | 'referrals.failed'
  | 'loyalty.referral_cashback'
  | 'loyalty.referral_cashback_hint'
  | 'promoCodes.title'
  | 'promoCodes.hint'
  | 'promoCodes.empty'
  | 'promoCodes.failed'
  | 'promoCodes.uses'
  | 'promoCodes.until'
  | 'promoCodes.active'
  | 'promoCodes.code'
  | 'promoCodes.kind'
  | 'promoCodes.kindPercent'
  | 'promoCodes.kindAmount'
  | 'promoCodes.value'
  | 'promoCodes.endsOn'
  | 'promoCodes.maxUses'
  | 'promoCodes.oncePerClient'
  | 'promoCodes.add'
  | 'loyalty.promoCodes'
  | 'visits.promoCodeHint'
  | 'visits.paymentOther'
  | 'visits.clientList'
  | 'visits.clientSearch'
  | 'visits.searchClientPlaceholder'
  | 'visits.clientNotFound'
  | 'visits.newClientOption'
  | 'visits.newClientNote'
  | 'visits.newClientPhone'
  | 'visits.searching'
  | 'visits.clientFromOtherBusiness'
  | 'visits.addToMyBusiness'
  | 'visits.basicMedicalInfo'
  | 'calendar.view'
  | 'calendar.timeGrid'
  | 'calendar.title'
  | 'calendar.simpleViewDescription'
  | 'calendar.advancedViewDescription'
  | 'calendar.simpleView'
  | 'calendar.advancedView'
  | 'calendar.noVisits'
  | 'calendar.visit'
  | 'calendar.visits'
  | 'calendar.backToCalendar'
  | 'calendar.previous'
  | 'calendar.next'
  | 'calendar.more'
  | 'calendar.monthView'
  | 'calendar.monthCounts'
  | 'calendar.allSpecialists'
  | 'calendar.monthCountsDescription'
  | 'calendar.eventsThisMonth'
  | 'calendar.selectedDay'
  | 'calendar.insights'
  | 'calendar.insightsTitle'
  | 'calendar.searchEvents'
  | 'calendar.dayView'
  | 'calendar.dayViewDescription'
  | 'calendar.daySchedule'
  | 'calendar.today'
  | 'calendar.staffColumns'
  | 'calendar.noStaff'
  | 'calendar.weekView'
  | 'calendar.weekViewDescription'
  | 'calendar.chain'
  | 'calendar.chainPosition'
  | 'calendar.chainServices'
  | 'calendar.free'
  | 'calendar.blocked'
  | 'calendar.nonWorking'
  | 'calendar.moveTitle'
  | 'calendar.detailsTitle'
  | 'calendar.confirmation'
  | 'calendar.clientConfirmed'
  | 'calendar.clientNotConfirmed'
  | 'calendar.callTask'
  | 'calendar.callTaskTitle'
  | 'calendar.callTaskAdded'
  | 'calendar.callTaskError'
  | 'calendar.detailsServices'
  | 'calendar.editVisit'
  | 'calendar.moveFromTo'
  | 'calendar.earlierVisits'
  | 'calendar.laterVisits'
  | 'calendar.moveDate'
  | 'calendar.moveTime'
  | 'calendar.moveSubmit'
  | 'calendar.moving'
  | 'calendar.moveConflict'
  | 'calendar.moveError'
  | 'calendar.moveInvalidTime'
  | 'calendar.resizeTitle'
  | 'calendar.resizeHint'
  | 'calendar.resizeOverlap'
  | 'calendar.resizeAfterHours'
  | 'calendar.resizeError'
  | 'employees.title'
  | 'employees.add_employee'
  | 'employees.search_placeholder'
  | 'employees.active_only'
  | 'employees.employee'
  | 'employees.position'
  | 'employees.commission'
  | 'employees.base_salary'
  | 'employees.status'
  | 'employees.hired_at'
  | 'employees.actions'
  | 'employees.no_employees'
  | 'employees.unknown'
  | 'employees.active'
  | 'employees.inactive'
  | 'employees.edit_employee'
  | 'employees.fire'
  | 'employees.confirm_fire'
  | 'employees.salary'
  | 'employees.form_coming_soon'
  | 'employees.access_denied'
  | 'employees.select_user'
  | 'employees.select_user_placeholder'
  | 'employees.select_user_required'
  | 'employees.no_available_users'
  | 'employees.position_placeholder'
  | 'employees.permissions'
  | 'employees.permission_create_visits'
  | 'employees.permission_edit_clients'
  | 'employees.permission_view_financials'
  | 'employees.permission_manage_services'
  | 'employees.edit_salary'
  | 'employees.search_user'
  | 'employees.no_users_found'
  | 'employees.commission_invalid_range'
  | 'employees.base_salary_invalid'
  | 'salary.my_salary'
  | 'salary.current_unpaid'
  | 'salary.unpaid'
  | 'salary.period'
  | 'salary.total_visits'
  | 'salary.completed'
  | 'salary.total'
  | 'salary.total_revenue'
  | 'salary.total_salary'
  | 'salary.base'
  | 'salary.commission'
  | 'salary.notes'
  | 'salary.calculated_at'
  | 'salary.no_unpaid_salary'
  | 'salary.history'
  | 'salary.visits'
  | 'salary.revenue'
  | 'salary.salary'
  | 'salary.status'
  | 'salary.paid_at'
  | 'salary.cancelled'
  | 'salary.paid'
  | 'salary.access_denied'
  | 'salary.no_history'
  | 'salary.mark_paid'
  | 'salary.mark_paid_confirm'
  | 'salary.calculate_salary'
  | 'salary.calculate_success'
  | 'salary.calculate_error'
  | 'salary.mark_paid_success'
  | 'salary.mark_paid_error'
  | 'salary.view_details'
  | 'salary.calculated_by'
  | 'salary.adjustments'
  | 'salary.adjustments_total'
  | 'salary.total_with_adjustments'
  | 'salary.paid_amount'
  | 'salary.remaining'
  | 'salary.payment_status'
  | 'salary.status.unpaid'
  | 'salary.status.partial'
  | 'salary.status.paid'
  | 'salary.status.completed'
  | 'salary.status.pending'
  | 'salary.status.failed'
  | 'salary.status.reversed'
  | 'salary.reversePayment'
  | 'salary.reverseReason'
  | 'salary.reverseConfirm'
  | 'salary.reverseHint'
  | 'salary.addAdjustment'
  | 'salary.adjustmentType'
  | 'salary.amount'
  | 'salary.description'
  | 'salary.bonus'
  | 'salary.penalty'
  | 'salary.overtime'
  | 'salary.allowance'
  | 'salary.deduction'
  | 'salary.willBeAdded'
  | 'salary.willBeDeducted'
  | 'salary.adjustmentDescription'
  | 'salary.invalidAmount'
  | 'salary.payments'
  | 'salary.recordPayment'
  | 'salary.paymentDate'
  | 'salary.paymentMethod'
  | 'salary.paymentMethod.cash'
  | 'salary.paymentMethod.card'
  | 'salary.paymentMethod.transfer'
  | 'salary.paymentMethod.other'
  | 'salary.allMethods'
  | 'salary.transfer'
  | 'salary.markPaid'
  | 'salary.deletePaymentConfirm'
  | 'salary.remainingAmount'
  | 'salary.exceedsRemaining'
  | 'salary.paymentNotes'
  | 'salary.completed'
  | 'salary.pending'
  | 'salary.failed'
  | 'settings.payroll'
  | 'settings.payroll_description'
  | 'settings.payroll_materials'
  | 'settings.payroll_materials_none'
  | 'settings.payroll_materials_full'
  | 'settings.payroll_materials_commission'
  | 'settings.payroll_tips'
  | 'settings.payroll_tips_description'
  | 'settings.payroll_tips_share'
  | 'settings.payroll_sales_share'
  | 'settings.payroll_sales_share_description'
  | 'settings.payroll_sales_share_save'
  | 'visits.tip'
  | 'visits.tip_given'
  | 'visits.tip_amount'
  | 'visits.tip_save'
  | 'visits.tip_saved'
  | 'visits.tip_error'
  | 'visits.settlement.title'
  | 'visits.settlement.price'
  | 'visits.settlement.bonuses'
  | 'visits.settlement.charges'
  | 'visits.settlement.gift'
  | 'visits.settlement.online'
  | 'visits.settlement.received'
  | 'visits.settlement.refunded'
  | 'visits.settlement.outstanding'
  | 'visits.settlement.overpayment'
  | 'visits.settlement.paid'
  | 'visits.settlement.marker'
  | 'visits.settlement.kind'
  | 'visits.settlement.kindReceipt'
  | 'visits.settlement.kindRefund'
  | 'visits.settlement.kindCharge'
  | 'visits.settlement.amount'
  | 'visits.settlement.reason'
  | 'visits.settlement.reference'
  | 'visits.settlement.appendOnly'
  | 'visits.settlement.save'
  | 'visits.settlement.cancel'
  | 'visits.settlement.open'
  | 'visits.settlement.failed'
  | 'visits.priceCorrection.title'
  | 'visits.priceCorrection.needed'
  | 'visits.priceCorrection.open'
  | 'visits.priceCorrection.newPrice'
  | 'visits.priceCorrection.item'
  | 'visits.priceCorrection.itemPrice'
  | 'visits.priceCorrection.currency'
  | 'visits.priceCorrection.reason'
  | 'visits.priceCorrection.paidBefore'
  | 'visits.priceCorrection.keep'
  | 'visits.priceCorrection.refund'
  | 'visits.priceCorrection.save'
  | 'visits.priceCorrection.cancel'
  | 'visits.priceCorrection.failed'
  | 'visits.priceCorrection.priceInvalid'
  | 'visits.priceCorrection.kept'
  | 'visits.priceCorrection.refundDue'
  | 'salary.materials'
  | 'salary.tips'
  | 'salary.product_sales'
  | 'salary.warning_payment_missing'
  | 'salary.warning_payment_review'
  | 'salary.warning_materials_currency'
  | 'salary.warning_sales_currency'
  | 'inventory.currency'
  | 'inventory.currency_salon'
  | 'payroll.title'
  | 'payroll.intro'
  | 'payroll.rules'
  | 'payroll.schemes'
  | 'payroll.add_rule'
  | 'payroll.add_scheme'
  | 'payroll.no_rules'
  | 'payroll.no_schemes'
  | 'payroll.archive'
  | 'payroll.archive_confirm'
  | 'payroll.name'
  | 'payroll.currency'
  | 'payroll.currency_none'
  | 'payroll.services'
  | 'payroll.services_kind'
  | 'payroll.services_value'
  | 'payroll.kind_percent'
  | 'payroll.kind_fixed'
  | 'payroll.per_service'
  | 'payroll.own_values'
  | 'payroll.add_own_value'
  | 'payroll.target'
  | 'payroll.target_category'
  | 'payroll.target_service'
  | 'payroll.remove'
  | 'payroll.base_salary'
  | 'payroll.attendance'
  | 'payroll.attendance_none'
  | 'payroll.attendance_hour'
  | 'payroll.attendance_shift'
  | 'payroll.attendance_value'
  | 'payroll.minimum'
  | 'payroll.rule_hint'
  | 'payroll.save_error'
  | 'payroll.scheme_kind'
  | 'payroll.kind_normal'
  | 'payroll.kind_planned'
  | 'payroll.default_rule'
  | 'payroll.criteria'
  | 'payroll.criteria_hint'
  | 'payroll.metric'
  | 'payroll.metric_revenue'
  | 'payroll.metric_services'
  | 'payroll.scope'
  | 'payroll.scope_employee'
  | 'payroll.scope_salon'
  | 'payroll.above'
  | 'payroll.step_rule'
  | 'payroll.add_criterion'
  | 'payroll.employee_scheme'
  | 'payroll.no_scheme'
  | 'payroll.from_date'
  | 'payroll.scheme'
  | 'payroll.choose_scheme'
  | 'payroll.assign'
  | 'payroll.unassign_confirm'
  | 'payroll.rule_applied'
  | 'payroll.criterion_met'
  | 'settings.payroll_rules_link'
  | 'statement.title'
  | 'statement.draft'
  | 'statement.accrued'
  | 'statement.accrue'
  | 'statement.accrue_confirm'
  | 'statement.check'
  | 'statement.changed'
  | 'statement.no_changes'
  | 'statement.change_added'
  | 'statement.change_removed'
  | 'statement.change_changed'
  | 'statement.recount'
  | 'statement.recount_confirm'
  | 'statement.pdf'
  | 'statement.pdf_error'
  | 'statement.error'
  | 'statement.date'
  | 'statement.service'
  | 'statement.price'
  | 'statement.base'
  | 'statement.rate'
  | 'statement.amount'
  | 'statement.no_lines'
  | 'statement.mark_payment_missing'
  | 'statement.mark_payment_review'
  | 'statement.mark_rule_currency'
  | 'salary.template'
  | 'salary.template_none'
  | 'payroll.templates'
  | 'payroll.add_template'
  | 'payroll.no_templates'
  | 'payroll.template_currency_calc'
  | 'salary.deleteAdjustmentConfirm'
  | 'salary.noAdjustments'
  | 'salary.noPayments'
  | 'salary.tabs.current'
  | 'salary.tabs.adjustments'
  | 'salary.tabs.payments'
  | 'salary.tabs.history'
  | 'salary.tabs.details'
  | 'salary.tabs.export'
  | 'salary.currentCalculation'
  | 'salary.currentSalary'
  | 'salary.viewSalaryDetails'
  | 'salary.breakdown'
  | 'salary.bonuses'
  | 'salary.totalVisits'
  | 'salary.totalRevenue'
  | 'salary.periodStart'
  | 'salary.periodEnd'
  | 'salary.calculatedAt'
  | 'salary.noUnpaidSalary'
  | 'salary.noHistory'
  | 'salary.export'
  | 'salary.exportDescription'
  | 'salary.mySalaryReport'
  | 'salary.personalReport'
  | 'salary.deleteAdjustment'
  | 'salary.mySalary'
  | 'salary.fillPeriod'
  | 'salary.selectSalary'
  | 'common.saving'
  | 'common.view'
  | 'nav.business'
  | 'nav.employees'
  | 'nav.my_salary'
  | 'nav.subscription'
  | 'nav.inventory'
  | 'nav.finance'
  | 'nav.analytics'
  | 'nav.loyalty'
  | 'nav.settings'
  | 'nav.notifications'
  | 'nav.collapse_menu'
  | 'nav.expand_menu'
  | 'nav.quick'
  | 'nav.more'
  | 'nav.primary'
  | 'nav.menu'
  | 'nav.manage'
  | 'nav.system'
  | 'nav.reports'
  | 'settings.title'
  | 'settings.telegram.title'
  | 'settings.telegram.hint'
  | 'settings.telegram.link'
  | 'settings.telegram.open'
  | 'settings.telegram.pressStart'
  | 'settings.telegram.check'
  | 'settings.telegram.linkedAs'
  | 'settings.telegram.linked'
  | 'settings.telegram.unlink'
  | 'settings.telegram.failed'
  | 'settings.telegram.codesHint'
  | 'settings.telegram.codesOn'
  | 'settings.telegram.turnOn'
  | 'settings.telegram.turnOff'
  | 'settings.telegram.codeLabel'
  | 'settings.telegram.codeSent'
  | 'settings.telegram.confirm'
  | 'settings.telegram.cancel'
  | 'settings.authenticator.title'
  | 'settings.authenticator.hint'
  | 'settings.authenticator.on'
  | 'settings.authenticator.setUp'
  | 'settings.authenticator.scan'
  | 'settings.authenticator.qrAlt'
  | 'settings.authenticator.keyLabel'
  | 'settings.authenticator.keepKey'
  | 'settings.authenticator.codeLabel'
  | 'settings.authenticator.confirmOn'
  | 'settings.authenticator.confirmOff'
  | 'settings.authenticator.cancel'
  | 'settings.authenticator.turnOff'
  | 'settings.authenticator.failed'
  | 'settings.legacyCurrency.title'
  | 'settings.legacyCurrency.count'
  | 'settings.legacyCurrency.hint'
  | 'settings.legacyCurrency.label'
  | 'settings.legacyCurrency.confirm'
  | 'settings.legacyCurrency.done'
  | 'settings.legacyCurrency.failed'
  | 'settings.password.title'
  | 'settings.password.googleOnly'
  | 'settings.password.set'
  | 'settings.password.sending'
  | 'settings.password.linkSent'
  | 'settings.password.linkFailed'
  | 'settings.password.change'
  | 'settings.password.changeHint'
  | 'settings.password.current'
  | 'settings.password.new'
  | 'settings.password.confirm'
  | 'settings.password.saving'
  | 'settings.password.changed'
  | 'settings.password.failed'
  | 'booking.otherCategory'
  | 'booking.categorySelected'
  | 'settings.subtitle'
  | 'settings.language'
  | 'settings.language_description'
  | 'settings.currency'
  | 'settings.currency_description'
  | 'settings.currency_eur'
  | 'settings.currency_usd'
  | 'settings.currency_czk'
  | 'settings.currency_rub'
  | 'settings.currency_uah'
  | 'settings.saving'
  | 'settings.saved'
  | 'settings.error_saving'
  | 'settings.theme'
  | 'settings.theme_description'
  | 'settings.theme_light'
  | 'settings.theme_dark'
  | 'settings.theme_system'
  | 'settings.timezone'
  | 'settings.timezone_description'
  | 'settings.date_time_format'
  | 'settings.date_format'
  | 'settings.time_format'
  | 'settings.notifications'
  | 'settings.email_notifications'
  | 'settings.email_notifications_description'
  | 'settings.push_notifications'
  | 'settings.push_notifications_description'
  | 'settings.auto_save'
  | 'settings.auto_save_enabled'
  | 'settings.auto_save_description'
  | 'settings.auto_save_interval'
  | 'settings.seconds'
  | 'settings.export_format'
  | 'settings.export_format_description'
  | 'finance.title'
  | 'finance.subtitle'
  | 'finance.revenue'
  | 'finance.product_sales'
  | 'inbox.translationTitle'
  | 'inbox.translationHint'
  | 'inbox.myLanguage'
  | 'inbox.myLanguageNone'
  | 'inbox.translationSaveFailed'
  | 'inbox.translate'
  | 'inbox.translateFailed'
  | 'inbox.translateUnknownLanguage'
  | 'inbox.translationPreview'
  | 'inbox.translationMismatch'
  | 'inbox.sendTranslation'
  | 'inbox.sendAnyway'
  | 'inbox.original'
  | 'inbox.translated'
  | 'inbox.clientGot'
  | 'clientPrivacy.title'
  | 'clientPrivacy.description'
  | 'clientPrivacy.export'
  | 'clientPrivacy.erase'
  | 'clientPrivacy.confirmText'
  | 'clientPrivacy.typeName'
  | 'clientPrivacy.confirm'
  | 'clientPrivacy.cancel'
  | 'clientPrivacy.exportFailed'
  | 'clientPrivacy.eraseFailed'
  | 'notifications.reminderOffsets'
  | 'notifications.reminderOffsetsHint'
  | 'notifications.reminderOffsetsInvalid'
  | 'settings.sessions.title'
  | 'settings.sessions.hint'
  | 'settings.sessions.unknownDevice'
  | 'settings.sessions.thisDevice'
  | 'settings.sessions.signedIn'
  | 'settings.sessions.lastActive'
  | 'settings.sessions.end'
  | 'settings.sessions.ending'
  | 'settings.sessions.endFailed'
  | 'settings.sessions.endOthers'
  | 'settings.sessions.endOthersConfirm'
  | 'schedule.tab.leave'
  | 'leave.askTitle'
  | 'leave.kind'
  | 'leave.kind.vacation'
  | 'leave.kind.day_off'
  | 'leave.kind.sick'
  | 'leave.from'
  | 'leave.to'
  | 'leave.note'
  | 'leave.ask'
  | 'leave.salonTitle'
  | 'leave.mineTitle'
  | 'leave.empty'
  | 'leave.status.pending'
  | 'leave.status.approved'
  | 'leave.status.rejected'
  | 'leave.status.cancelled'
  | 'leave.visits'
  | 'leave.visitsWarning'
  | 'leave.approve'
  | 'leave.approveAnyway'
  | 'leave.reject'
  | 'leave.cancel'
  | 'leave.saveFailed'
  | 'salonExit.title'
  | 'salonExit.description'
  | 'salonExit.subscriptionLink'
  | 'salonExit.export'
  | 'salonExit.exportFailed'
  | 'salonExit.delete'
  | 'salonExit.confirmText'
  | 'salonExit.typeName'
  | 'salonExit.confirm'
  | 'salonExit.cancel'
  | 'salonExit.deleteFailed'
  | 'salonExit.scheduled'
  | 'salonExit.keep'
  | 'salonExit.notRenewing'
  | 'salonExit.keepRenewing'
  | 'salonExit.renewing'
  | 'digest.title'
  | 'digest.description'
  | 'digest.enable'
  | 'digest.hour'
  | 'digest.channel'
  | 'digest.channel_email'
  | 'digest.channel_telegram'
  | 'digest.save'
  | 'digest.saved'
  | 'digest.saveFailed'
  | 'digest.timezone'
  | 'digest.telegram_hint'
  | 'autoExport.title'
  | 'autoExport.description'
  | 'autoExport.enable'
  | 'autoExport.interval'
  | 'autoExport.every24h'
  | 'autoExport.every12h'
  | 'autoExport.every6h'
  | 'autoExport.every4h'
  | 'autoExport.every15m'
  | 'autoExport.paid'
  | 'autoExport.paidRefused'
  | 'autoExport.channel'
  | 'autoExport.save'
  | 'autoExport.saved'
  | 'autoExport.saveFailed'
  | 'autoExport.contents'
  | 'autoExport.telegramHint'
  | 'autoExport.notYet'
  | 'autoExport.lastSent'
  | 'features.auto_export'
  | 'audit.action.autoExportSent'
  | 'webAnalytics.title'
  | 'webAnalytics.description'
  | 'webAnalytics.enable'
  | 'webAnalytics.ga4'
  | 'webAnalytics.pixel'
  | 'webAnalytics.save'
  | 'webAnalytics.saved'
  | 'webAnalytics.saveFailed'
  | 'webAnalytics.consentNote'
  | 'tracking.title'
  | 'tracking.text'
  | 'tracking.allow'
  | 'tracking.decline'
  | 'features.web_analytics'
  | 'visitWork.title'
  | 'visitWork.formula'
  | 'visitWork.saveFormula'
  | 'visitWork.saved'
  | 'visitWork.before'
  | 'visitWork.after'
  | 'visitWork.addBefore'
  | 'visitWork.addAfter'
  | 'visitWork.deletePhoto'
  | 'visitWork.failed'
  | 'visitWork.none'
  | 'nav.tasks'
  | 'tasks.title'
  | 'tasks.subtitle'
  | 'tasks.task'
  | 'tasks.assignee'
  | 'tasks.chooseAssignee'
  | 'tasks.due'
  | 'tasks.dueShort'
  | 'tasks.overdue'
  | 'tasks.add'
  | 'tasks.mine'
  | 'tasks.all'
  | 'tasks.showDone'
  | 'tasks.empty'
  | 'tasks.done'
  | 'tasks.unassigned'
  | 'tasks.delete'
  | 'tasks.deleteConfirm'
  | 'tasks.saveFailed'
  | 'tasks.bulkTitle'
  | 'tasks.bulkCreate'
  | 'tasks.bulkDone'
  | 'serviceMaterials.title'
  | 'serviceMaterials.hint'
  | 'serviceMaterials.none'
  | 'serviceMaterials.material'
  | 'serviceMaterials.choose'
  | 'serviceMaterials.quantity'
  | 'serviceMaterials.add'
  | 'serviceMaterials.remove'
  | 'serviceMaterials.save'
  | 'serviceMaterials.saved'
  | 'serviceMaterials.saveFailed'
  | 'finance.materials_cost'
  | 'catalogImport.title'
  | 'catalogImport.description'
  | 'catalogImport.kind'
  | 'catalogImport.kind.services'
  | 'catalogImport.kind.products'
  | 'catalogImport.kind.employees'
  | 'catalogImport.kind.balances'
  | 'catalogImport.hint.services'
  | 'catalogImport.hint.products'
  | 'catalogImport.hint.employees'
  | 'catalogImport.hint.balances'
  | 'catalogImport.file'
  | 'catalogImport.check'
  | 'catalogImport.failed'
  | 'catalogImport.summary'
  | 'catalogImport.done'
  | 'catalogImport.rows'
  | 'catalogImport.row'
  | 'catalogImport.name'
  | 'catalogImport.result'
  | 'catalogImport.problem'
  | 'catalogImport.apply'
  | 'catalogImport.downloadErrors'
  | 'catalogImport.action.create'
  | 'catalogImport.action.update'
  | 'catalogImport.action.unchanged'
  | 'catalogImport.action.error'
  | 'catalogImport.error.name_required'
  | 'catalogImport.error.price_invalid'
  | 'catalogImport.error.duration_invalid'
  | 'catalogImport.error.quantity_invalid'
  | 'catalogImport.error.duplicate_in_file'
  | 'catalogImport.error.text_too_long'
  | 'catalogImport.error.email_invalid'
  | 'catalogImport.error.phone_invalid'
  | 'catalogImport.error.commission_invalid'
  | 'catalogImport.error.currency_invalid'
  | 'catalogImport.error.email_or_phone_required'
  | 'catalogImport.error.user_exists'
  | 'catalogImport.error.points_invalid'
  | 'catalogImport.error.cashback_invalid'
  | 'catalogImport.error.balance_required'
  | 'catalogImport.error.client_not_found'
  | 'catalogImport.error.client_ambiguous'
  | 'catalogImport.error.create_failed'
  | 'catalogImport.error.balance_failed'
  | 'catalogImport.error.extra_columns'
  | 'catalogImport.error.cell_too_long'
  | 'salonsSummary.tab'
  | 'salonsSummary.hint'
  | 'salonsSummary.cut'
  | 'salonsSummary.salon'
  | 'salonsSummary.visits'
  | 'salonsSummary.completed'
  | 'salonsSummary.noShows'
  | 'salonsSummary.cancelled'
  | 'salonsSummary.revenue'
  | 'salonsSummary.newClients'
  | 'salonsSummary.total'
  | 'staffLoad.tab'
  | 'staffLoad.title'
  | 'staffLoad.hint'
  | 'staffLoad.cut'
  | 'staffLoad.master'
  | 'staffLoad.working'
  | 'staffLoad.booked'
  | 'staffLoad.load'
  | 'staffLoad.outside'
  | 'staffLoad.byWeekday'
  | 'staffLoad.byHour'
  | 'finance.expenses'
  | 'finance.profit'
  | 'finance.profit_margin'
  | 'finance.date_from'
  | 'finance.date_to'
  | 'finance.category'
  | 'finance.all_categories'
  | 'finance.add_expense'
  | 'finance.expenses_by_category'
  | 'finance.expenses_list'
  | 'finance.no_expenses'
  | 'finance.date'
  | 'finance.description'
  | 'finance.amount'
  | 'finance.payment_method'
  | 'finance.actions'
  | 'finance.confirm_delete'
  | 'finance.form_coming_soon'
  | 'finance.currency'
  | 'finance.no_category'
  | 'finance.amount_required'
  | 'finance.date_required'
  | 'finance.description_placeholder'
  | 'finance.payment_cash'
  | 'finance.payment_card'
  | 'finance.payment_transfer'
  | 'finance.payment_other'
  | 'finance.payments_volume'
  | 'finance.completed'
  | 'finance.total'
  | 'finance.sum'
  | 'finance.count'
  | 'finance.share'
  | 'subscription.transaction.cancellation'
  | 'subscription.transaction.reactivation'
  | 'finance.payment_other'
  | 'subscription.title'
  | 'trial.banner_active'
  | 'trial.banner_cta'
  | 'trial.banner_expired'
  | 'subscription.usage_title'
  | 'subscription.crm_usage'
  | 'subscription.ai_usage'
  | 'subscription.within_limit'
  | 'subscription.limit_exceeded'
  | 'subscription.notRequired'
  | 'subscription.currentSubscription'
  | 'subscription.portal.open'
  | 'subscription.portal.noCard'
  | 'subscription.portal.unavailable'
  | 'subscription.portal.failed'
  | 'subscription.trialActive'
  | 'subscription.trialEnds'
  | 'subscription.availablePlans'
  | 'subscription.currentPlan'
  | 'subscription.subscribe'
  | 'subscription.noSubscription'
  | 'subscription.selectPlan'
  | 'subscription.noPlansAvailable'
  | 'subscription.contactAdmin'
  | 'subscription.cancel'
  | 'subscription.cancelled'
  | 'subscription.reactivate'
  | 'subscription.pendingCancellation'
  | 'subscription.transactionHistory'
  | 'subscription.history'
  | 'subscription.status_label'
  | 'subscription.status.active'
  | 'subscription.status.cancelled'
  | 'subscription.status.expired'
  | 'subscription.status.past_due'
  | 'subscription.transaction.succeeded'
  | 'subscription.transaction.pending'
  | 'subscription.transaction.failed'
  | 'subscription.transaction.refunded'
  | 'subscription.checkoutUnavailable'
  | 'subscription.checkoutCancelled'
  | 'subscription.checkoutVerifyError'
  | 'subscription.checkoutActive'
  | 'subscription.checkoutPending'
  | 'subscription.checkoutUnpaid'
  | 'subscription.checkoutChecking'
  | 'subscription.checkoutRetry'
  | 'subscription.cancellation_date'
  | 'subscription.days_remaining'
  | 'subscription.trial_period'
  | 'subscription.trial_period_active'
  | 'subscription.trialEnded'
  | 'subscription.period_ends'
  | 'subscription.per_month'
  | 'subscription.per_year'
  | 'subscription.period_days'
  | 'subscription.plan_label'
  | 'subscription.created_label'
  | 'subscription.period_end_label'
  | 'subscription.plan_number'
  | 'subscription.failed_subscribe'
  | 'subscription.failed_cancel'
  | 'subscription.failed_reactivate'
  | 'subscription.active_label'
  | 'inventory.title'
  | 'inventory.add_product'
  | 'inventory.edit_product'
  | 'inventory.name'
  | 'inventory.description'
  | 'inventory.category'
  | 'inventory.quantity'
  | 'inventory.min_quantity'
  | 'inventory.unit'
  | 'inventory.price'
  | 'inventory.purchasePrice'
  | 'inventory.purchasePriceHint'
  | 'inventory.barcode'
  | 'inventory.supplier'
  | 'inventory.location'
  | 'inventory.actions'
  | 'inventory.edit'
  | 'inventory.confirm_delete'
  | 'inventory.delete'
  | 'inventory.add_quantity'
  | 'inventory.add_quantity_to'
  | 'inventory.low_stock'
  | 'inventory.low_stock_warning'
  | 'inventory.low_stock_description'
  | 'inventory.low_stock_only'
  | 'inventory.search_placeholder'
  | 'inventory.no_products'
  | 'analytics.title'
  | 'analytics.subtitle'
  | 'analytics.retention'
  | 'analytics.cohorts'
  | 'analytics.trends'
  | 'analytics.forecast'
  | 'analytics.services_specialists'
  | 'analytics.insights'
  | 'analytics.benchmarks'
  | 'analytics.byService'
  | 'analytics.bySpecialist'
  | 'analytics.forecastPeriod'
  | 'analytics.forecastValue'
  | 'analytics.retention_7_days'
  | 'analytics.retention_30_days'
  | 'analytics.retention_90_days'
  | 'analytics.repeat_rate'
  | 'analytics.avg_days_between_visits'
  | 'analytics.total_clients'
  | 'analytics.repeat_clients'
  | 'analytics.cohort_month'
  | 'analytics.trend_metric'
  | 'analytics.trend_comparison'
  | 'analytics.current_value'
  | 'analytics.previous_value'
  | 'analytics.change'
  | 'analytics.change_percent'
  | 'analytics.trend_up'
  | 'analytics.trend_down'
  | 'analytics.trend_stable'
  | 'analytics.forecast_type'
  | 'analytics.forecast_periods'
  | 'analytics.historical_average'
  | 'analytics.last_value'
  | 'analytics.service_name'
  | 'analytics.visit_count'
  | 'analytics.total_revenue'
  | 'analytics.avg_price'
  | 'analytics.unique_clients'
  | 'analytics.ltv_per_client'
  | 'analytics.visits_per_client'
  | 'analytics.specialist_name'
  | 'analytics.avg_check'
  | 'analytics.revenue_per_client'
  | 'analytics.insight_type_info'
  | 'analytics.insight_type_warning'
  | 'analytics.insight_type_success'
  | 'analytics.insight_priority_low'
  | 'analytics.insight_priority_medium'
  | 'analytics.insight_priority_high'
  | 'analytics.benchmarks_available'
  | 'analytics.benchmarks_not_available'
  | 'analytics.business_count'
  | 'analytics.avg_check_benchmark'
  | 'analytics.avg_visits_per_client'
  | 'analytics.avg_retention_rate'
  | 'analytics.avg_daily_load'
  | 'analytics.no_data'
  | 'analytics.loading'
  | 'analytics.date_from'
  | 'analytics.date_to'
  | 'analytics.metric_revenue'
  | 'analytics.metric_clients'
  | 'analytics.metric_visits'
  | 'analytics.metric_average_check'
  | 'analytics.metric_load'
  | 'analytics.comparison_mom'
  | 'analytics.comparison_wow'
  | 'analytics.comparison_yoy'
  | 'analytics.forecast_revenue'
  | 'analytics.forecast_visits'
  | 'loyalty.title'
  | 'loyalty.subtitle'
  | 'loyalty.program_settings'
  | 'loyalty.levels'
  | 'loyalty.promotions'
  | 'loyalty.transactions'
  | 'loyalty.program_type'
  | 'loyalty.program_points'
  | 'loyalty.program_cashback'
  | 'loyalty.program_hybrid'
  | 'loyalty.points_per_currency'
  | 'loyalty.points_name'
  | 'loyalty.currency_per_point'
  | 'loyalty.cashback_percent'
  | 'loyalty.use_levels'
  | 'loyalty.points_expiry_days'
  | 'loyalty.birthday_bonus_enabled'
  | 'loyalty.birthday_bonus_points'
  | 'loyalty.birthday_bonus_percent'
  | 'loyalty.max_bonus_payment_percent'
  | 'loyalty.is_active'
  | 'loyalty.create_program'
  | 'loyalty.edit_program'
  | 'loyalty.delete_program'
  | 'loyalty.confirm_delete_program'
  | 'loyalty.confirm_delete_level'
  | 'loyalty.confirm_delete_promotion'
  | 'loyalty.add_level'
  | 'loyalty.edit_level'
  | 'loyalty.level_name'
  | 'loyalty.level_number'
  | 'loyalty.min_spending'
  | 'loyalty.points_multiplier'
  | 'loyalty.cashback_multiplier'
  | 'loyalty.benefits'
  | 'loyalty.color'
  | 'loyalty.add_promotion'
  | 'loyalty.topClients'
  | 'loyalty.client'
  | 'loyalty.promotionEffect'
  | 'loyalty.promotion'
  | 'loyalty.usageCount'
  | 'loyalty.uniqueClients'
  | 'loyalty.pointsAwarded'
  | 'export.formatDocument'
  | 'export.formatSpreadsheet'
  | 'export.formatText'
  | 'export.formatPrint'
  | 'loyalty.description'
  | 'loyalty.promotionClientId'
  | 'loyalty.promotionServiceIds'
  | 'loyalty.clientId'
  | 'loyalty.clientIdPlaceholder'
  | 'loyalty.allTypes'
  | 'loyalty.enterClientId'
  | 'loyalty.edit_promotion'
  | 'loyalty.promotion_name'
  | 'loyalty.promotion_type'
  | 'loyalty.promotion_double_points'
  | 'loyalty.promotion_extra_cashback'
  | 'loyalty.promotion_bonus_points'
  | 'loyalty.promotion_discount'
  | 'loyalty.bonus_points'
  | 'loyalty.discount_percent'
  | 'loyalty.start_date'
  | 'loyalty.end_date'
  | 'loyalty.min_amount'
  | 'loyalty.for_all_clients'
  | 'loyalty.for_specific_client'
  | 'loyalty.client_balance'
  | 'loyalty.points'
  | 'clients.lastVisit'
  | 'clients.visitsCount'
  | 'loyalty.stats.participants'
  | 'loyalty.stats.earned'
  | 'loyalty.stats.spent'
  | 'loyalty.stats.active'
  | 'loyalty.cashback'
  | 'loyalty.current_level'
  | 'loyalty.transaction_history'
  | 'loyalty.transaction_type'
  | 'loyalty.transaction_earned'
  | 'loyalty.transaction_spent'
  | 'loyalty.transaction_birthday'
  | 'loyalty.transaction_level_up'
  | 'loyalty.use_points'
  | 'loyalty.points_to_use'
  | 'loyalty.cashback_to_use'
  | 'loyalty.discount_amount'
  | 'loyalty.no_program'
  | 'loyalty.program_not_active'
  | 'loyalty.activate_program'
  | 'loyalty.deactivate_program'
  | 'loyalty.no_levels'
  | 'loyalty.no_promotions'
  | 'loyalty.no_transactions'
  | 'loyalty.service_ids'
  | 'loyalty.service_ids_placeholder'
  | 'common.currency'
  | 'common.close'
  | 'settings.calendar.title'
  | 'settings.calendar.hint'
  | 'settings.calendar.create'
  | 'settings.calendar.rotate'
  | 'settings.calendar.off'
  | 'settings.calendar.copy'
  | 'settings.calendar.failed'
  | 'settings.googleCalendar.title'
  | 'settings.googleCalendar.hint'
  | 'settings.googleCalendar.connect'
  | 'settings.googleCalendar.disconnect'
  | 'settings.googleCalendar.since'
  | 'settings.googleCalendar.revoked'
  | 'settings.googleCalendar.notConnected'
  | 'settings.googleCalendar.failed'
  | 'settings.googleCalendar.back'
  | 'visits.repeat'
  | 'visits.repeatNone'
  | 'visits.repeatWeekly'
  | 'visits.repeatTwoWeeks'
  | 'visits.repeatDaily'
  | 'visits.repeatCount'
  | 'visits.inSeries'
  | 'visits.history.title'
  | 'visits.history.empty'
  | 'visits.history.byClient'
  | 'visits.history.online'
  | 'visits.history.someone'
  | 'visits.cancelFollowing'
  | 'visits.seriesSkipped'
  | 'common.days'
  | 'common.actions'
  | 'common.moreActions'
  | 'common.required_field'
  | 'common.error_saving'
  | 'landing.preview.sampleNotice'
  | 'landing.nav.toggleMenu'
  | 'landing.hero.title'
  | 'landing.hero.subtitle'
  | 'landing.hero.badge'
  | 'landing.hero.cta_start'
  | 'landing.hero.cta_login'
  | 'landing.hero.cta_app'
  | 'landing.hero.preview_title'
  | 'landing.hero.preview_slot1'
  | 'landing.hero.preview_slot2'
  | 'landing.features.title'
  | 'landing.features.subtitle'
  | 'landing.features.booking_title'
  | 'landing.features.booking_desc'
  | 'landing.features.calendar_title'
  | 'landing.features.calendar_desc'
  | 'landing.features.clients_title'
  | 'landing.features.clients_desc'
  | 'landing.features.assistant_title'
  | 'landing.features.assistant_desc'
  | 'landing.features.analytics_title'
  | 'landing.features.analytics_desc'
  | 'landing.features.finance_title'
  | 'landing.features.finance_desc'
  | 'landing.tour.title'
  | 'landing.tour.subtitle'
  | 'landing.tour.calendar_tab'
  | 'landing.tour.clients_tab'
  | 'landing.tour.assistant_tab'
  | 'landing.tour.step1_title'
  | 'landing.tour.step1_desc'
  | 'landing.tour.step2_title'
  | 'landing.tour.step2_desc'
  | 'landing.tour.step3_title'
  | 'landing.tour.step3_desc'
  | 'landing.faq.title'
  | 'landing.faq.subtitle'
  | 'landing.faq.q1'
  | 'landing.faq.a1'
  | 'landing.faq.q2'
  | 'landing.faq.a2'
  | 'landing.faq.q3'
  | 'landing.faq.a3'
  | 'landing.faq.q4'
  | 'landing.faq.a4'
  | 'landing.faq.q5'
  | 'landing.faq.a5'
  | 'landing.nav.features'
  | 'landing.nav.tour'
  | 'landing.nav.faq'
  | 'landing.nav.pricing'
  | 'landing.pricing.title'
  | 'landing.pricing.subtitle'
  | 'landing.pricing.crm_tab'
  | 'landing.pricing.ai_tab'
  | 'landing.pricing.per_month'
  | 'landing.pricing.choose_plan'
  | 'landing.pricing.draft_badge'
  | 'landing.pricing.loading'
  | 'landing.pricing.error'
  | 'landing.nav.contact'
  | 'landing.footer.rights'
  | 'landing.footer.privacy'
  | 'landing.footer.terms'
  | 'landing.footer.status_preview'
  | 'landing.footer.privacy_preview'
  | 'landing.footer.terms_preview'
  | 'landing.footer.contact_support'
  | 'landing.hero.trial_note'
  | 'landing.hero.tour_link'
  | 'landing.mock.today'
  | 'landing.mock.greeting'
  | 'landing.mock.visits'
  | 'landing.mock.revenue'
  | 'landing.mock.occupancy'
  | 'landing.mock.upcoming'
  | 'landing.mock.new_booking'
  | 'landing.mock.new_booking_detail'
  | 'landing.mock.svc_haircut'
  | 'landing.mock.svc_manicure'
  | 'landing.mock.svc_coloring'
  | 'landing.mock.svc_pedicure'
  | 'landing.mock.svc_massage'
  | 'landing.mock.svc_brows'
  | 'landing.mock.staff1'
  | 'landing.mock.staff2'
  | 'landing.mock.staff3'
  | 'landing.mock.client_visits'
  | 'landing.mock.client_last'
  | 'landing.mock.client_last_value'
  | 'landing.mock.client_bonus'
  | 'landing.mock.client_tags'
  | 'landing.stats.trial_value'
  | 'landing.stats.trial_label'
  | 'landing.stats.booking_value'
  | 'landing.stats.booking_label'
  | 'landing.stats.lang_value'
  | 'landing.stats.lang_label'
  | 'landing.stats.devices_value'
  | 'landing.stats.devices_label'
  | 'landing.features.eyebrow'
  | 'landing.more.title'
  | 'landing.more.waitlist_title'
  | 'landing.more.waitlist_desc'
  | 'landing.more.loyalty_title'
  | 'landing.more.loyalty_desc'
  | 'landing.more.campaigns_title'
  | 'landing.more.campaigns_desc'
  | 'landing.more.inventory_title'
  | 'landing.more.inventory_desc'
  | 'landing.more.import_title'
  | 'landing.more.import_desc'
  | 'landing.more.exports_title'
  | 'landing.more.exports_desc'
  | 'landing.ai.eyebrow'
  | 'landing.ai.title'
  | 'landing.ai.subtitle'
  | 'landing.ai.p1'
  | 'landing.ai.p2'
  | 'landing.ai.p3'
  | 'landing.ai.chat_q1'
  | 'landing.ai.chat_a1'
  | 'landing.ai.chat_q2'
  | 'landing.ai.plan_step'
  | 'landing.ai.plan_detail'
  | 'landing.ai.listening'
  | 'landing.steps.eyebrow'
  | 'landing.steps.title'
  | 'landing.steps.s1_title'
  | 'landing.steps.s1_desc'
  | 'landing.steps.s2_title'
  | 'landing.steps.s2_desc'
  | 'landing.steps.s3_title'
  | 'landing.steps.s3_desc'
  | 'landing.audience.title'
  | 'landing.audience.salon_title'
  | 'landing.audience.salon_desc'
  | 'landing.audience.solo_title'
  | 'landing.audience.solo_desc'
  | 'landing.audience.owner_title'
  | 'landing.audience.owner_desc'
  | 'landing.audience.kinds'
  | 'landing.nav.industries'
  | 'landing.industries.eyebrow'
  | 'landing.industries.title'
  | 'landing.industries.subtitle'
  | 'landing.industries.more_title'
  | 'landing.industries.more'
  | 'landing.industries.note'
  | 'landing.industries.missing'
  | 'landing.industries.pricing_link'
  | 'landing.industries.beauty_title'
  | 'landing.industries.beauty_desc'
  | 'landing.industries.beauty_example'
  | 'landing.industries.clinic_title'
  | 'landing.industries.clinic_desc'
  | 'landing.industries.clinic_example'
  | 'landing.industries.auto_title'
  | 'landing.industries.auto_desc'
  | 'landing.industries.auto_example'
  | 'landing.industries.physio_title'
  | 'landing.industries.physio_desc'
  | 'landing.industries.physio_example'
  | 'landing.industries.therapy_title'
  | 'landing.industries.therapy_desc'
  | 'landing.industries.therapy_example'
  | 'landing.industries.tattoo_title'
  | 'landing.industries.tattoo_desc'
  | 'landing.industries.tattoo_example'
  | 'landing.industries.vet_title'
  | 'landing.industries.vet_desc'
  | 'landing.industries.vet_example'
  | 'landing.industries.trainer_title'
  | 'landing.industries.trainer_desc'
  | 'landing.industries.trainer_example'
  | 'landing.industries.tutor_title'
  | 'landing.industries.tutor_desc'
  | 'landing.industries.tutor_example'
  | 'landing.industries.photo_title'
  | 'landing.industries.photo_desc'
  | 'landing.industries.photo_example'
  | 'landing.industries.repair_title'
  | 'landing.industries.repair_desc'
  | 'landing.industries.repair_example'
  | 'landing.industries.advisor_title'
  | 'landing.industries.advisor_desc'
  | 'landing.industries.advisor_example'
  | 'landing.pricing.perk1'
  | 'landing.pricing.perk2'
  | 'landing.pricing.perk3'
  | 'landing.cta.title'
  | 'landing.cta.start'
  | 'landing.cta.open'
  | 'landing.footer.tagline'
  | 'landing.footer.product'
  | 'landing.footer.account'
  | 'landing.footer.legal'
  | 'notfound.title'
  | 'notfound.subtitle'
  | 'notfound.to_home'
  | 'notfound.to_app'
  | 'onboarding.welcome.ownerTitle'
  | 'onboarding.welcome.ownerBody'
  | 'onboarding.welcome.ownerContinueBody'
  | 'onboarding.welcome.soloTitle'
  | 'onboarding.welcome.soloBody'
  | 'onboarding.welcome.staffTitle'
  | 'onboarding.welcome.staffBody'
  | 'onboarding.welcome.start'
  | 'onboarding.welcome.open'
  | 'onboarding.welcome.later'
  | 'onboarding.checklist.expand'
  | 'onboarding.checklist.collapse'
  | 'onboarding.checklist.title'
  | 'onboarding.checklist.description'
  | 'onboarding.checklist.settingsLink'
  | 'onboarding.checklist.progressLabel'
  | 'onboarding.checklist.hide'
  | 'onboarding.checklist.locked'
  | 'onboarding.checklist.done'
  | 'onboarding.checklist.next'
  | 'onboarding.checklist.allDone'
  | 'onboarding.step.business.title'
  | 'onboarding.step.business.body'
  | 'onboarding.step.business.cta'
  | 'onboarding.step.service.title'
  | 'onboarding.step.service.body'
  | 'onboarding.step.service.cta'
  | 'onboarding.step.staff.title'
  | 'onboarding.step.staff.body'
  | 'onboarding.step.staff.cta'
  | 'onboarding.step.staff.soloTitle'
  | 'onboarding.step.staff.workAlone'
  | 'onboarding.step.schedule.title'
  | 'onboarding.step.schedule.body'
  | 'onboarding.step.schedule.cta'
  | 'onboarding.step.booking.title'
  | 'onboarding.step.booking.body'
  | 'onboarding.step.booking.cta'
  | 'onboarding.step.cancel'
  | 'onboarding.hint.clients.title'
  | 'onboarding.hint.clients.body'
  | 'onboarding.hint.clients.cta'
  | 'onboarding.hint.services.title'
  | 'onboarding.hint.services.body'
  | 'onboarding.hint.services.cta'
  | 'onboarding.hint.calendar.title'
  | 'onboarding.hint.calendar.body'
  | 'onboarding.hint.calendar.cta'
  | 'onboarding.hint.dismiss'
  | 'onboarding.tour.title'
  | 'onboarding.tour.dashboard'
  | 'onboarding.tour.clients'
  | 'onboarding.tour.calendar'
  | 'onboarding.tour.assistant'
  | 'onboarding.tour.dashboardBody'
  | 'onboarding.tour.clientsBody'
  | 'onboarding.tour.calendarBody'
  | 'onboarding.tour.assistantBody'
  | 'onboarding.tour.next'
  | 'onboarding.tour.back'
  | 'onboarding.tour.skip'
  | 'onboarding.tour.done'
  | 'onboarding.settings.title'
  | 'onboarding.settings.description'
  | 'onboarding.settings.showTour'
  | 'onboarding.settings.showChecklist'
  | 'onboarding.settings.saved'
  | 'onboarding.settings.saveError'
  | 'onboarding.error.save'
  | 'nav.schedule'
  | 'schedule.title'
  | 'schedule.subtitle'
  | 'schedule.noAccess'
  | 'schedule.specialist'
  | 'schedule.timezone'
  | 'schedule.tab.weekly'
  | 'schedule.tab.exceptions'
  | 'schedule.tab.rules'
  | 'schedule.weekly.hint'
  | 'schedule.weekday.mon'
  | 'schedule.weekday.tue'
  | 'schedule.weekday.wed'
  | 'schedule.weekday.thu'
  | 'schedule.weekday.fri'
  | 'schedule.weekday.sat'
  | 'schedule.weekday.sun'
  | 'schedule.dayOff'
  | 'schedule.addWindow'
  | 'schedule.copyDayOpen'
  | 'schedule.copyDayTo'
  | 'schedule.copyWeekdays'
  | 'schedule.copyAllDays'
  | 'schedule.copyDayHint'
  | 'schedule.copy'
  | 'schedule.copyWeekOpen'
  | 'schedule.copyWeekTo'
  | 'schedule.copyWeekHint'
  | 'schedule.copyWeek'
  | 'schedule.copied'
  | 'schedule.start'
  | 'schedule.end'
  | 'schedule.reason'
  | 'schedule.reasonPlaceholder'
  | 'schedule.confirmDelete'
  | 'schedule.error.nonexistentTime'
  | 'schedule.error.timeRange'
  | 'schedule.error.bufferRange'
  | 'schedule.error.horizonRange'
  | 'schedule.error.leadRange'
  | 'schedule.error.cancelWindowRange'
  | 'schedule.error.save'
  | 'schedule.error.load'
  | 'schedule.exceptions.hint'
  | 'schedule.exceptions.title'
  | 'schedule.exceptions.closed'
  | 'schedule.exceptions.closedLabel'
  | 'schedule.exceptions.day'
  | 'schedule.exceptions.add'
  | 'schedule.exceptions.update'
  | 'schedule.exceptions.empty'
  | 'schedule.blocks.title'
  | 'schedule.blocks.hint'
  | 'schedule.blocks.add'
  | 'schedule.blocks.empty'
  | 'schedule.rules.title'
  | 'schedule.rules.hint'
  | 'schedule.rules.noBusiness'
  | 'schedule.rules.timezone'
  | 'schedule.rules.timezoneHint'
  | 'schedule.rules.horizon'
  | 'schedule.rules.horizonHint'
  | 'schedule.rules.lead'
  | 'schedule.rules.leadHint'
  | 'schedule.rules.cancelWindow'
  | 'schedule.rules.cancelWindowHint'
  | 'schedule.rules.readOnly'
  | 'schedule.rules.save'
  | 'schedule.rules.saved'
  | 'schedule.buffers.title'
  | 'schedule.buffers.hint'
  | 'schedule.buffers.duration'
  | 'schedule.buffers.before'
  | 'schedule.buffers.after'
  | 'schedule.buffers.empty'
  | 'nav.questionnaires'
  | 'questionnaires.title'
  | 'questionnaires.new'
  | 'questionnaires.emptyTitle'
  | 'questionnaires.emptyDescription'
  | 'questionnaires.fieldsCount'
  | 'questionnaires.service'
  | 'questionnaires.status'
  | 'questionnaires.updated'
  | 'questionnaires.publishedVersion'
  | 'questionnaires.draftOnly'
  | 'questionnaires.noService'
  | 'questionnaires.businessRequired'
  | 'questionnaires.noAccess'
  | 'questionnaires.untitled'
  | 'questionnaires.emptyFields'
  | 'questionnaires.backToList'
  | 'questionnaireEditor.createTitle'
  | 'questionnaireEditor.editTitle'
  | 'questionnaireEditor.name'
  | 'questionnaireEditor.namePlaceholder'
  | 'questionnaireEditor.description'
  | 'questionnaireEditor.descriptionPlaceholder'
  | 'questionnaireEditor.service'
  | 'questionnaireEditor.serviceHint'
  | 'questionnaireEditor.fields'
  | 'questionnaireEditor.fieldsHint'
  | 'questionnaireEditor.add'
  | 'questionnaireEditor.type'
  | 'questionnaireEditor.label'
  | 'questionnaireEditor.labelPlaceholder'
  | 'questionnaireEditor.fieldHint'
  | 'questionnaireEditor.fieldHintPlaceholder'
  | 'questionnaireEditor.required'
  | 'questionnaireEditor.options'
  | 'questionnaireEditor.optionsHint'
  | 'questionnaireEditor.maxSelected'
  | 'questionnaireEditor.maxSelectedHint'
  | 'questionnaireEditor.moveUp'
  | 'questionnaireEditor.moveDown'
  | 'questionnaireEditor.remove'
  | 'questionnaireEditor.keyHint'
  | 'questionnaireEditor.preview'
  | 'questionnaireEditor.hidePreview'
  | 'questionnaireEditor.previewTitle'
  | 'questionnaireEditor.noFields'
  | 'questionnaireEditor.type.text'
  | 'questionnaireEditor.type.long_text'
  | 'questionnaireEditor.type.single_choice'
  | 'questionnaireEditor.type.multi_choice'
  | 'questionnaireEditor.type.boolean'
  | 'questionnaireEditor.type.signature'
  | 'questionnairePage.signature.hint'
  | 'questionnairePage.signature.clear'
  | 'questionnairePage.error.invalidSignature'
  | 'questionnairePage.error.signatureTooLarge'
  | 'questionnaireAnswers.signatureAlt'
  | 'questionnaireAnswers.downloadPdf'
  | 'questionnaireAnswers.pdfError'
  | 'questionnaireEditor.answerPlaceholder'
  | 'questionnaireEditor.saveDraft'
  | 'questionnaireEditor.publish'
  | 'questionnaireEditor.publishing'
  | 'questionnaireEditor.saved'
  | 'questionnaireEditor.saveError'
  | 'questionnaireEditor.publishError'
  | 'questionnaireEditor.errorName'
  | 'questionnaireEditor.errorLabel'
  | 'questionnaireEditor.errorOptionsCount'
  | 'questionnaireEditor.errorOptionsDuplicate'
  | 'questionnaireEditor.errorOptionLong'
  | 'questionnaireEditor.errorMaxSelected'
  | 'questionnaireEditor.errorFieldsRequired'
  | 'questionnaireEditor.errorPlainText'
  | 'bookingManage.title'
  | 'bookingManage.unavailableTitle'
  | 'bookingManage.unavailableText'
  | 'bookingManage.loadError'
  | 'bookingManage.actions'
  | 'bookingManage.confirmedAt'
  | 'bookingManage.confirm'
  | 'bookingManage.confirming'
  | 'bookingManage.confirmed'
  | 'bookingManage.confirmError'
  | 'bookingManage.reschedule'
  | 'reschedule.freeTimes'
  | 'reschedule.freeDays'
  | 'reschedule.noSlots'
  | 'reschedule.slotsFailed'
  | 'bookingManage.rescheduleTitle'
  | 'bookingManage.newTime'
  | 'bookingManage.newTimeHint'
  | 'bookingManage.salonTime'
  | 'bookingManage.submitReschedule'
  | 'bookingManage.rescheduling'
  | 'bookingManage.rescheduled'
  | 'bookingManage.rescheduleError'
  | 'bookingManage.cancel'
  | 'bookingManage.cancelQuestion'
  | 'bookingManage.cancelKeep'
  | 'bookingManage.cancelConfirm'
  | 'bookingManage.cancelling'
  | 'bookingManage.cancelled'
  | 'bookingManage.cancelError'
  | 'bookingManage.cutoffNote'
  | 'bookingManage.cutoffNoteStart'
  | 'bookingManage.cutoffReached'
  | 'bookingManage.started'
  | 'bookingManage.salonPaused'
  | 'bookingManage.linkValidUntil'
  | 'bookingManage.error.timeRequired'
  | 'bookingManage.error.sameTime'
  | 'bookingManage.error.timePast'
  | 'bookingManage.status.planned'
  | 'bookingManage.status.completed'
  | 'bookingManage.status.cancelled'
  | 'bookingManage.status.in_progress'
  | 'notifications.title'
  | 'notifications.description'
  | 'notifications.noAccess'
  | 'notifications.businessRequired'
  | 'notifications.providerReady'
  | 'notifications.providerNotReady'
  | 'notifications.providerNotReadyHint'
  | 'notifications.channel'
  | 'notifications.channelHint'
  | 'notifications.channelNotConnected'
  | 'notifications.enabled'
  | 'notifications.enabledHint'
  | 'notifications.enable'
  | 'notifications.disable'
  | 'notifications.typesTitle'
  | 'features.title'
  | 'features.hint'
  | 'features.ownerOnly'
  | 'features.requires'
  | 'features.on'
  | 'features.off'
  | 'features.saveError'
  | 'features.loyalty'
  | 'features.waitlist'
  | 'features.campaigns'
  | 'features.questionnaires'
  | 'features.assistant'
  | 'features.client_fields'
  | 'features.client_segments'
  | 'features.reviews'
  | 'features.visit_series'
  | 'features.resources'
  | 'features.group_classes'
  | 'features.questionnaire_reminder'
  | 'business.tabs.label'
  | 'business.tabs.profile'
  | 'business.tabs.features'
  | 'notifications.typeOn'
  | 'notifications.typeOff'
  | 'notifications.crmVisits'
  | 'notifications.crmVisitsHint'
  | 'notifications.birthday'
  | 'notifications.birthdayHint'
  | 'notifications.followup'
  | 'notifications.followupHint'
  | 'notifications.reminderTime'
  | 'notifications.reminderTimeHint'
  | 'notifications.timezone'
  | 'notifications.saved'
  | 'notifications.saveError'
  | 'notifications.testTitle'
  | 'notifications.testDescription'
  | 'notifications.testRun'
  | 'notifications.testRunning'
  | 'notifications.testCaptured'
  | 'notifications.testStatus'
  | 'notifications.testProvider'
  | 'notifications.testRecipient'
  | 'notifications.testSubject'
  | 'notifications.testPreview'
  | 'notifications.testError'
  | 'notifications.delivery.title'
  | 'notifications.delivery.description'
  | 'notifications.delivery.empty'
  | 'notifications.delivery.recipient'
  | 'notifications.delivery.attempts'
  | 'notifications.delivery.error'
  | 'notifications.delivery.retry'
  | 'notifications.delivery.retrying'
  | 'notifications.delivery.retryQueued'
  | 'notifications.delivery.retryError'
  | 'notifications.delivery.statusFilter'
  | 'notifications.delivery.allStatuses'
  | 'notifications.delivery.page'
  | 'notifications.delivery.previous'
  | 'notifications.delivery.next'
  | 'notifications.delivery.loadError'
  | 'notifications.delivery.kind.created'
  | 'notifications.delivery.kind.changed'
  | 'notifications.delivery.kind.cancelled'
  | 'notifications.delivery.kind.reminder'
  | 'notifications.delivery.status.pending'
  | 'notifications.delivery.status.processing'
  | 'notifications.delivery.status.sent'
  | 'notifications.delivery.status.captured'
  | 'notifications.delivery.status.skipped'
  | 'notifications.delivery.status.failed'
  | 'notifications.delivery.status.cancelled'
  | 'questionnairePage.title'
  | 'questionnairePage.linkUnavailableTitle'
  | 'questionnairePage.linkUnavailableText'
  | 'questionnairePage.version'
  | 'questionnairePage.validUntil'
  | 'questionnairePage.draftHint'
  | 'questionnairePage.healthConsent'
  | 'questionnaireUploads.title'
  | 'questionnaireUploads.hint'
  | 'questionnaireUploads.pick'
  | 'questionnaireUploads.needConsent'
  | 'questionnaireUploads.wrongType'
  | 'questionnaireUploads.tooLarge'
  | 'questionnaireUploads.tooMany'
  | 'questionnaireUploads.uploading'
  | 'questionnaireUploads.failed'
  | 'questionnairePage.error.consentRequired'
  | 'questionnairePage.required'
  | 'questionnairePage.yes'
  | 'questionnairePage.no'
  | 'questionnairePage.maxSelected'
  | 'questionnairePage.textPlaceholder'
  | 'questionnairePage.submit'
  | 'questionnairePage.submitting'
  | 'questionnairePage.submitError'
  | 'questionnairePage.checkAnswers'
  | 'questionnairePage.savedTitle'
  | 'questionnairePage.savedText'
  | 'questionnairePage.alreadySubmittedTitle'
  | 'questionnairePage.alreadySubmittedText'
  | 'questionnairePage.sentAt'
  | 'questionnairePage.error.required'
  | 'questionnairePage.error.tooLong'
  | 'questionnairePage.error.invalidText'
  | 'questionnairePage.error.expectedText'
  | 'questionnairePage.error.invalidOption'
  | 'questionnairePage.error.tooMany'
  | 'questionnairePage.error.duplicate'
  | 'questionnairePage.error.expectedBoolean'
  | 'questionnairePage.error.tooLarge'
  | 'questionnairePage.error.unexpected'
  | 'questionnairePage.error.generic'
  | 'questionnaireAnswers.title'
  | 'questionnaireAnswers.version'
  | 'questionnaireAnswers.submittedAt'
  | 'questionnaireAnswers.noAccess'
  | 'questionnaireAnswers.loadError'
  | 'questionnaireLink.hint'
  | 'questionnaireLink.create'
  | 'questionnaireLink.label'
  | 'questionnaireLink.copy'
  | 'questionnaireLink.copied'
  | 'questionnaireLink.copyError'
  | 'questionnaireLink.validUntil'
  | 'questionnaireLink.notAvailable'
  | 'questionnaireLink.error'
  | 'gift.tab'
  | 'gift.offersTitle'
  | 'gift.offersSubtitle'
  | 'gift.addOffer'
  | 'gift.editOffer'
  | 'gift.name'
  | 'gift.description'
  | 'gift.kind'
  | 'gift.kindMoney'
  | 'gift.kindPackage'
  | 'gift.price'
  | 'gift.faceValue'
  | 'gift.visitsCount'
  | 'gift.validityDays'
  | 'gift.services'
  | 'gift.allServices'
  | 'gift.active'
  | 'gift.inactive'
  | 'gift.save'
  | 'gift.saveError'
  | 'gift.saved'
  | 'gift.noOffers'
  | 'gift.publicLink'
  | 'gift.publicLinkHint'
  | 'gift.needSlug'
  | 'gift.copy'
  | 'gift.copied'
  | 'gift.shopTitle'
  | 'gift.shopSubtitle'
  | 'gift.buy'
  | 'gift.paymentsUnavailable'
  | 'gift.noOffersPublic'
  | 'gift.buyerName'
  | 'gift.buyerEmail'
  | 'gift.recipientName'
  | 'gift.recipientEmail'
  | 'gift.message'
  | 'gift.consent'
  | 'gift.continue'
  | 'gift.purchaseError'
  | 'gift.checkoutTitle'
  | 'gift.checkoutText'
  | 'gift.pay'
  | 'gift.fail'
  | 'gift.alreadySettled'
  | 'gift.returnTitle'
  | 'gift.paidTitle'
  | 'gift.paidText'
  | 'gift.pendingTitle'
  | 'gift.pendingText'
  | 'gift.failedTitle'
  | 'gift.failedText'
  | 'gift.expiredTitle'
  | 'gift.expiredText'
  | 'gift.reconcileTitle'
  | 'gift.reconcileText'
  | 'gift.code'
  | 'gift.codeHint'
  | 'gift.balance'
  | 'gift.visitsLeft'
  | 'gift.validUntil'
  | 'gift.invalidLink'
  | 'gift.loadError'
  | 'gift.checkAgain'
  | 'gift.amountToUse'
  | 'gift.amountHint'
  | 'gift.useGift'
  | 'gift.lookup'
  | 'gift.lookupHint'
  | 'gift.notFound'
  | 'gift.applyError'
  | 'gift.remove'
  | 'gift.loyaltyDisabled'
  | 'gift.savedGiftWarning'
  | 'gift.forService'
  | 'gift.anyService'
  | 'gift.visitsUnit'
  | 'gift.issuedBy'
  | 'gift.recipient'
  | 'gift.status.active'
  | 'gift.status.exhausted'
  | 'gift.status.expired'
  | 'gift.status.cancelled'
  | 'gift.certificatesTitle'
  | 'gift.certificatesSubtitle'
  | 'gift.noCertificates'
  | 'gift.details'
  | 'gift.close'
  | 'gift.reverse'
  | 'gift.reverseConfirm'
  | 'gift.reverseError'
  | 'gift.reverseDone'
  | 'gift.ledger'
  | 'gift.ledger.issued'
  | 'gift.ledger.redeemed'
  | 'gift.ledger.reversed'
  | 'gift.ledger.expired'
  | 'gift.remaining'
  | 'gift.visit'
  | 'gift.buyer'
  | 'gift.statusFilter.all'
  | 'gift.servicesHint'
  | 'gift.payBefore'
  | 'gift.sandboxBadge'
  | 'gift.amountTooHigh'
  | 'gift.scopeMismatch'
  | 'gift.amountDue'
  | 'gift.unusable'
  | 'nav.campaigns'
  | 'campaigns.title'
  | 'campaigns.description'
  | 'campaigns.noAccess'
  | 'campaigns.empty'
  | 'campaigns.emptyTitle'
  | 'campaigns.emptyHint'
  | 'campaigns.selectPrompt'
  | 'campaigns.new'
  | 'campaigns.edit'
  | 'campaigns.editHint'
  | 'campaigns.name'
  | 'campaigns.subject'
  | 'campaigns.body'
  | 'campaigns.bodyHint'
  | 'campaigns.inactiveDays'
  | 'campaigns.audienceWho'
  | 'campaigns.audienceNoVisits'
  | 'campaigns.audienceSegment'
  | 'campaigns.inSegment'
  | 'campaigns.leftOut'
  | 'campaigns.costFree'
  | 'clients.tagBulkAllFound'
  | 'campaigns.inactiveDaysHint'
  | 'campaigns.schedule'
  | 'campaigns.scheduleHint'
  | 'campaigns.create'
  | 'campaigns.creating'
  | 'campaigns.save'
  | 'campaigns.saving'
  | 'campaigns.createError'
  | 'campaigns.saveError'
  | 'campaigns.actionError'
  | 'campaigns.status.draft'
  | 'campaigns.status.confirmed'
  | 'campaigns.status.sending'
  | 'campaigns.status.sent'
  | 'campaigns.status.cancelled'
  | 'campaigns.segmentTitle'
  | 'campaigns.audience'
  | 'campaigns.audienceLive'
  | 'campaigns.audienceFrozen'
  | 'campaigns.audiencePending'
  | 'campaigns.willReceive'
  | 'campaigns.queued'
  | 'campaigns.sampleHint'
  | 'campaigns.noRecipients'
  | 'campaigns.overLimit'
  | 'campaigns.sendReady'
  | 'campaigns.providerNotReady'
  | 'campaigns.notificationsDisabled'
  | 'campaigns.requiresConfirmation'
  | 'campaigns.confirm'
  | 'campaigns.confirmQuestion'
  | 'campaigns.confirmHint'
  | 'campaigns.confirming'
  | 'campaigns.confirmAction'
  | 'campaigns.confirmError'
  | 'campaigns.send'
  | 'campaigns.sendQuestion'
  | 'campaigns.sendHint'
  | 'campaigns.sending'
  | 'campaigns.sendAction'
  | 'campaigns.sendError'
  | 'campaigns.cancel'
  | 'campaigns.cancelQuestion'
  | 'campaigns.cancelling'
  | 'campaigns.cancelAction'
  | 'campaigns.cancelledNotice'
  | 'campaigns.cancelError'
  | 'campaigns.statsTitle'
  | 'campaigns.stat.audience'
  | 'campaigns.stat.queued'
  | 'campaigns.stat.pending'
  | 'campaigns.stat.sent'
  | 'campaigns.stat.captured'
  | 'campaigns.stat.failed'
  | 'campaigns.stat.cancelled'
  | 'campaigns.stat.unsubscribed'
  | 'campaigns.excluded'
  | 'campaigns.noOpens'
  | 'campaigns.fullText'
  | 'campaigns.locked'
  | 'campaigns.previewTitle'
  | 'campaigns.previewError'
  | 'unsubscribe.title'
  | 'unsubscribe.business'
  | 'unsubscribe.address'
  | 'unsubscribe.subscribed'
  | 'unsubscribe.unsubscribed'
  | 'unsubscribe.action'
  | 'unsubscribe.working'
  | 'unsubscribe.done'
  | 'unsubscribe.already'
  | 'unsubscribe.invalid'
  | 'unsubscribe.hint'
  | 'unsubscribe.error'
  | 'unsubscribe.missing'
  | 'unsubscribe.loading'
  | 'unsubscribe.home'
  | 'nav.audit'
  | 'business.salons.title'
  | 'accounts.title'
  | 'accounts.hint'
  | 'accounts.kind.cash'
  | 'accounts.kind.bank'
  | 'accounts.kind.card'
  | 'accounts.kind.other'
  | 'accounts.method.cash'
  | 'accounts.method.card'
  | 'accounts.method.transfer'
  | 'accounts.method.other'
  | 'accounts.statement'
  | 'accounts.correction'
  | 'accounts.entryAmount'
  | 'accounts.reason'
  | 'accounts.record'
  | 'accounts.openingBalance'
  | 'accounts.openingDate'
  | 'accounts.openingDateHint'
  | 'accounts.since'
  | 'accounts.new'
  | 'accounts.transfer'
  | 'accounts.name'
  | 'accounts.kindLabel'
  | 'accounts.methods'
  | 'accounts.open'
  | 'accounts.from'
  | 'accounts.to'
  | 'accounts.amount'
  | 'accounts.note'
  | 'accounts.move'
  | 'accounts.failed'
  | 'accounts.line.visit'
  | 'accounts.line.expense'
  | 'accounts.line.transfer'
  | 'accounts.line.entry'
  | 'plan.title'
  | 'plan.revenue'
  | 'plan.visits'
  | 'plan.otherCurrency'
  | 'plan.revenueTarget'
  | 'plan.visitsTarget'
  | 'plan.save'
  | 'plan.failed'
  | 'sources.title'
  | 'funnel.title'
  | 'funnel.hint'
  | 'funnel.opened'
  | 'funnel.service'
  | 'funnel.time'
  | 'funnel.booked'
  | 'funnel.bySource'
  | 'funnel.byDay'
  | 'funnel.source'
  | 'funnel.day'
  | 'funnel.direct'
  | 'funnel.empty'
  | 'sources.tab'
  | 'sources.source'
  | 'sources.campaign'
  | 'sources.visits'
  | 'sources.completed'
  | 'sources.lost'
  | 'sources.revenue'
  | 'sources.review'
  | 'sources.kind.online'
  | 'sources.kind.staff'
  | 'sources.kind.import'
  | 'sources.kind.unknown'
  | 'accounts.line.sale'
  | 'accounts.line.tip'
  | 'stock.title'
  | 'stock.hint'
  | 'stock.locations'
  | 'stock.main'
  | 'stock.newLocation'
  | 'stock.addLocation'
  | 'stock.removeLocation'
  | 'stock.byLocation'
  | 'stock.product'
  | 'stock.operation'
  | 'stock.op.receipt'
  | 'stock.op.transfer'
  | 'stock.op.count'
  | 'stock.op.sale'
  | 'stock.kind.receipt'
  | 'stock.kind.transfer'
  | 'stock.kind.count'
  | 'stock.kind.sale'
  | 'stock.kind.return'
  | 'stock.from'
  | 'stock.to'
  | 'stock.location'
  | 'stock.quantity'
  | 'stock.counted'
  | 'stock.unitCost'
  | 'stock.salePrice'
  | 'stock.supplier'
  | 'stock.paymentMethod'
  | 'stock.specialist'
  | 'stock.specialistNone'
  | 'stock.save'
  | 'stock.sales'
  | 'stock.void'
  | 'stock.voidReason'
  | 'stock.journal'
  | 'stock.failed'
  | 'accounts.line.import'
  | 'accounts.import'
  | 'accounts.importFile'
  | 'accounts.importHint'
  | 'accounts.importStatus.matched'
  | 'accounts.importStatus.new'
  | 'accounts.importStatus.duplicate'
  | 'accounts.importStatus.other_currency'
  | 'accounts.importApply'
  | 'accounts.importNothing'
  | 'roles.title'
  | 'roles.hint'
  | 'roles.role'
  | 'roles.none'
  | 'roles.decides'
  | 'roles.ready.admin'
  | 'roles.ready.master'
  | 'roles.ready.accountant'
  | 'roles.ready.readonly'
  | 'roles.section.visits'
  | 'roles.section.clients'
  | 'roles.section.contacts'
  | 'roles.section.money'
  | 'roles.section.payroll'
  | 'roles.section.reports'
  | 'roles.section.export'
  | 'roles.section.campaigns'
  | 'roles.section.settings'
  | 'roles.section.stock'
  | 'roles.level.none'
  | 'roles.level.view'
  | 'roles.level.edit'
  | 'roles.nothing'
  | 'roles.new'
  | 'roles.name'
  | 'roles.save'
  | 'roles.edit'
  | 'roles.remove'
  | 'roles.hideContacts'
  | 'roles.hideAmounts'
  | 'roles.contactsHidden'
  | 'roles.amountsHidden'
  | 'roles.saveFailed'
  | 'roles.confirmRemove'
  | 'business.owners.title'
  | 'business.owners.hint'
  | 'business.owners.hintCoOwner'
  | 'business.owners.main'
  | 'business.owners.you'
  | 'business.owners.email'
  | 'business.owners.add'
  | 'business.owners.addFailed'
  | 'business.owners.changeFailed'
  | 'business.owners.remove'
  | 'business.owners.makeMain'
  | 'business.owners.confirmRemove'
  | 'business.owners.confirmSuper'
  | 'business.salons.hint'
  | 'business.salons.current'
  | 'business.salons.switch'
  | 'business.salons.add'
  | 'business.salons.newName'
  | 'business.salons.create'
  | 'business.salons.switchFailed'
  | 'business.salons.openFailed'
  | 'business.sharedClients.title'
  | 'business.sharedClients.hint'
  | 'business.sharedClients.switch'
  | 'business.sharedClients.on'
  | 'business.sharedClients.off'
  | 'business.sharedClients.search'
  | 'business.sharedClients.none'
  | 'business.sharedClients.bring'
  | 'business.sharedClients.added'
  | 'business.sharedClients.failed'
  | 'subscription.invoices.title'
  | 'subscription.invoices.empty'
  | 'subscription.invoices.download'
  | 'subscription.invoices.downloadFailed'
  | 'subscription.invoiceDetails.title'
  | 'subscription.invoiceDetails.hint'
  | 'subscription.invoiceDetails.name'
  | 'subscription.invoiceDetails.address'
  | 'subscription.invoiceDetails.ico'
  | 'subscription.invoiceDetails.dic'
  | 'subscription.invoiceDetails.save'
  | 'subscription.invoiceDetails.saved'
  | 'subscription.invoiceDetails.failed'
  | 'subscription.bankTransfer.ask'
  | 'subscription.bankTransfer.issued'
  | 'subscription.bankTransfer.account'
  | 'subscription.bankTransfer.reference'
  | 'subscription.bankTransfer.amount'
  | 'subscription.bankTransfer.due'
  | 'subscription.bankTransfer.openInvoice'
  | 'subscription.bankTransfer.unavailable'
  | 'subscription.bankTransfer.failed'
  | 'subscription.invoices.unpaid'
  | 'platform.unpaid.title'
  | 'platform.unpaid.hint'
  | 'platform.unpaid.empty'
  | 'platform.unpaid.due'
  | 'platform.unpaid.markPaid'
  | 'platform.unpaid.failed'
  | 'payments.connect.title'
  | 'payments.connect.hint'
  | 'payments.connect.pending'
  | 'payments.connect.ready'
  | 'payments.connect.on'
  | 'payments.connect.start'
  | 'payments.connect.continue'
  | 'payments.connect.failed'
  | 'platform.title'
  | 'platform.adminsOnly'
  | 'platform.period'
  | 'platform.days'
  | 'platform.sort'
  | 'platform.hint'
  | 'platform.totals.salons'
  | 'platform.col.salon'
  | 'platform.col.owner'
  | 'platform.col.staff'
  | 'platform.col.clients'
  | 'platform.col.visits'
  | 'platform.col.messages'
  | 'platform.col.ai'
  | 'platform.col.files'
  | 'platform.col.errors'
  | 'platform.col.created'
  | 'platform.demo'
  | 'platform.visitsTotal'
  | 'platform.filesCount'
  | 'platform.growth.title'
  | 'platform.growth.signups'
  | 'platform.growth.trials'
  | 'platform.growth.conversion'
  | 'platform.growth.of'
  | 'platform.growth.paying'
  | 'platform.growth.churn'
  | 'platform.growth.revenue'
  | 'platform.growth.byDay'
  | 'platform.growth.hint'
  | 'nav.platform'
  | 'audit.title'
  | 'audit.description'
  | 'audit.readOnly'
  | 'audit.noAccess'
  | 'audit.filters'
  | 'audit.action'
  | 'audit.allActions'
  | 'audit.entity'
  | 'audit.allEntities'
  | 'audit.actor'
  | 'audit.allActors'
  | 'audit.dateFrom'
  | 'audit.dateTo'
  | 'audit.dateRangeInvalid'
  | 'audit.apply'
  | 'audit.reset'
  | 'audit.export'
  | 'audit.exporting'
  | 'audit.exportError'
  | 'audit.empty'
  | 'audit.when'
  | 'audit.who'
  | 'audit.what'
  | 'audit.details'
  | 'audit.requestId'
  | 'audit.fieldsChanged'
  | 'audit.createdFields'
  | 'audit.noDetails'
  | 'audit.unknownActor'
  | 'audit.role.admin'
  | 'audit.role.businessOwner'
  | 'audit.role.specialist'
  | 'audit.role.employee'
  | 'audit.role.system'
  | 'audit.role.guest'
  | 'audit.action.visitCreated'
  | 'audit.action.visitUpdated'
  | 'audit.action.visitMoved'
  | 'audit.action.visitCancelled'
  | 'audit.action.visitRescheduled'
  | 'audit.action.paymentPaid'
  | 'audit.action.paymentFailed'
  | 'audit.action.paymentRefunded'
  | 'audit.action.questionnaireSubmitted'
  | 'audit.action.clientUpdated'
  | 'audit.action.visitTipChanged'
  | 'audit.action.clientErased'
  | 'audit.action.ownerAdded'
  | 'audit.action.ownerRemoved'
  | 'audit.action.superOwnerChanged'
  | 'audit.field.tipAmount'
  | 'audit.field.contacts'
  | 'audit.field.anonymised'
  | 'audit.field.filesRemoved'
  | 'audit.field.ownerUserId'
  | 'audit.field.previousOwnerUserId'
  | 'audit.entity.visit'
  | 'audit.entity.payment'
  | 'audit.entity.questionnaire'
  | 'audit.entity.client'
  | 'audit.field.status'
  | 'audit.field.dateStart'
  | 'audit.field.dateEnd'
  | 'audit.field.serviceId'
  | 'audit.field.serviceName'
  | 'audit.field.specialistId'
  | 'audit.field.price'
  | 'audit.field.paymentMethod'
  | 'audit.field.items'
  | 'audit.field.itemsCount'
  | 'audit.field.fullName'
  | 'audit.field.birthDate'
  | 'audit.field.gender'
  | 'audit.field.contactPhone'
  | 'audit.field.contactEmail'
  | 'audit.field.locationLat'
  | 'audit.field.locationLon'
  | 'audit.field.language'
  | 'audit.field.amount'
  | 'audit.field.currency'
  | 'audit.field.provider'
  | 'audit.field.providerEventId'
  | 'audit.field.refundId'
  | 'audit.field.version'
  | 'audit.field.fieldsCount'
  | 'audit.field.answeredCount'
  | 'audit.action.questionnaireViewed'
  | 'audit.action.questionnaireDownloaded'
  | 'audit.field.visitId'
  | 'audit.field.file'
  | 'audit.field.attachmentId'
  | 'audit.value.filePdf'
  | 'audit.value.fileAttachment'
  | 'audit.field.photoUrl'
  | 'audit.field.note'
  | 'audit.action.visitDeleted'
  | 'audit.action.visitRestored'
  | 'audit.action.visitRepriced'
  | 'audit.action.visitPriceCorrected'
  | 'audit.action.visitSettlementEntryRecorded'
  | 'audit.action.legacyVisitCurrencyConfirmed'
  | 'audit.entity.business'
  | 'audit.field.correctionId'
  | 'audit.field.priorPaymentAction'
  | 'audit.field.entryId'
  | 'audit.field.entryKind'
  | 'audit.field.updatedVisits'
  | 'audit.value.charge'
  | 'audit.value.manualReceipt'
  | 'audit.value.manualRefund'
  | 'audit.value.refundDue'
  | 'audit.value.retained'
  | 'nav.import'
  | 'importWizard.title'
  | 'importWizard.description'
  | 'importWizard.noAccess'
  | 'importWizard.uploadTitle'
  | 'importWizard.uploadHint'
  | 'importWizard.selectFile'
  | 'importWizard.replaceFile'
  | 'importWizard.upload'
  | 'importWizard.uploading'
  | 'importWizard.uploadError'
  | 'importWizard.fileTooLarge'
  | 'importWizard.fileEmpty'
  | 'importWizard.fileType'
  | 'importWizard.recent'
  | 'importWizard.recentEmpty'
  | 'importWizard.file'
  | 'importWizard.statusLabel'
  | 'importWizard.rowsLabel'
  | 'importWizard.createdLabel'
  | 'importWizard.open'
  | 'importWizard.batchNotFound'
  | 'importWizard.startOver'
  | 'importWizard.refresh'
  | 'importWizard.steps'
  | 'importWizard.step.upload'
  | 'importWizard.step.mapping'
  | 'importWizard.step.preview'
  | 'importWizard.step.result'
  | 'importWizard.mappingTitle'
  | 'importWizard.mappingHint'
  | 'importWizard.clientFields'
  | 'importWizard.visitFields'
  | 'importWizard.visitHint'
  | 'importWizard.notImported'
  | 'importWizard.target.fullName'
  | 'importWizard.target.phone'
  | 'importWizard.target.email'
  | 'importWizard.target.phone2'
  | 'importWizard.target.phone3'
  | 'importWizard.target.phone4'
  | 'importWizard.target.phone5'
  | 'importWizard.target.birthDate'
  | 'importWizard.target.gender'
  | 'importWizard.target.language'
  | 'importWizard.target.visitDate'
  | 'importWizard.target.visitService'
  | 'importWizard.target.visitSpecialist'
  | 'importWizard.target.visitPrice'
  | 'importWizard.target.visitStatus'
  | 'importWizard.target.visitPaymentMethod'
  | 'importWizard.target.visitDuration'
  | 'importWizard.target.clientNote'
  | 'importWizard.target.lastName'
  | 'importWizard.target.clientTags'
  | 'importWizard.error.invalidTag'
  | 'importWizard.error.tooManyTags'
  | 'importWizard.target.visitNote'
  | 'importWizard.duplicatePolicy'
  | 'importWizard.policy.skip'
  | 'importWizard.policy.update'
  | 'importWizard.policy.create'
  | 'importWizard.mappingRequired'
  | 'importWizard.duplicateColumns'
  | 'importWizard.buildPreview'
  | 'importWizard.previewing'
  | 'importWizard.saveError'
  | 'importWizard.previewTitle'
  | 'importWizard.previewHint'
  | 'importWizard.valid'
  | 'importWizard.errors'
  | 'importWizard.create'
  | 'importWizard.update'
  | 'importWizard.skip'
  | 'importWizard.rebuildPreview'
  | 'importWizard.filterAll'
  | 'importWizard.filterErrors'
  | 'importWizard.row'
  | 'importWizard.actionLabel'
  | 'importWizard.details'
  | 'importWizard.error'
  | 'importWizard.noRows'
  | 'importWizard.rowStatus.pending'
  | 'importWizard.rowStatus.valid'
  | 'importWizard.rowStatus.error'
  | 'importWizard.rowStatus.imported'
  | 'importWizard.rowStatus.skipped'
  | 'importWizard.rowStatus.failed'
  | 'importWizard.action.create'
  | 'importWizard.action.update'
  | 'importWizard.action.skip'
  | 'importWizard.confirmHint'
  | 'importWizard.confirm'
  | 'importWizard.confirming'
  | 'importWizard.confirmError'
  | 'importWizard.outdated'
  | 'importWizard.importingTitle'
  | 'importWizard.importingHint'
  | 'importWizard.lastCheckpoint'
  | 'importWizard.importedSoFar'
  | 'importWizard.continueImport'
  | 'importWizard.resultTitle'
  | 'importWizard.completedWithErrors'
  | 'importWizard.resultSummary'
  | 'importWizard.finishedAt'
  | 'importWizard.downloadReport'
  | 'importWizard.downloading'
  | 'importWizard.reportError'
  | 'importWizard.createsService'
  | 'importWizard.visitExists'
  | 'importWizard.skipLosesVisits'
  | 'importWizard.timezoneHint'
  | 'importWizard.currencyHint'
  | 'importWizard.status.uploaded'
  | 'importWizard.status.mapped'
  | 'importWizard.status.previewed'
  | 'importWizard.status.importing'
  | 'importWizard.status.completed'
  | 'importWizard.status.completedWithErrors'
  | 'importWizard.status.failed'
  | 'importWizard.error.requiredField'
  | 'importWizard.error.tooLong'
  | 'importWizard.error.invalidPhone'
  | 'importWizard.error.invalidEmail'
  | 'importWizard.error.invalidDate'
  | 'importWizard.error.invalidChoice'
  | 'importWizard.error.invalidPrice'
  | 'importWizard.error.invalidDuration'
  | 'importWizard.error.tooManyServices'
  | 'importWizard.minutes'
  | 'importWizard.error.ambiguousMatch'
  | 'importWizard.error.contactConflict'
  | 'importWizard.error.unknownSpecialist'
  | 'importWizard.error.ambiguousSpecialist'
  | 'importWizard.error.unknownService'
  | 'importWizard.error.ambiguousService'
  | 'importWizard.error.clientMissing'
  | 'importWizard.error.extraColumns'
  | 'importWizard.error.cellTooLong'
  | 'importWizard.error.formulaNotAllowed'
  | 'importWizard.error.malformedRow'
  | 'importWizard.error.rowFailed'
  | 'visitor.cabinet'
  | 'visitor.nav.visits'
  | 'visitor.nav.profile'
  | 'visitor.nav.wallet'
  | 'visitor.wallet.title'
  | 'visitor.wallet.empty'
  | 'visitor.wallet.points'
  | 'visitor.wallet.cashback'
  | 'visitor.wallet.level'
  | 'visitor.wallet.moneyLeft'
  | 'visitor.wallet.visitsLeft'
  | 'visitor.wallet.validUntil'
  | 'visitor.wallet.code'
  | 'visitor.wallet.boughtFor'
  | 'visitor.wallet.active'
  | 'visitor.wallet.exhausted'
  | 'visitor.wallet.expired'
  | 'visitor.wallet.cancelled'
  | 'visitor.backToLogin'
  | 'visitor.login.title'
  | 'visitor.login.subtitle'
  | 'visitor.login.reauthTitle'
  | 'visitor.login.reauthText'
  | 'visitor.login.submit'
  | 'visitor.login.failed'
  | 'visitor.login.createAccount'
  | 'visitor.login.forgot'
  | 'visitor.login.notCrm'
  | 'visitor.login.crmLink'
  | 'visitor.request.failed'
  | 'visitor.request.sentTitle'
  | 'visitor.request.sentText'
  | 'visitor.request.sentHint'
  | 'visitor.request.again'
  | 'visitor.signup.title'
  | 'visitor.signup.subtitle'
  | 'visitor.signup.submit'
  | 'visitor.forgot.title'
  | 'visitor.forgot.subtitle'
  | 'visitor.forgot.submit'
  | 'visitor.link.invalidTitle'
  | 'visitor.link.invalidText'
  | 'visitor.link.requestNew'
  | 'visitor.password.new'
  | 'visitor.password.repeat'
  | 'visitor.register.title'
  | 'visitor.register.subtitle'
  | 'visitor.register.submit'
  | 'visitor.register.conflict'
  | 'visitor.register.conflictTitle'
  | 'visitor.reset.title'
  | 'visitor.reset.subtitle'
  | 'visitor.reset.submit'
  | 'visitor.reset.doneTitle'
  | 'visitor.reset.doneText'
  | 'visitor.google.title'
  | 'visitor.google.link'
  | 'visitor.google.failed'
  | 'visitor.google.linkHint'
  | 'visitor.price.onRequest'
  | 'visitor.visit.noService'
  | 'visitor.time.salonZone'
  | 'visitor.feed.title'
  | 'visitor.feed.subtitle'
  | 'visitor.feed.upcoming'
  | 'visitor.feed.past'
  | 'visitor.feed.cancelled'
  | 'visitor.feed.all'
  | 'visitor.feed.salon'
  | 'visitor.feed.allSalons'
  | 'visitor.feed.more'
  | 'visitor.feed.cardFailed'
  | 'visitor.feed.emptyCategory'
  | 'visitor.feed.emptyTitle'
  | 'visitor.feed.emptyText'
  | 'visitor.feed.howBooking'
  | 'visitor.feed.howBookingText'
  | 'visitor.feed.howInvite'
  | 'visitor.feed.howInviteText'
  | 'visitor.visit.title'
  | 'visitor.visit.back'
  | 'visitor.questionnaire.title'
  | 'visitor.questionnaire.hint'
  | 'visitor.questionnaire.fill'
  | 'visitor.questionnaire.sent'
  | 'visitor.questionnaire.failed'
  | 'visitor.visit.gone'
  | 'visitor.visit.address'
  | 'visitor.visit.phone'
  | 'visitor.visit.services'
  | 'visitor.visit.price'
  | 'visitor.visit.confirmedAt'
  | 'visitor.time.yourZone'
  | 'visitor.action.title'
  | 'visitor.action.confirm'
  | 'visitor.action.cancel'
  | 'visitor.action.reschedule'
  | 'visitor.action.confirmDone'
  | 'visitor.action.cancelDone'
  | 'visitor.action.rescheduleDone'
  | 'visitor.action.failed'
  | 'visitor.action.slotTaken'
  | 'visitor.action.loadFailed'
  | 'visitor.action.cancelTitle'
  | 'visitor.action.cancelText'
  | 'visitor.action.keep'
  | 'visitor.action.rescheduleTitle'
  | 'visitor.action.rescheduleText'
  | 'visitor.action.day'
  | 'visitor.action.time'
  | 'visitor.action.priceKept'
  | 'visitor.action.rescheduleSubmit'
  | 'visitor.reason.unavailableSalon'
  | 'visitor.reason.tooLate'
  | 'visitor.reason.completed'
  | 'visitor.reason.inProgress'
  | 'visitor.reason.cancelled'
  | 'visitor.reason.unavailable'
  | 'visitor.save.title'
  | 'visitor.save.text'
  | 'visitor.save.textSignedIn'
  | 'visitor.save.action'
  | 'visitor.claim.bookingTitle'
  | 'visitor.claim.bookingText'
  | 'visitor.claim.inviteTitle'
  | 'visitor.claim.inviteText'
  | 'visitor.claim.signInFirst'
  | 'visitor.claim.waits'
  | 'visitor.claim.saving'
  | 'visitor.claim.savedBooking'
  | 'visitor.claim.savedInvite'
  | 'visitor.claim.invalid'
  | 'visitor.claim.failed'
  | 'visitor.claim.noLinkTitle'
  | 'visitor.claim.noLinkText'
  | 'visitor.claim.toFeed'
  | 'visitor.profile.title'
  | 'visitor.profile.account'
  | 'visitor.profile.emailVerified'
  | 'visitor.profile.since'
  | 'visitor.profile.password'
  | 'visitor.profile.passwordSet'
  | 'visitor.profile.passwordNone'
  | 'visitor.profile.googleOn'
  | 'visitor.profile.googleOff'
  | 'visitor.email.title'
  | 'visitor.email.text'
  | 'visitor.email.new'
  | 'visitor.email.submit'
  | 'visitor.email.same'
  | 'visitor.email.sent'
  | 'visitor.email.confirmTitle'
  | 'visitor.email.confirmText'
  | 'visitor.email.confirm'
  | 'visitor.email.doneTitle'
  | 'visitor.email.doneText'
  | 'visitor.email.invalid'
  | 'visitor.methods.title'
  | 'visitor.methods.passwordText'
  | 'visitor.methods.noPasswordText'
  | 'visitor.methods.changePassword'
  | 'visitor.methods.setPassword'
  | 'visitor.methods.googleText'
  | 'visitor.methods.googleAgain'
  | 'visitor.methods.googleLinked'
  | 'visitor.delete.title'
  | 'visitor.delete.text'
  | 'visitor.delete.button'
  | 'visitor.delete.confirmTitle'
  | 'visitor.delete.confirmText'
  | 'visitor.delete.confirm'
  | 'visitor.delete.done'
  | 'visitor.sessions.title'
  | 'visitor.sessions.signOut'
  | 'visitor.sessions.everywhere'
  | 'visitor.sessions.everywhereTitle'
  | 'visitor.sessions.everywhereText'
  | 'landing.nav.clientCabinet'
  | 'visits.noShow'
  | 'visits.unpaid'
  | 'visits.unconfirmed'
  | 'visits.confirmedByClient'
  | 'visits.lateCancel'
  | 'calendar.attendanceTitle'
  | 'calendar.markNoShow'
  | 'calendar.undoNoShow'
  | 'calendar.markLateCancel'
  | 'calendar.clearLateCancel'
  | 'calendar.noShowHint'
  | 'calendar.attendanceError'
  | 'clientWorkspace.noShows'
  | 'clientWorkspace.lateCancels'
  | 'clientWorkspace.onlineBlocked'
  | 'clientWorkspace.onlineAllowed'
  | 'clientWorkspace.blockOnline'
  | 'clientWorkspace.unblockOnline'
  | 'clientWorkspace.ruleReached'
  | 'clientWorkspace.attendance'
  | 'clientWorkspace.blockError'
  | 'clientWorkspace.depositRequired'
  | 'clientWorkspace.forgiveDeposit'
  | 'clientWorkspace.requireDeposit'
  | 'clients.attendanceFilter'
  | 'clients.attendanceAll'
  | 'clients.attendanceNoShow'
  | 'clients.attendanceLateCancel'
  | 'clients.attendanceBlocked'
  | 'clients.noShowBadge'
  | 'noShowRule.title'
  | 'noShowRule.hint'
  | 'noShowRule.window'
  | 'noShowRule.windowHint'
  | 'noShowRule.enabled'
  | 'noShowRule.off'
  | 'noShowRule.on'
  | 'noShowRule.threshold'
  | 'noShowRule.period'
  | 'noShowRule.tag'
  | 'noShowRule.block'
  | 'noShowRule.blockNo'
  | 'noShowRule.blockYes'
  | 'noShowRule.deposit'
  | 'noShowRule.depositNo'
  | 'noShowRule.depositYes'
  | 'noShowRule.depositPercent'
  | 'noShowRule.depositHint'
  | 'noShowRule.summary'
  | 'noShowRule.save'
  | 'noShowRule.saved'
  | 'noShowRule.rangeError'
  | 'visitForm.noShowWarning'
  | 'visitForm.onlineBlockedWarning'
  | 'analytics.attendanceTitle'
  | 'analytics.noShowCount'
  | 'analytics.lateCancelCount'
  | 'analytics.noShowRate'
  | 'analytics.noShowRateHint'
  | 'analytics.attendanceBySpecialist'
  | 'analytics.attendanceEmpty'
  | 'analytics.specialist'
  | 'audit.action.visitNoShow'
  | 'audit.action.visitNoShowReverted'
  | 'audit.action.clientNoShowRule'
  | 'audit.action.clientBookingBlocked'
  | 'audit.action.clientBookingUnblocked'
  | 'audit.action.clientDepositRequired'
  | 'audit.action.clientDepositUnrequired'
  | 'bookingManage.status.no_show'
  | 'audit.field.lateCancel'
  | 'audit.field.noShowCount'
  | 'audit.field.tagAdded'
  | 'audit.field.onlineBookingBlocked'
  | 'contacts.phones'
  | 'contacts.emails'
  | 'contacts.addPhone'
  | 'contacts.addEmail'
  | 'contacts.phoneN'
  | 'contacts.emailN'
  | 'contacts.label'
  | 'contacts.primary'
  | 'contacts.notify'
  | 'contacts.remove'
  | 'contacts.maxPhones'
  | 'contacts.maxEmails'
  | 'contacts.duplicate'
  | 'clientForm.createShared'
  | 'validation.code.too_many_phones'
  | 'validation.code.too_many_emails'
  | 'validation.code.duplicate_contact'
  | 'validation.code.multiple_primary'
  | 'validation.code.contacts_mismatch'
  | 'channels.title'
  | 'channels.hint'
  | 'channels.choose'
  | 'channels.choosePlaceholder'
  | 'channels.sender'
  | 'channels.senderHint.email'
  | 'channels.senderHint.sms'
  | 'channels.senderHint.whatsapp'
  | 'channels.senderHint.telegram'
  | 'channels.channel.email'
  | 'channels.channel.sms'
  | 'channels.channel.whatsapp'
  | 'channels.channel.telegram'
  | 'channels.provider.smtp'
  | 'channels.provider.twilio'
  | 'channels.provider.telegram_bot'
  | 'channels.field.host'
  | 'channels.field.port'
  | 'channels.field.username'
  | 'channels.field.password'
  | 'channels.field.account_sid'
  | 'channels.field.auth_token'
  | 'channels.field.bot_token'
  | 'channels.keysHidden'
  | 'channels.save'
  | 'channels.saveFailed'
  | 'channels.remove'
  | 'channels.removeFailed'
  | 'channels.status.verified'
  | 'channels.status.unverified'
  | 'channels.status.failed'
  | 'channels.test.button'
  | 'channels.test.sent'
  | 'channels.test.captured'
  | 'channels.test.notSent'
  | 'channels.test.failed'
  | 'templates.title'
  | 'templates.hint'
  | 'templates.customized'
  | 'templates.message'
  | 'templates.language'
  | 'templates.subject'
  | 'templates.body'
  | 'templates.footer'
  | 'templates.save'
  | 'templates.saved'
  | 'templates.saveFailed'
  | 'templates.preview'
  | 'templates.previewFailed'
  | 'templates.reset'
  | 'templates.resetFailed'
  | 'templates.kind.booking_created'
  | 'templates.kind.booking_reminder'
  | 'templates.kind.booking_changed'
  | 'templates.kind.booking_cancelled'
  | 'bookingManage.telegram.title'
  | 'bookingManage.telegram.text'
  | 'bookingManage.telegram.action'
  | 'bookingManage.telegram.failed'
  | 'nav.inbox'
  | 'inbox.title'
  | 'inbox.subtitle'
  | 'inbox.empty'
  | 'inbox.lead'
  | 'inbox.pick'
  | 'inbox.answer'
  | 'inbox.send'
  | 'inbox.notSent'
  | 'inbox.notSentShort'
  | 'inbox.sendFailed'
  | 'inbox.findClient'
  | 'inbox.attachFailed'
  | 'inbox.aiTitle'
  | 'inbox.aiModeSuggest'
  | 'inbox.aiModeSuggestHint'
  | 'inbox.aiModeAuto'
  | 'inbox.aiModeAutoHint'
  | 'inbox.aiModeFailed'
  | 'inbox.aiSuggestion'
  | 'inbox.aiSend'
  | 'inbox.aiEdit'
  | 'inbox.aiEditCancel'
  | 'inbox.aiTakeOver'
  | 'inbox.aiGiveBack'
  | 'inbox.aiPaused'
  | 'inbox.aiPauseFailed'
  | 'channels.provider.bulkgate'
  | 'channels.field.application_id'
  | 'channels.field.application_token'
  | 'channels.webhookUrl'
  | 'channels.whatsapp.title'
  | 'channels.whatsapp.hint'
  | 'channels.whatsapp.variables'
  | 'channels.whatsapp.invalid'
  | 'channels.whatsapp.save'
  | 'channels.whatsapp.saved'
  | 'channels.whatsapp.error'
  | 'channels.whatsapp.kind.booking_created'
  | 'channels.whatsapp.kind.booking_reminder'
  | 'channels.whatsapp.kind.booking_changed'
  | 'channels.whatsapp.kind.booking_cancelled'
  | 'channels.reportUrl'
  | 'channels.channel.tg_business'
  | 'channels.business.howTo'
  | 'channels.business.pending'
  | 'channels.business.active'
  | 'channels.business.cannotReply'
  | 'channels.business.accept'
  | 'channels.business.reject'
  | 'channels.business.disconnect'
  | 'channels.business.failed'
  | 'inbox.tgBusinessWindowClosed'
  | 'channels.channel.instagram'
  | 'channels.provider.meta_instagram'
  | 'channels.senderHint.instagram'
  | 'channels.field.access_token'
  | 'channels.field.app_secret'
  | 'channels.instagramWebhookUrl'
  | 'channels.verifyToken'
  | 'inbox.instagramWindowClosed'
  | 'channels.provider.gmail'
  | 'channels.field.gmailAppPassword'
  | 'channels.gmailHint'

const translations: Record<TranslationKey, Record<Locale, string>> = {
  'search.open': { en: 'Search', ru: 'Поиск', cs: 'Hledat', pl: 'Szukaj', de: 'Suchen' },
  'search.placeholder': { en: 'Clients and visits: name, phone, email…', ru: 'Клиенты и визиты: имя, телефон, email…', cs: 'Klienti a návštěvy: jméno, telefon, e-mail…', pl: 'Klienci i wizyty: imię, telefon, e-mail…', de: 'Kunden und Termine: Name, Telefon, E-Mail…' },
  'search.placeholderClients': { en: 'Clients: name, phone, email…', ru: 'Клиенты: имя, телефон, email…', cs: 'Klienti: jméno, telefon, e-mail…', pl: 'Klienci: imię, telefon, e-mail…', de: 'Kunden: Name, Telefon, E-Mail…' },
  'search.placeholderVisits': { en: 'Visits: client or service…', ru: 'Визиты: клиент или услуга…', cs: 'Návštěvy: klient nebo služba…', pl: 'Wizyty: klient lub usługa…', de: 'Termine: Kunde oder Leistung…' },
  'search.minLength': { en: 'Type at least two letters.', ru: 'Введите хотя бы две буквы.', cs: 'Zadejte aspoň dvě písmena.', pl: 'Wpisz co najmniej dwie litery.', de: 'Geben Sie mindestens zwei Buchstaben ein.' },
  'search.empty': { en: 'Nothing found.', ru: 'Ничего не найдено.', cs: 'Nic nenalezeno.', pl: 'Nic nie znaleziono.', de: 'Nichts gefunden.' },
  'search.failed': { en: 'The search failed. Try again.', ru: 'Поиск не удался. Попробуйте ещё раз.', cs: 'Hledání selhalo. Zkuste to znovu.', pl: 'Wyszukiwanie nie powiodło się. Spróbuj ponownie.', de: 'Die Suche ist fehlgeschlagen. Bitte erneut versuchen.' },
  'search.clients': { en: 'Clients', ru: 'Клиенты', cs: 'Klienti', pl: 'Klienci', de: 'Kunden' },
  'search.visits': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy', pl: 'Wizyty', de: 'Termine' },
  'search.actions': { en: 'Quick actions', ru: 'Быстрые действия', cs: 'Rychlé akce', pl: 'Szybkie akcje', de: 'Schnellaktionen' },
  'search.newClient': { en: 'New client', ru: 'Новый клиент', cs: 'Nový klient', pl: 'Nowy klient', de: 'Neuer Kunde' },
  'legal.acceptCrm': { en: 'I agree to the terms of use and the data processing agreement', ru: 'Я принимаю условия использования и договор обработки данных', cs: 'Souhlasím s obchodními podmínkami a zpracovatelskou smlouvou', pl: 'Akceptuję regulamin i umowę powierzenia przetwarzania danych', de: 'Ich stimme den Nutzungsbedingungen und dem Auftragsverarbeitungsvertrag zu' },
  'legal.acceptVisitor': { en: 'I agree to the terms of the visitor account', ru: 'Я принимаю условия кабинета посетителя', cs: 'Souhlasím s podmínkami účtu návštěvníka', pl: 'Akceptuję warunki konta odwiedzającego', de: 'Ich stimme den Bedingungen des Besucherkontos zu' },
  'legal.terms': { en: 'Terms of use', ru: 'Условия использования', cs: 'Obchodní podmínky', pl: 'Regulamin', de: 'Nutzungsbedingungen' },
  'legal.dpa': { en: 'Data processing agreement', ru: 'Договор обработки данных', cs: 'Zpracovatelská smlouva', pl: 'Umowa powierzenia przetwarzania danych', de: 'Auftragsverarbeitungsvertrag' },
  'legal.readVisitor': { en: 'Read the terms', ru: 'Прочитать условия', cs: 'Přečíst podmínky', pl: 'Przeczytaj warunki', de: 'Bedingungen lesen' },
  'legal.required': { en: 'Accept the terms to continue.', ru: 'Чтобы продолжить, примите условия.', cs: 'Pro pokračování přijměte podmínky.', pl: 'Aby kontynuować, zaakceptuj warunki.', de: 'Stimmen Sie den Bedingungen zu, um fortzufahren.' },
  'legal.googleRequired': { en: 'To create an account, accept the terms first.', ru: 'Чтобы создать аккаунт, сначала примите условия.', cs: 'Pro vytvoření účtu nejdřív přijměte podmínky.', pl: 'Aby utworzyć konto, najpierw zaakceptuj warunki.', de: 'Um ein Konto zu erstellen, stimmen Sie zuerst den Bedingungen zu.' },
  'legal.continue': { en: 'Continue', ru: 'Продолжить', cs: 'Pokračovat', pl: 'Kontynuuj', de: 'Weiter' },
  'help.title': { en: "Help", ru: "Справка", cs: "Nápověda", pl: "Pomoc", de: "Hilfe" },
  'help.search': { en: "Search help", ru: "Поиск по справке", cs: "Hledat v nápovědě", pl: "Szukaj w pomocy", de: "Hilfe durchsuchen" },
  'help.onThisPage': { en: "On this page", ru: "На этой странице", cs: "Na této stránce", pl: "Na tej stronie", de: "Auf dieser Seite" },
  'help.nothingFound': { en: "Nothing found. Try another word.", ru: "Ничего не нашлось. Попробуйте другое слово.", cs: "Nic jsme nenašli. Zkuste jiné slovo.", pl: "Nic nie znaleziono. Spróbuj innego słowa.", de: "Nichts gefunden. Versuchen Sie ein anderes Wort." },
  'help.writeTitle': { en: "Write to us", ru: "Написать нам", cs: "Napište nám", pl: "Napisz do nas", de: "Schreiben Sie uns" },
  'help.writeHint': { en: "Describe the problem or idea briefly. Please don't include your clients' health details.", ru: "Коротко опишите проблему или идею. Пожалуйста, не пишите данные о здоровье клиентов.", cs: "Stručně popište problém nebo nápad. Prosíme, neuvádějte údaje o zdraví klientů.", pl: "Krótko opisz problem lub pomysł. Prosimy nie podawać danych o zdrowiu klientów.", de: "Beschreiben Sie das Problem oder die Idee kurz. Bitte geben Sie keine Gesundheitsdaten Ihrer Kunden an." },
  'help.writeMessage': { en: "Message", ru: "Сообщение", cs: "Zpráva", pl: "Wiadomość", de: "Nachricht" },
  'help.writeContact': { en: "How to reach you (optional)", ru: "Как с вами связаться (необязательно)", cs: "Jak vás zastihnout (nepovinné)", pl: "Jak się z Tobą skontaktować (opcjonalnie)", de: "Wie wir Sie erreichen (optional)" },
  'help.writeSend': { en: "Send", ru: "Отправить", cs: "Odeslat", pl: "Wyślij", de: "Senden" },
  'help.writeSent': { en: "Message sent. We will reply as soon as we can.", ru: "Сообщение отправлено. Ответим, как только сможем.", cs: "Zpráva odeslána. Odpovíme, jakmile to bude možné.", pl: "Wiadomość wysłana. Odpowiemy najszybciej, jak to możliwe.", de: "Nachricht gesendet. Wir antworten so bald wie möglich." },
  'help.writeFailed': { en: "The message was not sent. Try again later.", ru: "Сообщение не отправлено. Попробуйте позже.", cs: "Zprávu se nepodařilo odeslat. Zkuste to později.", pl: "Nie udało się wysłać wiadomości. Spróbuj później.", de: "Die Nachricht wurde nicht gesendet. Versuchen Sie es später erneut." },
  'help.dashboard': { en: "The day at a glance: today's visits and the work ahead. Open a visit for its details, or add one with New Visit at the top of any screen.", ru: "День одним взглядом: визиты на сегодня и предстоящие дела. Откройте визит, чтобы увидеть подробности, или добавьте новый кнопкой «Новый визит» вверху любого экрана.", cs: "Den na první pohled: dnešní návštěvy a práce, která čeká. Otevřete návštěvu pro podrobnosti nebo přidejte novou tlačítkem Nová návštěva nahoře na každé obrazovce.", pl: "Dzień w skrócie: dzisiejsze wizyty i to, co przed Tobą. Otwórz wizytę, aby zobaczyć szczegóły, albo dodaj nową przyciskiem Nowa wizyta u góry każdego ekranu.", de: "Der Tag auf einen Blick: die heutigen Termine und was ansteht. Öffnen Sie einen Termin für Details oder legen Sie oben auf jeder Seite mit Neuer Termin einen an." },
  'help.calendar': { en: "Day and week views of every master's visits. Drag a visit to another time and confirm to move it; on a phone, press and hold it first. A time that is already taken is refused and the visit stays where it was. Click a visit for its details.", ru: "Визиты всех мастеров по дням и неделям. Перетащите визит на другое время и подтвердите — он перенесётся; на телефоне сначала нажмите и подержите его. Занятое время не принимается, визит остаётся на месте. Нажмите на визит, чтобы увидеть подробности.", cs: "Návštěvy všech specialistů po dnech a týdnech. Přetáhněte návštěvu na jiný čas a potvrďte přesun; na telefonu ji nejdřív podržte. Obsazený čas se nepřijme a návštěva zůstane na místě. Kliknutím na návštěvu zobrazíte podrobnosti.", pl: "Wizyty wszystkich specjalistów w widoku dnia i tygodnia. Przeciągnij wizytę na inną godzinę i potwierdź, aby ją przenieść; na telefonie najpierw ją przytrzymaj. Zajęty termin jest odrzucany, a wizyta zostaje na miejscu. Kliknij wizytę, aby zobaczyć szczegóły.", de: "Tages- und Wochenansicht der Termine aller Mitarbeiter. Ziehen Sie einen Termin auf eine andere Zeit und bestätigen Sie, um ihn zu verschieben; am Telefon halten Sie ihn zuerst gedrückt. Eine belegte Zeit wird abgelehnt, der Termin bleibt, wo er war. Ein Klick auf den Termin zeigt die Details." },
  'help.clients': { en: "Your client base: search by name or phone, tags and the salon's own fields, and each client's visits and loyalty balance. Add a client with Add Client.", ru: "Ваша клиентская база: поиск по имени или телефону, метки и собственные поля салона, визиты и баланс лояльности каждого клиента. Новый клиент добавляется кнопкой «Добавить клиента».", cs: "Vaše klientská databáze: hledání podle jména nebo telefonu, štítky a vlastní pole salonu, návštěvy a věrnostní zůstatek každého klienta. Klienta přidáte tlačítkem Přidat klienta.", pl: "Twoja baza klientów: wyszukiwanie po imieniu lub telefonie, tagi i własne pola salonu, wizyty i saldo lojalnościowe każdego klienta. Klienta dodasz przyciskiem Dodaj klienta.", de: "Ihr Kundenstamm: Suche nach Name oder Telefon, Schlagwörter und eigene Felder des Salons, Termine und Treuestand jedes Kunden. Einen Kunden legen Sie mit Kunde hinzufügen an." },
  'help.visits': { en: "All visits as a list: filter by date, status and master, search by client or service, and export. Open a row to edit the visit, record the payment or mark a no-show.", ru: "Все визиты списком: фильтр по дате, статусу и мастеру, поиск по клиенту или услуге, выгрузка. Откройте строку, чтобы изменить визит, записать оплату или отметить неявку.", cs: "Všechny návštěvy v seznamu: filtr podle data, stavu a specialisty, hledání podle klienta nebo služby, export. Otevřením řádku návštěvu upravíte, zapíšete platbu nebo označíte nedostavení.", pl: "Wszystkie wizyty na liście: filtr po dacie, statusie i specjaliście, wyszukiwanie po kliencie lub usłudze, eksport. Otwórz wiersz, aby edytować wizytę, zapisać płatność lub oznaczyć nieobecność.", de: "Alle Termine als Liste: Filter nach Datum, Status und Mitarbeiter, Suche nach Kunde oder Leistung, Export. Öffnen Sie eine Zeile, um den Termin zu bearbeiten, die Zahlung zu erfassen oder ein Nichterscheinen zu vermerken." },
  'help.inbox': { en: "Messages that clients write to the salon's channels, such as the Telegram bot. Reply right here: the answer goes back through the same channel.", ru: "Сообщения, которые клиенты пишут в каналы салона, например в Telegram-бота. Отвечайте прямо здесь: ответ уйдёт через тот же канал.", cs: "Zprávy, které klienti píší do kanálů salonu, například do Telegram bota. Odpovězte přímo tady: odpověď odejde stejným kanálem.", pl: "Wiadomości, które klienci piszą na kanały salonu, na przykład do bota Telegram. Odpowiadaj tutaj: odpowiedź wróci tym samym kanałem.", de: "Nachrichten, die Kunden an die Kanäle des Salons schreiben, etwa an den Telegram-Bot. Antworten Sie direkt hier: Die Antwort geht über denselben Kanal zurück." },
  'help.waitlist': { en: "Wishes of guests who want a time that is taken. They are not bookings: when a matching time frees up, the guest gets a time-limited offer by email.", ru: "Пожелания гостей, которым нужно занятое время. Это не записи: когда подходящее время освобождается, гость получает на почту предложение с ограниченным сроком.", cs: "Přání hostů, kteří chtějí obsazený čas. Nejsou to rezervace: když se vhodný čas uvolní, host dostane e-mailem nabídku s omezenou platností.", pl: "Życzenia gości, którzy chcą zajętego terminu. To nie są rezerwacje: gdy pasujący termin się zwolni, gość dostaje e-mailem ofertę ważną przez ograniczony czas.", de: "Wünsche von Gästen, die eine belegte Zeit möchten. Das sind keine Buchungen: Wird eine passende Zeit frei, erhält der Gast per E-Mail ein befristetes Angebot." },
  'help.services': { en: "The service catalogue: duration, price and the masters who do each service. Only active services can be booked online.", ru: "Каталог услуг: длительность, цена и мастера, которые делают каждую услугу. Онлайн записаться можно только на активные услуги.", cs: "Katalog služeb: délka, cena a specialisté, kteří službu dělají. Online se lze objednat jen na aktivní služby.", pl: "Katalog usług: czas trwania, cena i specjaliści, którzy wykonują każdą usługę. Online można zarezerwować tylko aktywne usługi.", de: "Der Leistungskatalog: Dauer, Preis und die Mitarbeiter, die jede Leistung anbieten. Online buchbar sind nur aktive Leistungen." },
  'help.schedules': { en: "Working hours of each master, days off and blocked time. The calendar and online booking offer only working time that is not blocked.", ru: "Рабочие часы каждого мастера, выходные и заблокированное время. Календарь и онлайн-запись предлагают только рабочее время, которое не заблокировано.", cs: "Pracovní doba každého specialisty, volné dny a blokovaný čas. Kalendář a online rezervace nabízejí jen pracovní čas, který není blokovaný.", pl: "Godziny pracy każdego specjalisty, dni wolne i zablokowany czas. Kalendarz i rezerwacja online proponują tylko niezablokowany czas pracy.", de: "Arbeitszeiten jedes Mitarbeiters, freie Tage und gesperrte Zeiten. Kalender und Online-Buchung bieten nur Arbeitszeit an, die nicht gesperrt ist." },
  'help.employees': { en: "Your team: roles and what each role may see and do, working hours and pay rules. Open an employee's salary to see calculations, adjustments and payouts.", ru: "Ваша команда: роли и то, что каждая роль может видеть и делать, рабочие часы и правила оплаты. В зарплате сотрудника — расчёты, начисления, удержания и выплаты.", cs: "Váš tým: role a co která role smí vidět a dělat, pracovní doba a pravidla odměňování. Ve mzdě zaměstnance najdete výpočty, příplatky, srážky a výplaty.", pl: "Twój zespół: role i to, co każda rola może widzieć i robić, godziny pracy i zasady wynagrodzenia. W wynagrodzeniu pracownika są obliczenia, dodatki, potrącenia i wypłaty.", de: "Ihr Team: Rollen und was jede Rolle sehen und tun darf, Arbeitszeiten und Vergütungsregeln. Beim Gehalt eines Mitarbeiters finden Sie Berechnungen, Zu- und Abschläge und Auszahlungen." },
  'help.inventory': { en: "Products and stock: receipts, transfers between locations, counts and sales, with a journal of every change. Products below their minimum are marked as low on stock.", ru: "Товары и остатки: приход, перемещения между складами, инвентаризация и продажи, а журнал хранит каждое изменение. Товары ниже минимума помечаются как заканчивающиеся.", cs: "Produkty a zásoby: příjem, přesuny mezi sklady, inventura a prodej, s deníkem každé změny. Produkty pod minimem jsou označené jako docházející.", pl: "Produkty i stany magazynowe: przyjęcia, przesunięcia między magazynami, inwentaryzacje i sprzedaż, z dziennikiem każdej zmiany. Produkty poniżej minimum są oznaczone jako kończące się.", de: "Produkte und Bestand: Wareneingänge, Umlagerungen zwischen Lagern, Inventuren und Verkäufe, mit einem Journal jeder Änderung. Produkte unter dem Mindestbestand werden als knapp markiert." },
  'help.loyalty': { en: "The loyalty programme: points or cashback, levels and promotions, and gift certificates. Clients' balances are shown in their cards and when a visit is paid.", ru: "Программа лояльности: баллы или кешбэк, уровни и акции, подарочные сертификаты. Баланс клиента виден в его карточке и при оплате визита.", cs: "Věrnostní program: body nebo cashback, úrovně a akce, dárkové poukazy. Zůstatek klienta je vidět v jeho kartě a při placení návštěvy.", pl: "Program lojalnościowy: punkty lub cashback, poziomy i promocje, bony podarunkowe. Saldo klienta widać w jego karcie i przy płatności za wizytę.", de: "Das Treueprogramm: Punkte oder Cashback, Stufen und Aktionen, Geschenkgutscheine. Das Guthaben eines Kunden sehen Sie in seiner Karte und beim Bezahlen eines Termins." },
  'help.finance': { en: "Revenue, expenses and profit for a period, payments by method and product sales. Amounts in different currencies are never added together.", ru: "Выручка, расходы и прибыль за период, оплаты по способам и продажи товаров. Суммы в разных валютах никогда не складываются.", cs: "Tržby, výdaje a zisk za období, platby podle způsobu a prodej produktů. Částky v různých měnách se nikdy nesčítají.", pl: "Przychody, wydatki i zysk za okres, płatności według metody i sprzedaż produktów. Kwoty w różnych walutach nigdy nie są sumowane.", de: "Umsatz, Ausgaben und Gewinn für einen Zeitraum, Zahlungen nach Art und Produktverkäufe. Beträge in verschiedenen Währungen werden nie zusammengezählt." },
  'help.analytics': { en: "Reports for the dates you pick: revenue and visits by service and master, client cohorts and how many come back, comparison with earlier periods and a forecast.", ru: "Отчёты за выбранные даты: выручка и визиты по услугам и мастерам, когорты клиентов и сколько из них возвращается, сравнение с прошлыми периодами и прогноз.", cs: "Přehledy za zvolené období: tržby a návštěvy podle služeb a specialistů, kohorty klientů a kolik se jich vrací, srovnání s dřívějšími obdobími a prognóza.", pl: "Raporty za wybrane daty: przychody i wizyty według usług i specjalistów, kohorty klientów i ilu z nich wraca, porównanie z wcześniejszymi okresami i prognoza.", de: "Berichte für die gewählten Daten: Umsatz und Termine nach Leistung und Mitarbeiter, Kundenkohorten und wie viele wiederkommen, Vergleich mit früheren Zeiträumen und eine Prognose." },
  'help.business': { en: "Your salon: name, address, time zone and contacts, and online booking: the link for guests, deposits and what must be set up before guests can book.", ru: "Ваш салон: название, адрес, часовой пояс и контакты, а также онлайн-запись: ссылка для гостей, предоплата и что нужно настроить, чтобы гости могли записываться.", cs: "Váš salon: název, adresa, časové pásmo a kontakty a také online rezervace: odkaz pro hosty, zálohy a co je potřeba nastavit, aby se hosté mohli objednat.", pl: "Twój salon: nazwa, adres, strefa czasowa i kontakty oraz rezerwacja online: link dla gości, zaliczki i to, co trzeba ustawić, aby goście mogli się zapisywać.", de: "Ihr Salon: Name, Adresse, Zeitzone und Kontakte sowie die Online-Buchung: der Link für Gäste, Anzahlungen und was eingerichtet sein muss, damit Gäste buchen können." },
  'help.subscription': { en: "Your plan, how much of it is used and the invoices. You see how many days the current period has left, and you can cancel or reactivate the plan here.", ru: "Ваш тариф, сколько из него использовано, и счета. Видно, сколько дней осталось в текущем периоде; здесь же тариф можно отменить или возобновить.", cs: "Váš tarif, kolik z něj je využito, a faktury. Vidíte, kolik dní zbývá v aktuálním období; tarif tu můžete i zrušit nebo obnovit.", pl: "Twój plan, ile z niego wykorzystano, i faktury. Widzisz, ile dni zostało w bieżącym okresie; tutaj możesz też anulować lub wznowić plan.", de: "Ihr Tarif, wie viel davon genutzt ist, und die Rechnungen. Sie sehen, wie viele Tage im aktuellen Zeitraum bleiben, und können den Tarif hier kündigen oder reaktivieren." },
  'help.import': { en: "Move clients and visits from another system with a CSV or Excel file: match the columns to Xtrix fields, check what will be imported, then import.", ru: "Перенос клиентов и визитов из другой системы файлом CSV или Excel: сопоставьте колонки с полями Xtrix, проверьте, что будет загружено, и импортируйте.", cs: "Přenos klientů a návštěv z jiného systému souborem CSV nebo Excel: přiřaďte sloupce k polím Xtrix, zkontrolujte, co se nahraje, a importujte.", pl: "Przeniesienie klientów i wizyt z innego systemu plikiem CSV lub Excel: dopasuj kolumny do pól Xtrix, sprawdź, co zostanie wczytane, i zaimportuj.", de: "Übernahme von Kunden und Terminen aus einem anderen System per CSV- oder Excel-Datei: Spalten den Xtrix-Feldern zuordnen, prüfen, was übernommen wird, dann importieren." },
  'help.mySalary': { en: "Your salary calculations: what was accrued for which visits, adjustments and payouts, and the statement as a PDF.", ru: "Ваши расчёты зарплаты: что начислено за какие визиты, надбавки и удержания, выплаты и ведомость в PDF.", cs: "Vaše výpočty mzdy: co bylo připsáno za které návštěvy, příplatky a srážky, výplaty a výkaz v PDF.", pl: "Twoje obliczenia wynagrodzenia: co naliczono za które wizyty, dodatki i potrącenia, wypłaty oraz zestawienie w PDF.", de: "Ihre Gehaltsberechnungen: was für welche Termine angerechnet wurde, Zu- und Abschläge, Auszahlungen und die Abrechnung als PDF." },
  'help.settings': { en: "Your own account: language, light or dark theme, password and the other personal preferences. Salon-wide settings are under Business.", ru: "Ваш собственный аккаунт: язык, светлая или тёмная тема, пароль и другие личные настройки. Настройки всего салона — в разделе «Бизнес».", cs: "Váš vlastní účet: jazyk, světlý nebo tmavý motiv, heslo a další osobní nastavení. Nastavení celého salonu najdete v sekci Podnikání.", pl: "Twoje własne konto: język, jasny lub ciemny motyw, hasło i inne ustawienia osobiste. Ustawienia całego salonu są w sekcji Biznes.", de: "Ihr eigenes Konto: Sprache, helles oder dunkles Design, Passwort und weitere persönliche Einstellungen. Einstellungen für den ganzen Salon finden Sie unter Geschäft." },
  "today.title": {"en": "Today's appointments", "ru": "Записи на сегодня", "cs": "Dnešní návštěvy", "pl": "Dzisiejsze wizyty", "de": "Heutige Termine"},
  "today.empty": {"en": "No appointments today", "ru": "На сегодня записей нет", "cs": "Dnes nejsou žádné návštěvy", "pl": "Dziś nie ma żadnych wizyt", "de": "Heute gibt es keine Termine"},
  "today.noService": {"en": "Service not specified", "ru": "Услуга не указана", "cs": "Služba není uvedena", "pl": "Nie podano usługi", "de": "Keine Leistung angegeben"},
  "today.timeZone": {"en": "Business time zone", "ru": "Часовой пояс бизнеса", "cs": "Časové pásmo podniku", "pl": "Strefa czasowa firmy", "de": "Zeitzone des Unternehmens"},
  "today.staffUnavailable": {"en": "Specialist names are unavailable. Appointments are still shown.", "ru": "Имена специалистов недоступны. Записи по-прежнему показаны.", "cs": "Jména specialistů nejsou dostupná. Návštěvy se nadále zobrazují.", "pl": "Imiona i nazwiska specjalistów są niedostępne. Wizyty są nadal wyświetlane.", "de": "Die Namen der Spezialisten sind nicht verfügbar. Die Termine werden weiterhin angezeigt."},
  "today.retryStaff": {"en": "Retry names", "ru": "Загрузить имена повторно", "cs": "Znovu načíst jména", "pl": "Wczytaj imiona ponownie", "de": "Namen erneut laden"},
  "today.now": {"en": "Now", "ru": "Сейчас", "cs": "Právě teď", "pl": "Teraz", "de": "Jetzt"},
  "today.next": {"en": "Next", "ru": "Следующий", "cs": "Další", "pl": "Następna", "de": "Nächster"},
  "today.notClosed": {"en": "Not closed", "ru": "Не закрыт", "cs": "Neuzavřeno", "pl": "Niezamknięte", "de": "Nicht abgeschlossen"},
  "today.needsAttention": {"en": "Needs attention: {count} appointments ended but are not marked completed or cancelled", "ru": "Требует внимания: закончились, но не отмечены завершёнными или отменёнными — {count}", "cs": "Vyžaduje pozornost: skončily, ale nejsou označené jako dokončené nebo zrušené — {count}", "pl": "Wymaga uwagi: wizyty zakończyły się, ale nie są oznaczone jako zakończone ani anulowane — {count}", "de": "Erfordert Aufmerksamkeit: Termine sind beendet, aber weder als abgeschlossen noch als storniert markiert — {count}"},
  "today.closeFirst": {"en": "Close the first one", "ru": "Закрыть первый", "cs": "Uzavřít první", "pl": "Zamknij pierwszą", "de": "Ersten abschließen"},
  "today.comingUp": {"en": "Coming up", "ru": "Ближайшие записи", "cs": "Nejbližší návštěvy", "pl": "Najbliższe wizyty", "de": "Nächste Termine"},
  "dashboard.overview": {"en": "Business overview", "ru": "Обзор бизнеса", "cs": "Přehled podnikání", "pl": "Przegląd firmy", "de": "Geschäftsübersicht"},
  "dashboard.thisWeek": {"en": "This week", "ru": "Эта неделя", "cs": "Tento týden", "pl": "Ten tydzień", "de": "Diese Woche"},
  "dashboard.occupancy": {"en": "Occupancy level", "ru": "Уровень загрузки", "cs": "Úroveň obsazenosti", "pl": "Poziom obłożenia", "de": "Auslastung"},
  "dashboard.topThisWeek": {"en": "Top services this week", "ru": "Топ услуг недели", "cs": "Top služby týdne", "pl": "Top usługi tygodnia", "de": "Top-Leistungen der Woche"},
  "dashboard.noVisitsThisWeek": {"en": "No visits this week yet", "ru": "На этой неделе пока нет визитов", "cs": "Tento týden zatím žádné návštěvy", "pl": "W tym tygodniu nie ma jeszcze wizyt", "de": "Diese Woche gibt es noch keine Termine"},
  "dashboard.visitsCount": {"en": "visits", "ru": "визитов", "cs": "návštěv", "pl": "wizyt", "de": "Termine"},
  "dashboard.visitHistory": {"en": "Visit history", "ru": "История визитов", "cs": "Historie návštěv", "pl": "Historia wizyt", "de": "Terminverlauf"},
  "dashboard.openCalendar": {"en": "Open calendar", "ru": "Открыть календарь", "cs": "Otevřít kalendář", "pl": "Otwórz kalendarz", "de": "Kalender öffnen"},
  'google.title': {"en": "Sign in with Google", "ru": "Вход через Google", "cs": "Přihlášení přes Google", "pl": "Logowanie przez Google", "de": "Mit Google anmelden"},
  'google.failed': {"en": "Google sign-in failed. Please try again.", "ru": "Не удалось войти через Google. Попробуйте ещё раз.", "cs": "Přihlášení přes Google selhalo. Zkuste to znovu.", "pl": "Logowanie przez Google nie powiodło się. Spróbuj ponownie.", "de": "Die Anmeldung mit Google ist fehlgeschlagen. Bitte versuchen Sie es erneut."},
  'google.unavailable': {"en": "Google sign-in is temporarily unavailable. You can still sign in with your password.", "ru": "Вход через Google временно недоступен. Можно войти с паролем.", "cs": "Přihlášení přes Google je dočasně nedostupné. Stále se můžete přihlásit heslem.", "pl": "Logowanie przez Google jest tymczasowo niedostępne. Nadal możesz zalogować się hasłem.", "de": "Die Anmeldung mit Google ist vorübergehend nicht verfügbar. Sie können sich weiterhin mit Ihrem Passwort anmelden."},
  'google.linkRequired': {"en": "An account with this email already exists. Confirm your password to connect Google to that account.", "ru": "Аккаунт с этой почтой уже существует. Подтвердите пароль, чтобы подключить к нему Google.", "cs": "Účet s tímto e-mailem již existuje. Pro propojení s Google potvrďte heslo.", "pl": "Konto z tym adresem e-mail już istnieje. Aby połączyć je z Google, potwierdź hasło.", "de": "Ein Konto mit dieser E-Mail-Adresse existiert bereits. Bestätigen Sie Ihr Passwort, um Google mit diesem Konto zu verknüpfen."},
  'google.password': {"en": "Your Xtrix account password", "ru": "Пароль вашего аккаунта Xtrix", "cs": "Heslo vašeho účtu Xtrix", "pl": "Hasło Twojego konta Xtrix", "de": "Passwort Ihres Xtrix-Kontos"},
  'google.linkConsent': {"en": "I want to connect this Google account to my existing Xtrix account.", "ru": "Я хочу подключить этот Google-аккаунт к моему существующему аккаунту Xtrix.", "cs": "Chci propojit tento účet Google se svým stávajícím účtem Xtrix.", "pl": "Chcę połączyć to konto Google z moim istniejącym kontem Xtrix.", "de": "Ich möchte dieses Google-Konto mit meinem bestehenden Xtrix-Konto verknüpfen."},
  'google.link': {"en": "Connect Google to my account", "ru": "Подключить Google к моему аккаунту", "cs": "Propojit Google s mým účtem", "pl": "Połącz Google z moim kontem", "de": "Google mit meinem Konto verknüpfen"},
  'pilot.active': {"en": "CRM and AI are free until {date}: 300 visits and 50 AI requests per day.", "ru": "CRM и ИИ бесплатны до {date}: 300 визитов и 50 запросов ИИ в день.", "cs": "CRM a AI jsou zdarma do {date}: 300 návštěv a 50 požadavků AI denně.", "pl": "CRM i AI są bezpłatne do {date}: 300 wizyt i 50 zapytań AI dziennie.", "de": "CRM und KI sind bis {date} kostenlos: 300 Termine und 50 KI-Anfragen pro Tag."},
  'pilot.readOnly': { en: 'The trial or the paid period has ended. Viewing is available until {date}; changes and AI are off.', ru: 'Пробный или оплаченный период закончился. Просмотр доступен до {date}; изменения и ИИ отключены.', cs: 'Zkušební nebo zaplacené období skončilo. Prohlížení je možné do {date}; úpravy a AI jsou vypnuté.', pl: 'Okres próbny lub opłacony dobiegł końca. Podgląd jest możliwy do {date}; edycja i AI są wyłączone.', de: 'Der Test- oder bezahlte Zeitraum ist abgelaufen. Die Ansicht ist bis {date} möglich; Änderungen und KI sind deaktiviert.' },
  'pilot.readOnlyInvoice': { en: 'The subscription invoice is not paid. The data can be viewed; changes and AI are off until it is paid.', ru: 'Счёт за подписку не оплачен. Данные можно смотреть; изменения и ИИ отключены до оплаты.', cs: 'Faktura za předplatné není zaplacená. Data si můžete prohlížet; úpravy a AI jsou do zaplacení vypnuté.', pl: 'Faktura za subskrypcję nie jest opłacona. Dane można przeglądać; edycja i AI są wyłączone do czasu płatności.', de: 'Die Abo-Rechnung ist nicht bezahlt. Die Daten sind einsehbar; Änderungen und KI bleiben bis zur Zahlung deaktiviert.' },
  'pilot.blocked': {"en": "Access to workspace data is paused until a subscription is activated.", "ru": "Доступ к данным кабинета закрыт до подключения подписки.", "cs": "Přístup k datům je pozastaven do aktivace předplatného.", "pl": "Dostęp do danych jest wstrzymany do czasu aktywacji subskrypcji.", "de": "Der Zugriff auf die Daten ist bis zur Aktivierung eines Abonnements pausiert."},
  'pilot.dataKept': { en: 'We keep the salon\'s data for 90 days, then move it to the archive. For a copy or to have it erased, write to', ru: 'Данные салона мы храним 90 дней, потом переносим в архив. Чтобы получить копию или удалить их, напишите на', cs: 'Data salonu uchováváme 90 dní, potom je přesuneme do archivu. O kopii nebo smazání napište na', pl: 'Dane salonu przechowujemy 90 dni, potem przenosimy je do archiwum. Aby otrzymać kopię lub je usunąć, napisz na', de: 'Wir bewahren die Daten des Salons 90 Tage auf und verschieben sie dann ins Archiv. Für eine Kopie oder die Löschung schreiben Sie an' },
  'pilot.paymentUnavailable': {"en": "Online payment is not connected yet. No card is required and no payment will be charged during the pilot.", "ru": "Онлайн-оплата пока не подключена. Для пилота карта не нужна, списаний не будет.", "cs": "Online platby zatím nejsou připojeny. Pro pilot nepotřebujete kartu a nic se nestrhne.", "pl": "Płatności online nie są jeszcze połączone. W pilotażu nie potrzebujesz karty i nic nie zostanie pobrane.", "de": "Online-Zahlungen sind noch nicht verbunden. Für den Pilotbetrieb benötigen Sie keine Karte, und es wird nichts abgebucht."},
  'pilot.aiOptIn': {"en": "The first paid CRM month includes AI for free. After that, AI requires a separate subscription that you choose to activate; it will not turn paid automatically.", "ru": "Первый оплаченный месяц CRM включает ИИ бесплатно. Затем ИИ подключается отдельной подпиской по вашему выбору — автоматически платным он не станет.", "cs": "První placený měsíc CRM zahrnuje AI zdarma. Poté si AI aktivujete samostatným předplatným; automaticky se placeným nestane.", "pl": "Pierwszy płatny miesiąc CRM obejmuje AI za darmo. Potem AI aktywujesz osobną subskrypcją; nie stanie się płatne automatycznie.", "de": "Der erste kostenpflichtige CRM-Monat enthält KI kostenlos. Danach aktivieren Sie KI über ein separates Abonnement; sie wird nicht automatisch kostenpflichtig."},
  'pilot.unavailable': {"en": "This feature is not available in the pilot yet.", "ru": "Эта функция пока недоступна в пилоте.", "cs": "Tato funkce zatím není v pilotu dostupná.", "pl": "Ta funkcja nie jest jeszcze dostępna w pilotażu.", "de": "Diese Funktion ist im Pilotbetrieb noch nicht verfügbar."},
  'pilot.invitation': {"en": "The pilot is available by invitation. Sign in with Google using your invited email address.", "ru": "Пилот доступен по приглашению. Войдите через Google с приглашённым адресом почты.", "cs": "Pilot je dostupný na pozvání. Přihlaste se přes Google pomocí pozvaného e-mailu.", "pl": "Pilotaż jest dostępny na zaproszenie. Zaloguj się przez Google, używając adresu e-mail, na który wysłano zaproszenie.", "de": "Der Pilotbetrieb ist nur auf Einladung verfügbar. Melden Sie sich mit Google über die eingeladene E-Mail-Adresse an."},
  'pilot.emailUnavailable': {"en": "Email delivery is not connected yet. Password reset by email is currently unavailable.", "ru": "Отправка писем пока не подключена. Восстановление пароля по почте сейчас недоступно.", "cs": "Odesílání e-mailů zatím není připojeno. Obnovení hesla e-mailem není dostupné.", "pl": "Wysyłanie e-maili nie jest jeszcze połączone. Resetowanie hasła e-mailem jest niedostępne.", "de": "Der E-Mail-Versand ist noch nicht verbunden. Das Zurücksetzen des Passworts per E-Mail ist nicht verfügbar."},
  'pilot.unavailableTitle': {"en": "Not available yet", "ru": "Пока недоступно", "cs": "Zatím nedostupné", "pl": "Jeszcze niedostępne", "de": "Noch nicht verfügbar"},
  'pilot.emailUnavailableTitle': {"en": "Email not connected", "ru": "Почта не подключена", "cs": "E-mail není připojen", "pl": "E-mail nie jest połączony", "de": "E-Mail nicht verbunden"},
  'pilot.aiSubscribe': {"en": "Activate a separate AI subscription to use the assistant.", "ru": "Для работы с помощником подключите отдельную подписку ИИ.", "cs": "Pro použití asistenta aktivujte samostatné předplatné AI.", "pl": "Aby korzystać z asystenta, aktywuj osobną subskrypcję AI.", "de": "Aktivieren Sie ein separates KI-Abonnement, um den Assistenten zu nutzen."},
  'pricing.start': {"en": "Start", "ru": "Старт", "cs": "Start", "pl": "Start", "de": "Start"},
  'pricing.standard': {"en": "Standard", "ru": "Стандарт", "cs": "Standard", "pl": "Standard", "de": "Standard"},
  'pricing.business': {"en": "Business", "ru": "Бизнес", "cs": "Business", "pl": "Business", "de": "Business"},
  'pricing.largeBusiness': {"en": "Large business", "ru": "Большой бизнес", "cs": "Velký podnik", "pl": "Duża firma", "de": "Großunternehmen"},
  'pricing.product': {"en": "Choose a product", "ru": "Выберите продукт", "cs": "Vyberte produkt", "pl": "Wybierz produkt", "de": "Produkt auswählen"},
  'pricing.more': {"en": "Show more", "ru": "Показать больше", "cs": "Zobrazit více", "pl": "Pokaż więcej", "de": "Mehr anzeigen"},
  'pricing.less': {"en": "Show less", "ru": "Скрыть", "cs": "Zobrazit méně", "pl": "Pokaż mniej", "de": "Weniger anzeigen"},
  'pricing.visits': {"en": "Up to {count} visits per month", "ru": "До {count} визитов в месяц", "cs": "Až {count} návštěv měsíčně", "pl": "Do {count} wizyt miesięcznie", "de": "Bis zu {count} Termine pro Monat"},
  'pricing.requests': {"en": "Up to {count} requests per day", "ru": "До {count} запросов в день", "cs": "Až {count} požadavků denně", "pl": "Do {count} zapytań dziennie", "de": "Bis zu {count} Anfragen pro Tag"},
  'pricing.empty': {"en": "No plans are available yet.", "ru": "Тарифы пока недоступны.", "cs": "Tarify zatím nejsou k dispozici.", "pl": "Taryfy nie są jeszcze dostępne.", "de": "Es sind noch keine Tarife verfügbar."},
  'pricing.try': {"en": "Try free for 7 days", "ru": "Попробовать 7 дней бесплатно", "cs": "Vyzkoušet 7 dní zdarma", "pl": "Wypróbuj 7 dni za darmo", "de": "7 Tage kostenlos testen"},
  'pricing.trial': {"en": "7 days of CRM and AI without a card: 300 visits and 50 AI requests per day. CRM and AI are separate subscriptions.", "ru": "7 дней CRM и ИИ без карты: 300 визитов и 50 запросов ИИ в день. CRM и ИИ — отдельные подписки.", "cs": "7 dní CRM a AI bez karty: 300 návštěv a 50 požadavků AI denně. CRM a AI jsou samostatná předplatná.", "pl": "7 dni CRM i AI bez karty: 300 wizyt i 50 zapytań AI dziennie. CRM i AI to osobne subskrypcje.", "de": "7 Tage CRM und KI ohne Karte: 300 Termine und 50 KI-Anfragen pro Tag. CRM und KI sind separate Abonnements."},
  'pilot.signupClosed': {"en": "Pilot registration is not open yet. Existing users can still sign in.", "ru": "Регистрация в пилот пока закрыта. Существующие пользователи могут войти.", "cs": "Registrace do pilotu zatím není otevřena. Stávající uživatelé se mohou přihlásit.", "pl": "Rejestracja do pilotażu nie jest jeszcze otwarta. Obecni użytkownicy nadal mogą się zalogować.", "de": "Die Registrierung für den Pilotbetrieb ist noch nicht geöffnet. Bestehende Nutzer können sich weiterhin anmelden."},

  "loyalty.businessRequired": {"en": "Create your business first, the loyalty program belongs to it.", "ru": "Сначала создайте бизнес, программа лояльности привязана к нему.", "cs": "Nejprve vytvořte firmu, věrnostní program k ní patří.", "pl": "Najpierw utwórz firmę, program lojalnościowy jest do niej przypisany.", "de": "Legen Sie zuerst Ihr Unternehmen an, das Treueprogramm gehört dazu."},
  "common.item": {"en": "Item", "ru": "Показатель", "cs": "Položka", "pl": "Pozycja", "de": "Posten"},
  "common.value": {"en": "Value", "ru": "Значение", "cs": "Hodnota", "pl": "Wartość", "de": "Wert"},
  'subscription.confirmCancel': { en: 'Cancel the plan? It stays active until {date} and is not charged again.', ru: 'Отменить подписку? Она действует до {date}, новых списаний не будет.', cs: 'Zrušit předplatné? Platí do {date} a další platba se nestrhne.', pl: 'Anulować subskrypcję? Działa do {date}, kolejnych opłat nie będzie.', de: 'Abonnement kündigen? Es läuft bis {date} und wird nicht erneut berechnet.' },
  'subscription.changePlan': { en: 'You already have an active plan. To move to another one, write to {email}.', ru: 'У вас уже есть активный тариф. Чтобы перейти на другой, напишите на {email}.', cs: 'Už máte aktivní tarif. Chcete-li přejít na jiný, napište na {email}.', pl: 'Masz już aktywny plan. Aby przejść na inny, napisz na {email}.', de: 'Sie haben bereits einen aktiven Tarif. Für einen Wechsel schreiben Sie an {email}.' },
  'subscription.switchPlan': { en: 'Switch to this plan', ru: 'Перейти на этот тариф', cs: 'Přejít na tento tarif', pl: 'Przejdź na ten plan', de: 'Zu diesem Tarif wechseln' },
  'subscription.switchViaSupport': { en: 'Through support', ru: 'Через поддержку', cs: 'Přes podporu', pl: 'Przez wsparcie', de: 'Über den Support' },
  'subscription.switchInterval': { en: 'Monthly and yearly billing cannot be switched in place. Write to {email}, or choose this plan after the current period ends.', ru: 'Помесячную и годовую оплату нельзя поменять на месте. Напишите на {email} или выберите этот тариф после окончания текущего периода.', cs: 'Měsíční a roční platbu nelze přepnout za běhu. Napište na {email} nebo si tento tarif vyberte po skončení aktuálního období.', pl: 'Płatności miesięcznej i rocznej nie można zmienić w trakcie. Napisz na {email} lub wybierz ten plan po zakończeniu bieżącego okresu.', de: 'Monatliche und jährliche Abrechnung lassen sich nicht direkt wechseln. Schreiben Sie an {email} oder wählen Sie diesen Tarif nach Ende des aktuellen Zeitraums.' },
  'subscription.switchConfirm': { en: 'Switch your plan now? The difference for the rest of the paid period is settled on your next invoice; the renewal date stays the same.', ru: 'Перейти на этот тариф сейчас? Разница за остаток оплаченного периода учтётся в следующем счёте, дата продления не изменится.', cs: 'Přejít na tento tarif hned? Rozdíl za zbytek zaplaceného období se započte do příští faktury, datum obnovení zůstane stejné.', pl: 'Zmienić plan teraz? Różnica za resztę opłaconego okresu zostanie rozliczona na następnej fakturze, data odnowienia się nie zmieni.', de: 'Jetzt den Tarif wechseln? Die Differenz für den Rest des bezahlten Zeitraums wird mit der nächsten Rechnung verrechnet, das Verlängerungsdatum bleibt gleich.' },
  'subscription.switchFailed': { en: 'Could not switch the plan', ru: 'Не удалось сменить тариф', cs: 'Tarif se nepodařilo změnit', pl: 'Nie udało się zmienić planu', de: 'Der Tarif konnte nicht gewechselt werden' },
  'visits.viewOnly': { en: 'Your role can view visits but not change them.', ru: 'Ваша роль позволяет смотреть визиты, но не менять их.', cs: 'Vaše role umožňuje návštěvy prohlížet, ne měnit.', pl: 'Twoja rola pozwala przeglądać wizyty, ale nie zmieniać.', de: 'Ihre Rolle erlaubt, Termine anzusehen, aber nicht zu ändern.' },
  "subscription.paidByOwner": {"en": "Your plan is paid by the business owner, there is nothing to pay here.", "ru": "Ваш тариф оплачивает владелец бизнеса, здесь ничего платить не нужно.", "cs": "Váš tarif platí majitel firmy, zde nic platit nemusíte.", "pl": "Twój plan opłaca właściciel firmy, nie musisz tu nic płacić.", "de": "Ihr Tarif wird vom Firmeninhaber bezahlt, Sie müssen hier nichts zahlen."},
  "subscription.ownerPlanInactive": {"en": "The business owner's subscription is not active right now. Ask them to renew it.", "ru": "Подписка владельца бизнеса сейчас не активна. Попросите его продлить её.", "cs": "Předplatné majitele firmy teď není aktivní. Požádejte ho o obnovení.", "pl": "Subskrypcja właściciela firmy jest teraz nieaktywna. Poproś go o jej odnowienie.", "de": "Das Abonnement des Firmeninhabers ist derzeit nicht aktiv. Bitten Sie ihn, es zu erneuern."},
  "unit.pcs": {"en": "pcs", "ru": "шт", "cs": "ks", "pl": "szt.", "de": "Stk."},
  "unit.ml": {"en": "ml", "ru": "мл", "cs": "ml", "pl": "ml", "de": "ml"},
  "unit.l": {"en": "l", "ru": "л", "cs": "l", "pl": "l", "de": "l"},
  "unit.g": {"en": "g", "ru": "г", "cs": "g", "pl": "g", "de": "g"},
  "unit.kg": {"en": "kg", "ru": "кг", "cs": "kg", "pl": "kg", "de": "kg"},
  "unit.m": {"en": "m", "ru": "м", "cs": "m", "pl": "m", "de": "m"},
  "unit.pack": {"en": "pack", "ru": "уп.", "cs": "bal.", "pl": "opak.", "de": "Pckg."},
  "expenseCategories.title": {"en": "Expense categories", "ru": "Категории расходов", "cs": "Kategorie výdajů", "pl": "Kategorie wydatków", "de": "Ausgabenkategorien"},
  "expenseCategories.add": {"en": "New category", "ru": "Новая категория", "cs": "Nová kategorie", "pl": "Nowa kategoria", "de": "Neue Kategorie"},
  "expenseCategories.name": {"en": "Name", "ru": "Название", "cs": "Název", "pl": "Nazwa", "de": "Name"},
  "expenseCategories.type": {"en": "Type", "ru": "Тип", "cs": "Typ", "pl": "Typ", "de": "Art"},
  "expenseCategories.color": {"en": "Colour", "ru": "Цвет", "cs": "Barva", "pl": "Kolor", "de": "Farbe"},
  "expenseCategories.fixed": {"en": "fixed", "ru": "постоянный", "cs": "stálý", "pl": "stały", "de": "fix"},
  "expenseCategories.variable": {"en": "variable", "ru": "переменный", "cs": "proměnný", "pl": "zmienny", "de": "variabel"},
  "expenseCategories.hide": {"en": "Hide", "ru": "Скрыть", "cs": "Skrýt", "pl": "Ukryj", "de": "Ausblenden"},
  "expenseCategories.show": {"en": "Show again", "ru": "Вернуть", "cs": "Znovu zobrazit", "pl": "Przywróć", "de": "Wieder anzeigen"},
  "expenseCategories.hidden": {"en": "Hidden — not offered for new expenses, past expenses keep them", "ru": "Скрытые — не предлагаются для новых расходов, у прошлых остаются", "cs": "Skryté — nenabízejí se u nových výdajů, staré výdaje si je ponechají", "pl": "Ukryte — niedostępne dla nowych wydatków, dawne wydatki je zachowują", "de": "Ausgeblendet — nicht für neue Ausgaben angeboten, frühere Ausgaben behalten sie"},
  "expenseCategories.system": {"en": "Built in", "ru": "Встроенные", "cs": "Vestavěné", "pl": "Wbudowane", "de": "Integriert"},
  "expenseCategories.failed": {"en": "Could not save the category.", "ru": "Не удалось сохранить категорию.", "cs": "Kategorii se nepodařilo uložit.", "pl": "Nie udało się zapisać kategorii.", "de": "Die Kategorie konnte nicht gespeichert werden."},
  "expenseCategory.rent": {"en": "Rent", "ru": "Аренда", "cs": "Nájem", "pl": "Czynsz", "de": "Miete"},
  "expenseCategory.salaries": {"en": "Salaries", "ru": "Зарплаты", "cs": "Mzdy", "pl": "Wynagrodzenia", "de": "Gehälter"},
  "expenseCategory.stock_purchase": {"en": "Stock purchase", "ru": "Закупка товаров", "cs": "Nákup zboží", "pl": "Zakup towaru", "de": "Warenkauf"},
  "expenseCategory.marketing": {"en": "Marketing", "ru": "Маркетинг", "cs": "Marketing", "pl": "Marketing", "de": "Marketing"},
  "expenseCategory.utilities": {"en": "Utilities", "ru": "Коммунальные услуги", "cs": "Energie a služby", "pl": "Media i opłaty", "de": "Nebenkosten"},
  "expenseCategory.subscriptions": {"en": "Services / Subscriptions", "ru": "Сервисы / Подписки", "cs": "Služby / Předplatné", "pl": "Usługi / Subskrypcje", "de": "Dienste / Abonnements"},
  "expenseCategory.other": {"en": "Other", "ru": "Прочее", "cs": "Ostatní", "pl": "Inne", "de": "Sonstiges"},
  "expenseSource.salary_payment": {"en": "Salary payment", "ru": "Выплата зарплаты", "cs": "Výplata mzdy", "pl": "Wypłata wynagrodzenia", "de": "Gehaltszahlung"},
  "plan.admin_up_to_3_employees": {"en": "Business: up to 3 employees", "ru": "Бизнес: до 3 сотрудников", "cs": "Firma: až 3 zaměstnanci", "pl": "Firma: do 3 pracowników", "de": "Unternehmen: bis zu 3 Mitarbeiter"},
  "plan.admin_up_to_7_employees": {"en": "Business: up to 7 employees", "ru": "Бизнес: до 7 сотрудников", "cs": "Firma: až 7 zaměstnanců", "pl": "Firma: do 7 pracowników", "de": "Unternehmen: bis zu 7 Mitarbeiter"},
  "plan.admin_up_to_15_employees": {"en": "Business: up to 15 employees", "ru": "Бизнес: до 15 сотрудников", "cs": "Firma: až 15 zaměstnanců", "pl": "Firma: do 15 pracowników", "de": "Unternehmen: bis zu 15 Mitarbeiter"},
  "plan.admin_unlimited_monthly": {"en": "Business: unlimited (monthly)", "ru": "Бизнес: без ограничений (помесячно)", "cs": "Firma: neomezeně (měsíčně)", "pl": "Firma: bez limitu (miesięcznie)", "de": "Unternehmen: unbegrenzt (monatlich)"},
  "plan.admin_unlimited_yearly": {"en": "Business: unlimited (yearly)", "ru": "Бизнес: без ограничений (за год)", "cs": "Firma: neomezeně (ročně)", "pl": "Firma: bez limitu (rocznie)", "de": "Unternehmen: unbegrenzt (jährlich)"},
  "plan.solo_basic": {"en": "Solo Basic", "ru": "Solo Basic", "cs": "Solo Basic", "pl": "Solo Basic", "de": "Solo Basic"},
  "plan.solo_pro": {"en": "Solo Pro", "ru": "Solo Pro", "cs": "Solo Pro", "pl": "Solo Pro", "de": "Solo Pro"},
  "plan.features.admin_up_to_3_employees": {"en": "Up to 3 employees, all features", "ru": "До 3 сотрудников, все функции", "cs": "Až 3 zaměstnanci, všechny funkce", "pl": "Do 3 pracowników, wszystkie funkcje", "de": "Bis zu 3 Mitarbeiter, alle Funktionen"},
  "plan.features.admin_up_to_7_employees": {"en": "Up to 7 employees, all features", "ru": "До 7 сотрудников, все функции", "cs": "Až 7 zaměstnanců, všechny funkce", "pl": "Do 7 pracowników, wszystkie funkcje", "de": "Bis zu 7 Mitarbeiter, alle Funktionen"},
  "plan.features.admin_up_to_15_employees": {"en": "Up to 15 employees, all features", "ru": "До 15 сотрудников, все функции", "cs": "Až 15 zaměstnanců, všechny funkce", "pl": "Do 15 pracowników, wszystkie funkcje", "de": "Bis zu 15 Mitarbeiter, alle Funktionen"},
  "plan.features.admin_unlimited_monthly": {"en": "Unlimited employees, monthly billing, all features", "ru": "Без ограничений по сотрудникам, оплата помесячно, все функции", "cs": "Neomezeně zaměstnanců, měsíční platba, všechny funkce", "pl": "Bez limitu pracowników, płatność miesięczna, wszystkie funkcje", "de": "Unbegrenzt Mitarbeiter, monatliche Zahlung, alle Funktionen"},
  "plan.features.admin_unlimited_yearly": {"en": "Unlimited employees, yearly billing with bonus months, all features", "ru": "Без ограничений по сотрудникам, оплата за год с бонусными месяцами, все функции", "cs": "Neomezeně zaměstnanců, roční platba s bonusovými měsíci, všechny funkce", "pl": "Bez limitu pracowników, płatność roczna z bonusowymi miesiącami, wszystkie funkcje", "de": "Unbegrenzt Mitarbeiter, jährliche Zahlung mit Bonusmonaten, alle Funktionen"},
  "plan.features.solo_basic": {"en": "Schedule, online booking, clients", "ru": "Расписание, онлайн-запись, клиенты", "cs": "Rozvrh, online rezervace, klienti", "pl": "Grafik, rezerwacje online, klienci", "de": "Zeitplan, Online-Buchung, Kunden"},
  "plan.features.solo_pro": {"en": "Everything in Basic + reminders, reports, marketing", "ru": "Всё из Basic + напоминания, отчёты, маркетинг", "cs": "Vše z Basic + připomínky, přehledy, marketing", "pl": "Wszystko z Basic + przypomnienia, raporty, marketing", "de": "Alles aus Basic + Erinnerungen, Berichte, Marketing"},
  "clientForm.existsPhone": {"en": "A client with this phone number is already in your list.", "ru": "Клиент с этим номером телефона уже есть в вашем списке.", "cs": "Klient s tímto telefonním číslem už ve vašem seznamu je.", "pl": "Klient z tym numerem telefonu jest już na Twojej liście.", "de": "Ein Kunde mit dieser Telefonnummer ist bereits in Ihrer Liste."},
  "clientForm.existsEmail": {"en": "A client with this email is already in your list.", "ru": "Клиент с этим email уже есть в вашем списке.", "cs": "Klient s tímto e-mailem už ve vašem seznamu je.", "pl": "Klient z tym adresem e-mail jest już na Twojej liście.", "de": "Ein Kunde mit dieser E-Mail-Adresse ist bereits in Ihrer Liste."},
  "clientForm.existsNameBirth": {"en": "A client with this name and date of birth is already in your list.", "ru": "Клиент с таким именем и датой рождения уже есть в вашем списке.", "cs": "Klient s tímto jménem a datem narození už ve vašem seznamu je.", "pl": "Klient z tym imieniem i nazwiskiem oraz datą urodzenia jest już na Twojej liście.", "de": "Ein Kunde mit diesem Namen und Geburtsdatum ist bereits in Ihrer Liste."},
  "clientForm.exists": {"en": "This client is already in your list.", "ru": "Этот клиент уже есть в вашем списке.", "cs": "Tento klient už ve vašem seznamu je.", "pl": "Ten klient jest już na Twojej liście.", "de": "Dieser Kunde ist bereits in Ihrer Liste."},
  "clientForm.openExisting": {"en": "Open the existing client", "ru": "Открыть существующего клиента", "cs": "Otevřít existujícího klienta", "pl": "Otwórz istniejącego klienta", "de": "Bestehenden Kunden öffnen"},
  "import.alreadyInList": {"en": "Already in your list", "ru": "Уже есть в вашем списке", "cs": "Už ve vašem seznamu", "pl": "Już na Twojej liście", "de": "Bereits in Ihrer Liste"},
  "import.openClient": {"en": "Open", "ru": "Открыть", "cs": "Otevřít", "pl": "Otwórz", "de": "Öffnen"},
  "login.twoFactorPrompt": {"en": "Two-factor authentication is on for this account. Enter the 6-digit code from your authenticator app.", "ru": "Для этого аккаунта включена двухфакторная аутентификация. Введите 6-значный код из приложения-аутентификатора.", "cs": "U tohoto účtu je zapnuté dvoufázové ověření. Zadejte 6místný kód z ověřovací aplikace.", "pl": "Dla tego konta włączone jest uwierzytelnianie dwuskładnikowe. Wpisz 6-cyfrowy kod z aplikacji uwierzytelniającej.", "de": "Für dieses Konto ist die Zwei-Faktor-Authentifizierung aktiviert. Geben Sie den 6-stelligen Code aus Ihrer Authenticator-App ein."},
  "login.twoFactorCode": {"en": "Authentication code", "ru": "Код подтверждения", "cs": "Ověřovací kód", "pl": "Kod weryfikacyjny", "de": "Bestätigungscode"},
  "login.twoFactorWrong": {"en": "Wrong code, try again with a fresh one.", "ru": "Неверный код, попробуйте ещё раз со свежим кодом.", "cs": "Nesprávný kód, zkuste to znovu s novým kódem.", "pl": "Nieprawidłowy kod, spróbuj ponownie z nowym kodem.", "de": "Falscher Code, versuchen Sie es erneut mit einem neuen Code."},
  "login.twoFactorBack": {"en": "Use a different account", "ru": "Войти в другой аккаунт", "cs": "Použít jiný účet", "pl": "Użyj innego konta", "de": "Anderes Konto verwenden"},
  "login.twoFactorTelegram": {"en": "The Xtrix bot has sent a 6-digit code to your Telegram. Enter it here, it works for 5 minutes.", "ru": "Бот Xtrix прислал 6-значный код в ваш Telegram. Введите его здесь, он действует 5 минут.", "cs": "Bot Xtrix vám poslal do Telegramu 6místný kód. Zadejte ho sem, platí 5 minut.", "pl": "Bot Xtrix wysłał Ci na Telegram 6-cyfrowy kod. Wpisz go tutaj, jest ważny 5 minut.", "de": "Der Xtrix-Bot hat Ihnen einen 6-stelligen Code per Telegram gesendet. Geben Sie ihn hier ein, er ist 5 Minuten gültig."},
  "login.twoFactorResend": {"en": "Send a new code", "ru": "Прислать новый код", "cs": "Poslat nový kód", "pl": "Wyślij nowy kod", "de": "Neuen Code senden"},
  "errors.tooManyRequests": {"en": "Too many requests. Try again in {wait}.", "ru": "Слишком много запросов. Повторите через {wait}.", "cs": "Příliš mnoho požadavků. Zkuste to znovu za {wait}.", "pl": "Zbyt wiele żądań. Spróbuj ponownie za {wait}.", "de": "Zu viele Anfragen. Versuchen Sie es in {wait} erneut."},
  "errors.tooManyRequestsLater": {"en": "Too many requests. Try again a bit later.", "ru": "Слишком много запросов. Повторите чуть позже.", "cs": "Příliš mnoho požadavků. Zkuste to o něco později.", "pl": "Zbyt wiele żądań. Spróbuj ponownie nieco później.", "de": "Zu viele Anfragen. Versuchen Sie es etwas später erneut."},
  "errors.loginThrottled": {"en": "Too many failed sign-in attempts. Try again in {wait}.", "ru": "Слишком много неудачных попыток входа. Повторите через {wait}.", "cs": "Příliš mnoho neúspěšných pokusů o přihlášení. Zkuste to znovu za {wait}.", "pl": "Zbyt wiele nieudanych prób logowania. Spróbuj ponownie za {wait}.", "de": "Zu viele fehlgeschlagene Anmeldeversuche. Versuchen Sie es in {wait} erneut."},
  "errors.loginThrottledLater": {"en": "Too many failed sign-in attempts. Try again a bit later.", "ru": "Слишком много неудачных попыток входа. Повторите чуть позже.", "cs": "Příliš mnoho neúspěšných pokusů o přihlášení. Zkuste to o něco později.", "pl": "Zbyt wiele nieudanych prób logowania. Spróbuj ponownie nieco później.", "de": "Zu viele fehlgeschlagene Anmeldeversuche. Versuchen Sie es etwas später erneut."},
  "errors.notFound": {"en": "Not found.", "ru": "Не найдено.", "cs": "Nenalezeno.", "pl": "Nie znaleziono.", "de": "Nicht gefunden."},
  "errors.noConnection": {"en": "No connection to the server. Check the internet and try again.", "ru": "Нет связи с сервером. Проверьте интернет и попробуйте ещё раз.", "cs": "Není spojení se serverem. Zkontrolujte internet a zkuste to znovu.", "pl": "Brak połączenia z serwerem. Sprawdź internet i spróbuj ponownie.", "de": "Keine Verbindung zum Server. Prüfen Sie das Internet und versuchen Sie es erneut."},
  "errors.methodNotAllowed": {"en": "This action is not supported.", "ru": "Это действие не поддерживается.", "cs": "Tato akce není podporována.", "pl": "Ta akcja nie jest obsługiwana.", "de": "Diese Aktion wird nicht unterstützt."},
  "errors.subscriptionRequired": {"en": "This action is unavailable until a subscription is activated. Your data is kept.", "ru": "Это действие недоступно до подключения подписки. Ваши данные сохранены.", "cs": "Tato akce není dostupná do aktivace předplatného. Vaše data zůstávají uložena.", "pl": "Ta akcja jest niedostępna do czasu aktywacji subskrypcji. Twoje dane są zachowane.", "de": "Diese Aktion ist bis zur Aktivierung eines Abonnements nicht verfügbar. Ihre Daten bleiben erhalten."},
  "errors.employeeLimit": {"en": "Your plan allows no more employees. Choose a bigger plan on the Subscription page.", "ru": "Тариф не позволяет добавить ещё сотрудника. Выберите тариф побольше на странице «Подписка».", "cs": "Váš tarif už nedovoluje dalšího zaměstnance. Vyberte větší tarif na stránce Předplatné.", "pl": "Twój plan nie pozwala na kolejnego pracownika. Wybierz większy plan na stronie Subskrypcja.", "de": "Ihr Tarif erlaubt keine weiteren Mitarbeiter. Wählen Sie auf der Seite Abonnement einen größeren Tarif."},
  "errors.planTooSmallForStaff": {"en": "This plan allows fewer employees than the salon has now. Choose a bigger plan or deactivate employees first.", "ru": "Этот тариф допускает меньше сотрудников, чем сейчас в салоне. Выберите тариф побольше или сначала отключите сотрудников.", "cs": "Tento tarif dovoluje méně zaměstnanců, než má salon teď. Vyberte větší tarif nebo nejdřív zaměstnance deaktivujte.", "pl": "Ten plan pozwala na mniej pracowników, niż salon ma teraz. Wybierz większy plan lub najpierw dezaktywuj pracowników.", "de": "Dieser Tarif erlaubt weniger Mitarbeiter, als der Salon jetzt hat. Wählen Sie einen größeren Tarif oder deaktivieren Sie zuerst Mitarbeiter."},
  "errors.planIntervalChange": {"en": "Monthly and yearly billing cannot be switched in place.", "ru": "Помесячную и годовую оплату нельзя поменять на месте.", "cs": "Měsíční a roční platbu nelze přepnout za běhu.", "pl": "Płatności miesięcznej i rocznej nie można zmienić w trakcie.", "de": "Monatliche und jährliche Abrechnung lassen sich nicht direkt wechseln."},
  "errors.visitLimit": {"en": "The monthly limit of {limit} visits has been reached. Cancelled visits do not count.", "ru": "Достигнут месячный лимит: {limit} визитов. Отменённые визиты не учитываются.", "cs": "Byl dosažen měsíční limit {limit} návštěv. Zrušené návštěvy se nepočítají.", "pl": "Osiągnięto miesięczny limit {limit} wizyt. Anulowane wizyty nie są wliczane.", "de": "Das monatliche Limit von {limit} Terminen wurde erreicht. Stornierte Termine werden nicht mitgezählt."},
  "time.seconds": {"en": "{n} s", "ru": "{n} с", "cs": "{n} s", "pl": "{n} s", "de": "{n} s"},
  "time.minutes": {"en": "{n} min", "ru": "{n} мин", "cs": "{n} min", "pl": "{n} min", "de": "{n} Min."},
  "validation.code.missing": {"en": "Required field", "ru": "Обязательное поле", "cs": "Povinné pole", "pl": "Pole wymagane", "de": "Pflichtfeld"},
  "validation.code.empty": {"en": "This field can't be empty", "ru": "Поле не может быть пустым", "cs": "Pole nesmí být prázdné", "pl": "Pole nie może być puste", "de": "Das Feld darf nicht leer sein"},
  "validation.code.string_too_short": {"en": "At least {min_length} characters", "ru": "Минимальная длина — {min_length}", "cs": "Minimální délka je {min_length}", "pl": "Minimalna długość: {min_length}", "de": "Mindestens {min_length} Zeichen"},
  "validation.code.string_too_long": {"en": "At most {max_length} characters", "ru": "Максимальная длина — {max_length}", "cs": "Maximální délka je {max_length}", "pl": "Maksymalna długość: {max_length}", "de": "Höchstens {max_length} Zeichen"},
  "validation.code.webhook_url_invalid": {"en": "The webhook URL must be a public https:// address", "ru": "Адрес вебхука должен быть публичным https://", "cs": "Adresa webhooku musí být veřejná https://", "pl": "Adres webhooka musi być publicznym https://", "de": "Die Webhook-Adresse muss eine öffentliche https://-Adresse sein"},
  "salonApi.title": {"en": "API and webhooks", "ru": "API и вебхуки", "cs": "API a webhooky", "pl": "API i webhooki", "de": "API und Webhooks"},
  "salonApi.hint": {"en": "Connect other apps: a key reads your clients, visits and services (read only, header X-Api-Key, /integrations/v1); a webhook gets visit created, changed and cancelled, signed with its secret.", "ru": "Подключение других приложений: ключ читает клиентов, визиты и услуги (только чтение, заголовок X-Api-Key, /integrations/v1); вебхук получает «визит создан, изменён, отменён» с подписью своим секретом.", "cs": "Propojení s dalšími aplikacemi: klíč čte klienty, návštěvy a služby (jen čtení, hlavička X-Api-Key, /integrations/v1); webhook dostává vytvoření, změnu a zrušení návštěvy, podepsané svým tajemstvím.", "pl": "Połączenie z innymi aplikacjami: klucz odczytuje klientów, wizyty i usługi (tylko odczyt, nagłówek X-Api-Key, /integrations/v1); webhook otrzymuje utworzenie, zmianę i odwołanie wizyty, podpisane swoim sekretem.", "de": "Andere Apps anbinden: ein Schlüssel liest Kunden, Termine und Leistungen (nur lesen, Header X-Api-Key, /integrations/v1); ein Webhook erhält Termin erstellt, geändert und storniert, signiert mit seinem Geheimnis."},
  "salonApi.keys": {"en": "API keys", "ru": "Ключи API", "cs": "Klíče API", "pl": "Klucze API", "de": "API-Schlüssel"},
  "salonApi.keyName": {"en": "Key name", "ru": "Название ключа", "cs": "Název klíče", "pl": "Nazwa klucza", "de": "Name des Schlüssels"},
  "salonApi.issue": {"en": "Issue key", "ru": "Выпустить ключ", "cs": "Vydat klíč", "pl": "Wydaj klucz", "de": "Schlüssel erstellen"},
  "salonApi.keyOnce": {"en": "Copy it now - the key is shown only once:", "ru": "Скопируйте сейчас — ключ показывается один раз:", "cs": "Zkopírujte si ho teď – klíč se zobrazí jen jednou:", "pl": "Skopiuj teraz – klucz jest pokazywany tylko raz:", "de": "Jetzt kopieren – der Schlüssel wird nur einmal angezeigt:"},
  "salonApi.revoke": {"en": "Revoke", "ru": "Отозвать", "cs": "Zrušit", "pl": "Unieważnij", "de": "Widerrufen"},
  "salonApi.confirmRevoke": {"en": "Revoke the key {name}? Apps using it lose access at once.", "ru": "Отозвать ключ {name}? Приложения с ним сразу потеряют доступ.", "cs": "Zrušit klíč {name}? Aplikace, které ho používají, ihned ztratí přístup.", "pl": "Unieważnić klucz {name}? Aplikacje, które go używają, od razu stracą dostęp.", "de": "Schlüssel {name} widerrufen? Apps, die ihn nutzen, verlieren sofort den Zugriff."},
  "salonApi.webhooks": {"en": "Webhooks", "ru": "Вебхуки", "cs": "Webhooky", "pl": "Webhooki", "de": "Webhooks"},
  "salonApi.webhooksHint": {"en": "Body: event and visit id; header X-Xtrix-Signature = sha256 HMAC of \"timestamp.body\" with the secret.", "ru": "Тело: событие и номер визита; заголовок X-Xtrix-Signature = HMAC sha256 от «timestamp.body» секретом.", "cs": "Tělo: událost a číslo návštěvy; hlavička X-Xtrix-Signature = HMAC sha256 z „timestamp.body“ tajemstvím.", "pl": "Treść: zdarzenie i numer wizyty; nagłówek X-Xtrix-Signature = HMAC sha256 z „timestamp.body” sekretem.", "de": "Inhalt: Ereignis und Terminnummer; Header X-Xtrix-Signature = HMAC sha256 von „timestamp.body“ mit dem Geheimnis."},
  "salonApi.webhookUrl": {"en": "Webhook URL", "ru": "Адрес вебхука", "cs": "Adresa webhooku", "pl": "Adres webhooka", "de": "Webhook-Adresse"},
  "salonApi.addWebhook": {"en": "Add webhook", "ru": "Добавить вебхук", "cs": "Přidat webhook", "pl": "Dodaj webhook", "de": "Webhook hinzufügen"},
  "salonApi.secretOnce": {"en": "Signing secret - shown only once:", "ru": "Секрет подписи — показывается один раз:", "cs": "Tajemství pro podpis – zobrazí se jen jednou:", "pl": "Sekret podpisu – pokazywany tylko raz:", "de": "Signatur-Geheimnis – wird nur einmal angezeigt:"},
  "salonApi.remove": {"en": "Remove", "ru": "Удалить", "cs": "Odstranit", "pl": "Usuń", "de": "Entfernen"},
  "salonApi.confirmRemove": {"en": "Remove the webhook {url}?", "ru": "Удалить вебхук {url}?", "cs": "Odstranit webhook {url}?", "pl": "Usunąć webhook {url}?", "de": "Webhook {url} entfernen?"},
  "salonApi.failed": {"en": "Could not save", "ru": "Не удалось сохранить", "cs": "Nepodařilo se uložit", "pl": "Nie udało się zapisać", "de": "Konnte nicht gespeichert werden"},
  "validation.code.iban_invalid": {"en": "This is not a valid IBAN", "ru": "Это не похоже на правильный IBAN", "cs": "Toto není platný IBAN", "pl": "To nie jest poprawny IBAN", "de": "Das ist keine gültige IBAN"},
  "bankQr.title": {"en": "QR payment by bank transfer", "ru": "QR-оплата переводом", "cs": "QR platba převodem", "pl": "Płatność QR przelewem", "de": "QR-Zahlung per Überweisung"},
  "bankQr.hint": {"en": "Guests see a QR code with the amount and the visit number (variable symbol) in Manage booking and in the reminder email. Money goes straight to your account; Xtrix does not check whether it came.", "ru": "Гости видят QR-код с суммой и номером визита (вариабельный символ) в «Управлении записью» и в письме-напоминании. Деньги идут прямо на ваш счёт, Xtrix не проверяет, пришли ли они.", "cs": "Hosté uvidí QR kód s částkou a číslem návštěvy (variabilní symbol) ve správě rezervace a v připomínce e-mailem. Peníze jdou přímo na váš účet, Xtrix nekontroluje, zda dorazily.", "pl": "Goście zobaczą kod QR z kwotą i numerem wizyty (symbol zmienny) w zarządzaniu rezerwacją i w e-mailu z przypomnieniem. Pieniądze trafiają prosto na Twoje konto, Xtrix nie sprawdza, czy dotarły.", "de": "Gäste sehen einen QR-Code mit Betrag und Terminnummer (variables Symbol) in der Buchungsverwaltung und in der Erinnerungs-E-Mail. Das Geld geht direkt auf Ihr Konto, Xtrix prüft nicht, ob es angekommen ist."},
  "bankQr.iban": {"en": "IBAN", "ru": "IBAN", "cs": "IBAN", "pl": "IBAN", "de": "IBAN"},
  "bankQr.currencyNote": {"en": "The QR code works for visits in CZK and EUR. Leave the field empty to turn it off.", "ru": "QR-код работает для визитов в CZK и EUR. Пустое поле — выключено.", "cs": "QR kód funguje pro návštěvy v CZK a EUR. Prázdné pole ho vypne.", "pl": "Kod QR działa dla wizyt w CZK i EUR. Puste pole go wyłącza.", "de": "Der QR-Code funktioniert für Termine in CZK und EUR. Leeres Feld schaltet ihn aus."},
  "bankQr.save": {"en": "Save IBAN", "ru": "Сохранить IBAN", "cs": "Uložit IBAN", "pl": "Zapisz IBAN", "de": "IBAN speichern"},
  "bankQr.saved": {"en": "Saved", "ru": "Сохранено", "cs": "Uloženo", "pl": "Zapisano", "de": "Gespeichert"},
  "bankQr.failed": {"en": "Could not save the IBAN", "ru": "Не удалось сохранить IBAN", "cs": "IBAN se nepodařilo uložit", "pl": "Nie udało się zapisać IBAN", "de": "IBAN konnte nicht gespeichert werden"},
  "bankQr.payTitle": {"en": "Pay by bank transfer", "ru": "Оплата переводом", "cs": "Platba převodem", "pl": "Płatność przelewem", "de": "Zahlung per Überweisung"},
  "bankQr.payHint": {"en": "Scan the code in your bank app, or type the details in.", "ru": "Отсканируйте код в приложении банка или введите реквизиты вручную.", "cs": "Naskenujte kód v aplikaci banky, nebo zadejte údaje ručně.", "pl": "Zeskanuj kod w aplikacji banku lub wpisz dane ręcznie.", "de": "Scannen Sie den Code in Ihrer Banking-App oder geben Sie die Daten ein."},
  "bankQr.qrAlt": {"en": "QR code for the bank transfer", "ru": "QR-код для перевода", "cs": "QR kód pro platbu převodem", "pl": "Kod QR do przelewu", "de": "QR-Code für die Überweisung"},
  "bankQr.account": {"en": "Account", "ru": "Счёт", "cs": "Účet", "pl": "Konto", "de": "Konto"},
  "bankQr.amount": {"en": "Amount", "ru": "Сумма", "cs": "Částka", "pl": "Kwota", "de": "Betrag"},
  "bankQr.variableSymbol": {"en": "Variable symbol", "ru": "Вариабильный символ", "cs": "Variabilní symbol", "pl": "Symbol zmienny", "de": "Variables Symbol"},
  "bankQr.reference": {"en": "Reference", "ru": "Назначение платежа", "cs": "Zpráva pro příjemce", "pl": "Tytuł przelewu", "de": "Verwendungszweck"},
  "validation.code.greater_than_equal": {"en": "Must be at least {ge}", "ru": "Должно быть не меньше {ge}", "cs": "Musí být alespoň {ge}", "pl": "Wartość musi wynosić co najmniej {ge}", "de": "Muss mindestens {ge} betragen"},
  "validation.code.greater_than": {"en": "Must be more than {gt}", "ru": "Должно быть больше {gt}", "cs": "Musí být větší než {gt}", "pl": "Wartość musi być większa niż {gt}", "de": "Muss größer als {gt} sein"},
  "validation.code.less_than_equal": {"en": "Must be at most {le}", "ru": "Должно быть не больше {le}", "cs": "Musí být nejvýše {le}", "pl": "Wartość musi wynosić najwyżej {le}", "de": "Darf höchstens {le} betragen"},
  "validation.code.less_than": {"en": "Must be less than {lt}", "ru": "Должно быть меньше {lt}", "cs": "Musí být menší než {lt}", "pl": "Wartość musi być mniejsza niż {lt}", "de": "Muss kleiner als {lt} sein"},
  "validation.code.number": {"en": "Enter a number", "ru": "Введите число", "cs": "Zadejte číslo", "pl": "Wpisz liczbę", "de": "Geben Sie eine Zahl ein"},
  "validation.code.date": {"en": "Enter a valid date", "ru": "Введите корректную дату", "cs": "Zadejte platné datum", "pl": "Wpisz prawidłową datę", "de": "Geben Sie ein gültiges Datum ein"},
  "validation.code.date_out_of_range": {"en": "Date must be between {min} and {max}", "ru": "Дата должна быть между {min} и {max}", "cs": "Datum musí být mezi {min} a {max}", "pl": "Data musi być między {min} a {max}", "de": "Das Datum muss zwischen {min} und {max} liegen"},
  "validation.code.invalid_time_range": {"en": "The end must be after the start and the visit no longer than 24 hours", "ru": "Конец должен быть позже начала, а визит не длиннее 24 часов", "cs": "Konec musí být po začátku a návštěva nejdéle 24 hodin", "pl": "Koniec musi być po początku, a wizyta nie może trwać dłużej niż 24 godziny", "de": "Das Ende muss nach dem Beginn liegen und der Termin darf höchstens 24 Stunden dauern"},
  "validation.code.end_before_start": {"en": "The end date can't be before the start date", "ru": "Дата окончания не может быть раньше даты начала", "cs": "Datum konce nemůže být před datem začátku", "pl": "Data zakończenia nie może być przed datą rozpoczęcia", "de": "Das Enddatum darf nicht vor dem Startdatum liegen"},
  "validation.code.weak_password": {"en": "Password is too weak: use 8+ characters with upper and lower case letters, a digit and a symbol", "ru": "Слабый пароль: нужно от 8 символов, заглавные и строчные буквы, цифра и спецсимвол", "cs": "Slabé heslo: alespoň 8 znaků, velká i malá písmena, číslice a speciální znak", "pl": "Hasło jest zbyt słabe: co najmniej 8 znaków, wielkie i małe litery, cyfra i znak specjalny", "de": "Passwort zu schwach: mindestens 8 Zeichen, Groß- und Kleinbuchstaben, eine Ziffer und ein Sonderzeichen"},
  "validation.code.invalid_phone": {"en": "Invalid phone number, use the international format like +420123456789", "ru": "Неверный номер телефона, используйте международный формат, например +420123456789", "cs": "Neplatné telefonní číslo, použijte mezinárodní formát, např. +420123456789", "pl": "Nieprawidłowy numer telefonu, użyj formatu międzynarodowego, np. +420123456789", "de": "Ungültige Telefonnummer, verwenden Sie das internationale Format, z. B. +420123456789"},
  "validation.code.invalid_email": {"en": "Invalid email address", "ru": "Неверный адрес email", "cs": "Neplatná e-mailová adresa", "pl": "Nieprawidłowy adres e-mail", "de": "Ungültige E-Mail-Adresse"},
  "validation.code.reserved_email_domain": {"en": "This email domain is reserved and cannot receive mail. Use a real address.", "ru": "Этот почтовый домен зарезервирован и не принимает письма. Укажите настоящий адрес.", "cs": "Tato e-mailová doména je vyhrazená a nepřijímá poštu. Zadejte skutečnou adresu.", "pl": "Ta domena e-mail jest zarezerwowana i nie przyjmuje poczty. Podaj prawdziwy adres.", "de": "Diese E-Mail-Domain ist reserviert und empfängt keine E-Mails. Geben Sie eine echte Adresse ein."},
  "validation.code.invalid_birth_date": {"en": "Invalid date of birth", "ru": "Неверная дата рождения", "cs": "Neplatné datum narození", "pl": "Nieprawidłowa data urodzenia", "de": "Ungültiges Geburtsdatum"},
  "validation.code.invalid_currency": {"en": "Unknown currency, use an ISO code like EUR or CZK", "ru": "Неизвестная валюта, используйте ISO-код, например EUR или CZK", "cs": "Neznámá měna, použijte kód ISO, např. EUR nebo CZK", "pl": "Nieznana waluta, użyj kodu ISO, np. EUR lub CZK", "de": "Unbekannte Währung, verwenden Sie einen ISO-Code, z. B. EUR oder CZK"},
  "validation.code.invalid_timezone": {"en": "Unknown time zone", "ru": "Неизвестный часовой пояс", "cs": "Neznámé časové pásmo", "pl": "Nieznana strefa czasowa", "de": "Unbekannte Zeitzone"},
  "validation.code.invalid_choice": {"en": "Choose one of: {allowed}", "ru": "Выберите одно из: {allowed}", "cs": "Vyberte jednu z možností: {allowed}", "pl": "Wybierz jedną z opcji: {allowed}", "de": "Wählen Sie eine der Optionen: {allowed}"},
  "validation.code.payment_method_required": {"en": "Choose a payment method for a completed paid visit", "ru": "Выберите способ оплаты для завершённого платного визита", "cs": "U dokončené placené návštěvy vyberte způsob platby", "pl": "Dla zakończonej płatnej wizyty wybierz metodę płatności", "de": "Wählen Sie für einen abgeschlossenen kostenpflichtigen Termin eine Zahlungsart"},
  "validation.code.string_type": {"en": "Enter text", "ru": "Введите текст", "cs": "Zadejte text", "pl": "Wpisz tekst", "de": "Geben Sie einen Text ein"},
  "validation.code.bool": {"en": "Choose yes or no", "ru": "Выберите да или нет", "cs": "Vyberte ano nebo ne", "pl": "Wybierz tak lub nie", "de": "Wählen Sie Ja oder Nein"},
  "field.full_name": {"en": "Name", "ru": "Имя", "cs": "Jméno", "pl": "Imię i nazwisko", "de": "Name"},
  "field.name": {"en": "Name", "ru": "Название", "cs": "Název", "pl": "Nazwa", "de": "Bezeichnung"},
  "field.email": {"en": "Email", "ru": "Email", "cs": "E-mail", "pl": "E-mail", "de": "E-Mail"},
  "field.phone": {"en": "Phone", "ru": "Телефон", "cs": "Telefon", "pl": "Telefon", "de": "Telefon"},
  "field.password": {"en": "Password", "ru": "Пароль", "cs": "Heslo", "pl": "Hasło", "de": "Passwort"},
  "field.birth_date": {"en": "Date of birth", "ru": "Дата рождения", "cs": "Datum narození", "pl": "Data urodzenia", "de": "Geburtsdatum"},
  "field.date_start": {"en": "Start", "ru": "Начало", "cs": "Začátek", "pl": "Początek", "de": "Beginn"},
  "field.date_end": {"en": "End", "ru": "Конец", "cs": "Konec", "pl": "Koniec", "de": "Ende"},
  "field.price": {"en": "Price", "ru": "Цена", "cs": "Cena", "pl": "Cena", "de": "Preis"},
  "field.amount": {"en": "Amount", "ru": "Сумма", "cs": "Částka", "pl": "Kwota", "de": "Betrag"},
  "field.quantity": {"en": "Quantity", "ru": "Количество", "cs": "Množství", "pl": "Ilość", "de": "Menge"},
  "field.base_salary": {"en": "Base salary", "ru": "Оклад", "cs": "Základní mzda", "pl": "Wynagrodzenie podstawowe", "de": "Grundgehalt"},
  "field.commission_rate": {"en": "Commission", "ru": "Комиссия", "cs": "Provize", "pl": "Prowizja", "de": "Provision"},
  "field.currency": {"en": "Currency", "ru": "Валюта", "cs": "Měna", "pl": "Waluta", "de": "Währung"},
  "field.duration_minutes": {"en": "Duration", "ru": "Длительность", "cs": "Délka", "pl": "Czas trwania", "de": "Dauer"},
  "field.unit": {"en": "Unit", "ru": "Единица", "cs": "Jednotka", "pl": "Jednostka", "de": "Einheit"},
  "validation.price": {"en": "Price must be zero or greater", "ru": "Цена должна быть не меньше нуля", "cs": "Cena musí být nezáporná", "pl": "Cena nie może być ujemna", "de": "Der Preis darf nicht negativ sein"},
  "validation.salary": {"en": "Salary must be between 0 and 100000000", "ru": "Зарплата должна быть от 0 до 100000000", "cs": "Mzda musí být v rozmezí 0 až 100000000", "pl": "Wynagrodzenie musi mieścić się w zakresie od 0 do 100000000", "de": "Das Gehalt muss zwischen 0 und 100000000 liegen"},
  "validation.commission": {"en": "Commission must be between 0 and 100", "ru": "Комиссия должна быть от 0 до 100", "cs": "Provize musí být v rozmezí 0 až 100", "pl": "Prowizja musi mieścić się w zakresie od 0 do 100", "de": "Die Provision muss zwischen 0 und 100 liegen"},
  "validation.localTime": {"en": "This local time does not exist. Choose another time.", "ru": "Такого местного времени не существует. Выберите другое время.", "cs": "Tento místní čas neexistuje. Vyberte jiný čas.", "pl": "Ta godzina lokalna nie istnieje. Wybierz inną.", "de": "Diese Ortszeit existiert nicht. Wählen Sie eine andere Zeit."},
  "validation.visitEnd": {"en": "End time must be after start time", "ru": "Конец визита должен быть позже начала", "cs": "Čas konce musí být pozdější než čas začátku", "pl": "Godzina zakończenia musi być późniejsza niż godzina rozpoczęcia", "de": "Die Endzeit muss nach der Startzeit liegen"},
  "visits.savedLoyaltyWarning": {"en": "Visit saved. Loyalty points could not be applied. Check the balance before trying again from the saved visit.", "ru": "Визит сохранён, но списать бонусы не удалось. Проверьте баланс перед повторной попыткой в сохранённом визите.", "cs": "Návštěva byla uložena, ale věrnostní body se nepodařilo uplatnit. Před dalším pokusem v uložené návštěvě zkontrolujte zůstatek.", "pl": "Wizyta została zapisana, ale nie udało się naliczyć punktów lojalnościowych. Przed kolejną próbą w zapisanej wizycie sprawdź saldo.", "de": "Der Termin wurde gespeichert, aber die Treuepunkte konnten nicht angewendet werden. Prüfen Sie vor einem erneuten Versuch im gespeicherten Termin den Kontostand."},

  "pagination.previous": {"en": "Previous", "ru": "Назад", "cs": "Předchozí", "pl": "Poprzednia", "de": "Zurück"},
  "pagination.next": {"en": "Next", "ru": "Далее", "cs": "Další", "pl": "Następna", "de": "Weiter"},
  "pagination.range": {"en": "Showing {start}–{end} of {total} results", "ru": "Показано {start}–{end} из {total}", "cs": "Zobrazeno {start}–{end} z {total} záznamů", "pl": "Wyświetlono {start}–{end} z {total} wyników", "de": "{start}–{end} von {total} Ergebnissen"},
  "pagination.perPage": {"en": "Per page:", "ru": "На странице:", "cs": "Na stránku:", "pl": "Na stronę:", "de": "Pro Seite:"},
  "pagination.label": {"en": "Pagination", "ru": "Страницы", "cs": "Stránkování", "pl": "Paginacja", "de": "Seitennavigation"},

  "clientForm.fullName": {"en": "Full Name", "ru": "Полное имя", "cs": "Jméno a příjmení", "pl": "Imię i nazwisko", "de": "Vor- und Nachname"},
  "clientForm.birthDate": {"en": "Date of Birth", "ru": "Дата рождения", "cs": "Datum narození", "pl": "Data urodzenia", "de": "Geburtsdatum"},
  "clientForm.gender": {"en": "Gender", "ru": "Пол", "cs": "Pohlaví", "pl": "Płeć", "de": "Geschlecht"},
  "clientForm.select": {"en": "Select...", "ru": "Выберите...", "cs": "Vyberte...", "pl": "Wybierz...", "de": "Auswählen..."},
  "clientForm.phoneHint": {"en": "Enter phone number in international format (e.g., +420 123 456 789)", "ru": "Введите телефон в международном формате (например, +420 123 456 789)", "cs": "Zadejte telefon v mezinárodním formátu (např. +420 123 456 789)", "pl": "Podaj numer telefonu w formacie międzynarodowym (np. +420 123 456 789)", "de": "Geben Sie die Telefonnummer im internationalen Format ein (z. B. +420 123 456 789)"},
  "clientForm.emailHint": {"en": "Enter a valid email address", "ru": "Введите корректный email", "cs": "Zadejte platnou e-mailovou adresu", "pl": "Podaj prawidłowy adres e-mail", "de": "Geben Sie eine gültige E-Mail-Adresse ein"},
  "clientForm.pregnancy": {"en": "Pregnancy", "ru": "Беременность", "cs": "Těhotenství", "pl": "Ciąża", "de": "Schwangerschaft"},
  "clientForm.personalNotes": {"en": "Personal Notes", "ru": "Личные заметки", "cs": "Osobní poznámky", "pl": "Notatki osobiste", "de": "Persönliche Notizen"},
  "clientForm.personalNotesPlaceholder": {"en": "e.g., doesn't like loud sounds, prefers silence", "ru": "Например, не любит громкие звуки, предпочитает тишину", "cs": "Např. nemá rád hlasité zvuky, dává přednost tichu", "pl": "Np. nie lubi głośnych dźwięków, woli ciszę", "de": "Z. B. mag keine lauten Geräusche, bevorzugt Ruhe"},
  "clientForm.create": {"en": "Create Client", "ru": "Создать клиента", "cs": "Vytvořit klienta", "pl": "Utwórz klienta", "de": "Kunden anlegen"},
  "clientForm.update": {"en": "Update Client", "ru": "Сохранить клиента", "cs": "Uložit klienta", "pl": "Zapisz klienta", "de": "Kunden speichern"},
  "clientForm.nameRequired": {"en": "Full Name is required", "ru": "Укажите полное имя", "cs": "Zadejte jméno a příjmení", "pl": "Podaj imię i nazwisko", "de": "Geben Sie Vor- und Nachnamen ein"},
  "clientForm.invalidEmail": {"en": "Invalid email format", "ru": "Неверный формат email", "cs": "Neplatná e-mailová adresa", "pl": "Nieprawidłowy adres e-mail", "de": "Ungültige E-Mail-Adresse"},
  "clientForm.invalidPhone": {"en": "Invalid phone number format", "ru": "Неверный формат телефона", "cs": "Neplatné telefonní číslo", "pl": "Nieprawidłowy numer telefonu", "de": "Ungültige Telefonnummer"},
  "clientForm.saveError": {"en": "Failed to save client", "ru": "Не удалось сохранить клиента", "cs": "Klienta se nepodařilo uložit", "pl": "Nie udało się zapisać klienta", "de": "Der Kunde konnte nicht gespeichert werden"},
  "business.title": {"en": "My Business", "ru": "Мой бизнес", "cs": "Můj podnik", "pl": "Moja firma", "de": "Mein Unternehmen"},
  "business.create": {"en": "Create Business", "ru": "Создать бизнес", "cs": "Vytvořit podnik", "pl": "Utwórz firmę", "de": "Unternehmen anlegen"},
  "business.edit": {"en": "Edit Business", "ru": "Редактировать бизнес", "cs": "Upravit podnik", "pl": "Edytuj firmę", "de": "Unternehmen bearbeiten"},
  "business.update": {"en": "Update Business", "ru": "Сохранить бизнес", "cs": "Uložit podnik", "pl": "Zapisz firmę", "de": "Unternehmen speichern"},
  "business.name": {"en": "Business Name", "ru": "Название бизнеса", "cs": "Název podniku", "pl": "Nazwa firmy", "de": "Name des Unternehmens"},
  "business.type": {"en": "Business Type", "ru": "Тип бизнеса", "cs": "Typ podniku", "pl": "Typ firmy", "de": "Art des Unternehmens"},
  "business.address": {"en": "Address", "ru": "Адрес", "cs": "Adresa", "pl": "Adres", "de": "Adresse"},
  "business.description": {"en": "Description", "ru": "Описание", "cs": "Popis", "pl": "Opis", "de": "Beschreibung"},
  "business.currency": {"en": "Currency", "ru": "Валюта", "cs": "Měna", "pl": "Waluta", "de": "Währung"},
  "business.empty": {"en": "You don't have a business yet.", "ru": "У вас пока нет бизнеса.", "cs": "Zatím nemáte žádný podnik.", "pl": "Nie masz jeszcze żadnej firmy.", "de": "Sie haben noch kein Unternehmen."},
  "business.namePlaceholder": {"en": "e.g., My Beauty Salon", "ru": "Например, мой салон красоты", "cs": "Např. můj kosmetický salon", "pl": "Np. mój salon kosmetyczny", "de": "Z. B. mein Kosmetiksalon"},
  "business.addressPlaceholder": {"en": "Business address", "ru": "Адрес бизнеса", "cs": "Adresa podniku", "pl": "Adres firmy", "de": "Adresse des Unternehmens"},
  "business.descriptionPlaceholder": {"en": "Business description", "ru": "Описание бизнеса", "cs": "Popis podniku", "pl": "Opis firmy", "de": "Beschreibung des Unternehmens"},
  "business.saveError": {"en": "Failed to save business", "ru": "Не удалось сохранить бизнес", "cs": "Podnik se nepodařilo uložit", "pl": "Nie udało się zapisać firmy", "de": "Das Unternehmen konnte nicht gespeichert werden"},
  "business.assistant": {"en": "Assistant", "ru": "Помощник", "cs": "Asistent", "pl": "Asystent", "de": "Assistent"},
  "business.assistantHint": {"en": "The assistant in the app goes by this name. Leave it empty for the default name in each user's language.", "ru": "Так помощника зовут в приложении. Оставьте пустым — будет имя по умолчанию на языке каждого пользователя.", "cs": "Takto se asistent v aplikaci jmenuje. Když pole necháte prázdné, použije se výchozí jméno v jazyce každého uživatele.", "pl": "Tak asystent nazywa się w aplikacji. Jeśli zostawisz pole puste, zostanie użyte domyślne imię w języku każdego użytkownika.", "de": "So heißt der Assistent in der App. Wenn Sie das Feld leer lassen, wird der Standardname in der Sprache des jeweiligen Nutzers verwendet."},
  "business.assistantName": {"en": "Assistant name", "ru": "Имя помощника", "cs": "Jméno asistenta", "pl": "Imię asystenta", "de": "Name des Assistenten"},
  "business.assistantGender": {"en": "Gender in phrases", "ru": "Род в фразах", "cs": "Rod ve větách", "pl": "Rodzaj gramatyczny w zdaniach", "de": "Grammatisches Geschlecht in Sätzen"},
  "business.assistantGender.female": {"en": "Female (she)", "ru": "Женский (записала)", "cs": "Ženský (zapsala)", "pl": "Żeński (zapisała)", "de": "Weiblich (sie)"},
  "business.assistantGender.male": {"en": "Male (he)", "ru": "Мужской (записал)", "cs": "Mužský (zapsal)", "pl": "Męski (zapisał)", "de": "Männlich (er)"},
  "business.assistantGender.neuter": {"en": "Neuter (it)", "ru": "Средний (записало)", "cs": "Střední (zapsalo)", "pl": "Nijaki (zapisało)", "de": "Neutral (es)"},
  "business.assistantDefault": {"en": "default", "ru": "по умолчанию", "cs": "výchozí", "pl": "domyślne", "de": "Standard"},
  "business.assistantNameTooLong": {"en": "Up to 30 characters", "ru": "Не больше 30 символов", "cs": "Nejvýše 30 znaků", "pl": "Maksymalnie 30 znaków", "de": "Höchstens 30 Zeichen"},
  "business.assistantNameInvalid": {"en": "No line breaks or special characters", "ru": "Без переносов строк и спецсимволов", "cs": "Bez zalomení řádků a speciálních znaků", "pl": "Bez złamań wiersza i znaków specjalnych", "de": "Keine Zeilenumbrüche oder Sonderzeichen"},
  "business.publicBooking.title": {"en": "Online booking link", "ru": "Ссылка на онлайн-запись", "cs": "Odkaz na online rezervaci", "pl": "Link do rezerwacji online", "de": "Link zur Online-Buchung"},
  "business.publicBooking.description": {"en": "Share this link with clients so they can book without an account.", "ru": "Поделитесь ссылкой с клиентами — они смогут записаться без аккаунта.", "cs": "Sdílejte odkaz s klienty — mohou se rezervovat bez účtu.", "pl": "Udostępnij ten link klientom — mogą rezerwować bez konta.", "de": "Teilen Sie diesen Link mit Ihren Kunden – sie können ohne Konto buchen."},
  "business.publicBooking.enabled": {"en": "Online booking is on", "ru": "Онлайн-запись включена", "cs": "Online rezervace je zapnutá", "pl": "Rezerwacja online jest włączona", "de": "Die Online-Buchung ist aktiviert"},
  "business.publicBooking.disabled": {"en": "Online booking is off", "ru": "Онлайн-запись выключена", "cs": "Online rezervace je vypnutá", "pl": "Rezerwacja online jest wyłączona", "de": "Die Online-Buchung ist deaktiviert"},
  "business.publicBooking.enable": {"en": "Turn on booking", "ru": "Включить запись", "cs": "Zapnout rezervace", "pl": "Włącz rezerwacje", "de": "Buchung aktivieren"},
  "business.publicBooking.disable": {"en": "Turn off booking", "ru": "Выключить запись", "cs": "Vypnout rezervace", "pl": "Wyłącz rezerwacje", "de": "Buchung deaktivieren"},
  "business.publicBooking.saving": {"en": "Saving…", "ru": "Сохраняю…", "cs": "Ukládám…", "pl": "Zapisywanie…", "de": "Wird gespeichert …"},
  "business.publicBooking.saveError": {"en": "Couldn't change the booking link", "ru": "Не удалось изменить ссылку записи", "cs": "Odkaz rezervace se nepodařilo změnit", "pl": "Nie udało się zmienić linku do rezerwacji", "de": "Der Buchungslink konnte nicht geändert werden"},
  "business.publicBooking.link": {"en": "Public link", "ru": "Публичная ссылка", "cs": "Veřejný odkaz", "pl": "Link publiczny", "de": "Öffentlicher Link"},
  "business.publicBooking.copy": {"en": "Copy link", "ru": "Скопировать ссылку", "cs": "Kopírovat odkaz", "pl": "Kopiuj link", "de": "Link kopieren"},
  "business.publicBooking.copied": {"en": "Copied", "ru": "Скопировано", "cs": "Zkopírováno", "pl": "Skopiowano", "de": "Kopiert"},
  "business.publicBooking.copyError": {"en": "Couldn't copy — select the link and copy it manually", "ru": "Не удалось скопировать — выделите ссылку и скопируйте вручную", "cs": "Kopírování se nepodařilo — odkaz vyberte a zkopírujte ručně", "pl": "Nie udało się skopiować — zaznacz link i skopiuj ręcznie", "de": "Kopieren fehlgeschlagen – markieren Sie den Link und kopieren Sie ihn manuell"},
  "business.publicBooking.changeAddress": {"en": "Change address", "ru": "Изменить адрес", "cs": "Změnit adresu", "pl": "Zmień adres", "de": "Adresse ändern"},
  "business.publicBooking.address": {"en": "Link address", "ru": "Адрес ссылки", "cs": "Adresa odkazu", "pl": "Adres linku", "de": "Link-Adresse"},
  "business.publicBooking.addressHint": {"en": "3–64 Latin letters, digits and hyphens; accents, Cyrillic and spaces are converted.", "ru": "3–64 латинских буквы, цифры и дефисы; диакритика, кириллица и пробелы преобразуются.", "cs": "3–64 písmen latinky, číslic a pomlček; diakritika, azbuka a mezery se převedou.", "pl": "3–64 litery łacińskie, cyfry i myślniki; znaki diakrytyczne, cyrylica i spacje zostaną zamienione.", "de": "3–64 lateinische Buchstaben, Ziffern und Bindestriche; Akzente, Kyrillisch und Leerzeichen werden umgewandelt."},
  "business.publicBooking.addressWillBe": {"en": "The link will be:", "ru": "Ссылка будет такой:", "cs": "Odkaz bude:", "pl": "Link będzie:", "de": "Der Link lautet dann:"},
  "business.publicBooking.addressWarning": {"en": "The old link stops working right away: update QR codes, buttons on your website and posts that use it.", "ru": "Старая ссылка сразу перестанет работать: обновите QR-коды, кнопки на сайте и публикации, где она стоит.", "cs": "Starý odkaz okamžitě přestane fungovat: aktualizujte QR kódy, tlačítka na webu a příspěvky, kde je uveden.", "pl": "Stary link od razu przestanie działać: zaktualizuj kody QR, przyciski na stronie i posty, w których się znajduje.", "de": "Der alte Link funktioniert sofort nicht mehr: Aktualisieren Sie QR-Codes, Buttons auf Ihrer Website und Beiträge, die ihn verwenden."},
  "business.publicBooking.addressInvalid": {"en": "Use 3–64 Latin letters, digits and hyphens", "ru": "Нужно 3–64 латинских буквы, цифры и дефисы", "cs": "Použijte 3–64 písmen latinky, číslic a pomlček", "pl": "Użyj 3–64 liter łacińskich, cyfr i myślników", "de": "Verwenden Sie 3–64 lateinische Buchstaben, Ziffern und Bindestriche"},
  "business.publicBooking.addressTaken": {"en": "Another salon already uses this address", "ru": "Этот адрес уже занят другим салоном", "cs": "Tuto adresu už používá jiný salon", "pl": "Ten adres jest już używany przez inny salon", "de": "Diese Adresse nutzt bereits ein anderer Salon"},
  "business.publicBooking.saveAddress": {"en": "Save address", "ru": "Сохранить адрес", "cs": "Uložit adresu", "pl": "Zapisz adres", "de": "Adresse speichern"},
  "business.publicBooking.addressSaved": {"en": "Address changed", "ru": "Адрес изменён", "cs": "Adresa změněna", "pl": "Adres zmieniony", "de": "Adresse geändert"},
  "business.publicBooking.ready": {"en": "Ready to accept bookings", "ru": "Ссылка готова принимать записи", "cs": "Odkaz může přijímat rezervace", "pl": "Link może przyjmować rezerwacje", "de": "Der Link kann Buchungen annehmen"},
  "business.publicBooking.notReady": {"en": "Not ready for bookings yet", "ru": "Ссылка пока не готова к записи", "cs": "Odkaz zatím není připraven k rezervacím", "pl": "Link nie jest jeszcze gotowy na rezerwacje", "de": "Der Link ist noch nicht bereit für Buchungen"},
  "business.publicBooking.servicesReady": {"en": "There is a bookable service with a master", "ru": "Есть активная услуга с мастером", "cs": "Existuje aktivní služba se specialistou", "pl": "Istnieje aktywna usługa ze specjalistą", "de": "Es gibt eine aktive Leistung mit einem Spezialisten"},
  "business.publicBooking.servicesMissing": {"en": "No active service with a duration and a master", "ru": "Нет активной услуги с длительностью и мастером", "cs": "Chybí aktivní služba s délkou a specialistou", "pl": "Brak aktywnej usługi z czasem trwania i specjalistą", "de": "Keine aktive Leistung mit Dauer und Spezialist vorhanden"},
  "business.publicBooking.scheduleReady": {"en": "The master has working hours", "ru": "У мастера заполнен график", "cs": "Specialista má vyplněný rozvrh", "pl": "Specjalista ma uzupełniony grafik", "de": "Der Spezialist hat einen Arbeitsplan hinterlegt"},
  "business.publicBooking.scheduleMissing": {"en": "The master has no working hours", "ru": "У мастера нет рабочего графика", "cs": "Specialista nemá pracovní rozvrh", "pl": "Specjalista nie ma grafiku pracy", "de": "Der Spezialist hat keinen Arbeitsplan"},
  "business.publicBooking.freeFrom": {"en": "Guests can book from", "ru": "Гости могут записаться с", "cs": "Hosté se mohou objednat od", "pl": "Goście mogą się zapisać od", "de": "Gäste können buchen ab"},
  "business.publicBooking.noFreeTime": {"en": "No free time in the next 14 days — guests will see empty days. Check working hours, days off and how far ahead booking is open.", "ru": "В ближайшие 14 дней нет свободного времени — гости увидят пустые дни. Проверьте график, выходные и на сколько дней вперёд открыта запись.", "cs": "V příštích 14 dnech není volný termín — hosté uvidí prázdné dny. Zkontrolujte pracovní dobu, volna a na kolik dní dopředu je rezervace otevřená.", "pl": "W ciągu najbliższych 14 dni nie ma wolnych terminów — goście zobaczą puste dni. Sprawdź godziny pracy, dni wolne i na ile dni naprzód otwarte są zapisy.", "de": "In den nächsten 14 Tagen gibt es keine freie Zeit — Gäste sehen leere Tage. Prüfen Sie Arbeitszeiten, freie Tage und wie weit im Voraus gebucht werden kann."},
  "business.publicBooking.checkSchedule": {"en": "Check working hours", "ru": "Проверить график", "cs": "Zkontrolovat rozvrh", "pl": "Sprawdź grafik", "de": "Arbeitszeiten prüfen"},
  "business.publicBooking.setupServices": {"en": "Set up services", "ru": "Настроить услуги", "cs": "Nastavit služby", "pl": "Skonfiguruj usługi", "de": "Leistungen einrichten"},
  "business.publicBooking.setupSchedule": {"en": "Set up working hours", "ru": "Настроить график", "cs": "Nastavit rozvrh", "pl": "Skonfiguruj grafik", "de": "Arbeitsplan einrichten"},
  'business.publicBooking.embedTitle': { en: 'Booking on your website', ru: 'Запись на вашем сайте', cs: 'Rezervace na vašem webu', pl: 'Rezerwacja na Twojej stronie', de: 'Buchung auf Ihrer Website' },
  'business.publicBooking.embedHint': { en: 'Paste this code into a page of your site: guests book without leaving it.', ru: 'Вставьте этот код на страницу своего сайта: гости запишутся, не уходя с него.', cs: 'Vložte tento kód na stránku svého webu: hosté se objednají, aniž by z něj odešli.', pl: 'Wklej ten kod na stronę swojej witryny: goście zarezerwują wizytę, nie opuszczając jej.', de: 'Fügen Sie diesen Code in eine Seite Ihrer Website ein: Gäste buchen, ohne sie zu verlassen.' },
  'business.publicBooking.embedCode': { en: 'Code for your website', ru: 'Код для вашего сайта', cs: 'Kód pro váš web', pl: 'Kod dla Twojej strony', de: 'Code für Ihre Website' },
  'business.publicBooking.embedCopy': { en: 'Copy code', ru: 'Скопировать код', cs: 'Zkopírovat kód', pl: 'Kopiuj kod', de: 'Code kopieren' },
  'business.publicBooking.embedFrameTitle': { en: 'online booking', ru: 'онлайн-запись', cs: 'online rezervace', pl: 'rezerwacja online', de: 'Online-Buchung' },
  "business.publicBooking.disabledHint": {"en": "Guests opening the link see that booking is unavailable.", "ru": "Гости по ссылке увидят, что запись недоступна.", "cs": "Hosté přes odkaz uvidí, že rezervace není dostupná.", "pl": "Goście, którzy otworzą link, zobaczą, że rezerwacja jest niedostępna.", "de": "Gäste, die den Link öffnen, sehen, dass die Buchung nicht verfügbar ist."},
  "business.publicBooking.enabledNotReady": {"en": "The link is on, but guests won't see any free times until the checklist is complete.", "ru": "Ссылка включена, но свободных окон не будет, пока не выполнены условия выше.", "cs": "Odkaz je zapnutý, ale hosté neuvidí volné termíny, dokud nebudou podmínky splněné.", "pl": "Link jest włączony, ale goście nie zobaczą wolnych terminów, dopóki warunki nie zostaną spełnione.", "de": "Der Link ist aktiviert, aber Gäste sehen keine freien Termine, bis die Voraussetzungen erfüllt sind."},
  "booking.title": {"en": "Online booking", "ru": "Онлайн-запись", "cs": "Online rezervace", "pl": "Rezerwacja online", "de": "Online-Buchung"},
  "booking.servicesTitle": {"en": "Services and prices", "ru": "Услуги и цены", "cs": "Služby a ceny", "pl": "Usługi i ceny", "de": "Leistungen und Preise"},
  "booking.noServices": {"en": "Online booking is not available yet. Please contact the salon directly.", "ru": "Онлайн-запись пока недоступна. Свяжитесь с салоном напрямую.", "cs": "Online rezervace zatím není dostupná. Kontaktujte prosím salon přímo.", "pl": "Rezerwacja online nie jest jeszcze dostępna. Skontaktuj się bezpośrednio z salonem.", "de": "Die Online-Buchung ist noch nicht verfügbar. Bitte wenden Sie sich direkt an den Salon."},
  "booking.priceOnRequest": {"en": "Price on request", "ru": "Цена по запросу", "cs": "Cena na vyžádání", "pl": "Cena na zapytanie", "de": "Preis auf Anfrage"},
  "booking.unavailableTitle": {"en": "Booking link is not active", "ru": "Ссылка на запись неактивна", "cs": "Odkaz pro rezervaci není aktivní", "pl": "Link do rezerwacji jest nieaktywny", "de": "Der Buchungslink ist nicht aktiv"},
  "booking.unavailableText": {"en": "Check the address or contact the salon. If the salon sent you this link, online booking may be turned off.", "ru": "Проверьте адрес или свяжитесь с салоном. Если ссылку прислал салон, онлайн-запись может быть выключена.", "cs": "Zkontrolujte adresu nebo kontaktujte salon. Pokud vám odkaz poslal salon, online rezervace může být vypnutá.", "pl": "Sprawdź adres lub skontaktuj się z salonem. Jeśli link przesłał salon, rezerwacja online może być wyłączona.", "de": "Prüfen Sie die Adresse oder wenden Sie sich an den Salon. Wenn der Salon Ihnen den Link geschickt hat, ist die Online-Buchung möglicherweise deaktiviert."},
  "public.salonPausedTitle": {"en": "Online booking is paused", "ru": "Онлайн-запись сейчас недоступна", "cs": "Online rezervace je pozastavena", "pl": "Rezerwacja online jest wstrzymana", "de": "Online-Buchung ist pausiert"},
  "public.salonPausedText": {"en": "The salon is not taking bookings here at the moment. Please contact the salon directly.", "ru": "Салон сейчас не принимает запись здесь. Свяжитесь с салоном напрямую.", "cs": "Salon zde momentálně nepřijímá rezervace. Kontaktujte prosím salon přímo.", "pl": "Salon nie przyjmuje teraz tutaj rezerwacji. Skontaktuj się bezpośrednio z salonem.", "de": "Der Salon nimmt hier gerade keine Buchungen an. Bitte wenden Sie sich direkt an den Salon."},
  "booking.contacts": {"en": "Contacts", "ru": "Контакты", "cs": "Kontakty", "pl": "Kontakt", "de": "Kontakt"},
  "booking.noAccount": {"en": "No account needed", "ru": "Без регистрации и пароля", "cs": "Bez registrace a hesla", "pl": "Bez rejestracji i hasła", "de": "Ohne Registrierung und Passwort"},
  "booking.chooseService": {"en": "Choose a service", "ru": "Выберите услугу", "cs": "Vyberte službu", "pl": "Wybierz usługę", "de": "Leistung auswählen"},
  "booking.multiHint": {"en": "You can pick several services — they run one after another.", "ru": "Можно выбрать несколько услуг — они идут одна за другой.", "cs": "Můžete vybrat několik služeb — půjdou jedna po druhé.", "pl": "Możesz wybrać kilka usług — zostaną wykonane jedna po drugiej.", "de": "Sie können mehrere Leistungen wählen – sie werden nacheinander durchgeführt."},
  "booking.selectedServices": {"en": "Selected services", "ru": "Выбранные услуги", "cs": "Vybrané služby", "pl": "Wybrane usługi", "de": "Ausgewählte Leistungen"},
  "booking.clearSelection": {"en": "Clear", "ru": "Очистить", "cs": "Vymazat", "pl": "Wyczyść", "de": "Zurücksetzen"},
  "booking.selectedCount": {"en": "{n} selected", "ru": "Выбрано: {n}", "cs": "Vybráno: {n}", "pl": "Wybrano: {n}", "de": "{n} ausgewählt"},
  "booking.chainTotal": {"en": "Total", "ru": "Итого", "cs": "Celkem", "pl": "Razem", "de": "Gesamt"},
  "booking.chainDuration": {"en": "Total duration", "ru": "Общая длительность", "cs": "Celková délka", "pl": "Łączny czas trwania", "de": "Gesamtdauer"},
  "booking.chainBackToBack": {"en": "The selected services run back to back; on the next step you choose a master for each.", "ru": "Выбранные услуги идут подряд; на следующем шаге выберете мастера для каждой.", "cs": "Vybrané služby proběhnou po sobě; v dalším kroku vyberete specialistu pro každou.", "pl": "Wybrane usługi odbędą się jedna po drugiej; w następnym kroku wybierzesz specjalistę do każdej.", "de": "Die ausgewählten Leistungen finden direkt nacheinander statt; im nächsten Schritt wählen Sie für jede einen Spezialisten."},
  "booking.chooseMasterEach": {"en": "Choose a master for each service", "ru": "Выберите мастера для каждой услуги", "cs": "Vyberte specialistu pro každou službu", "pl": "Wybierz specjalistę do każdej usługi", "de": "Wählen Sie für jede Leistung einen Spezialisten"},
  "booking.chooseMaster": {"en": "Choose a master", "ru": "Выберите мастера", "cs": "Vyberte specialistu", "pl": "Wybierz specjalistę", "de": "Spezialisten auswählen"},
  "booking.chooseTime": {"en": "Choose a date and time", "ru": "Выберите дату и время", "cs": "Vyberte datum a čas", "pl": "Wybierz datę i godzinę", "de": "Datum und Uhrzeit auswählen"},
  "booking.anyMaster": {"en": "Any available master", "ru": "Любой свободный мастер", "cs": "Jakýkoli volný specialista", "pl": "Dowolny wolny specjalista", "de": "Beliebiger verfügbarer Spezialist"},
  "booking.noStaff": {"en": "No masters are available for this service right now.", "ru": "Для этой услуги сейчас нет доступных мастеров.", "cs": "Pro tuto službu nyní nejsou dostupní žádní specialisté.", "pl": "Dla tej usługi nie ma teraz dostępnych specjalistów.", "de": "Für diese Leistung sind derzeit keine Spezialisten verfügbar."},
  "booking.noSlots": {"en": "No free times in the next two weeks.", "ru": "В ближайшие две недели свободных окон нет.", "cs": "V příštích dvou týdnech nejsou volné termíny.", "pl": "W ciągu najbliższych dwóch tygodni nie ma wolnych terminów.", "de": "In den nächsten zwei Wochen gibt es keine freien Termine."},
  "booking.onlyFreeTimes": {"en": "Only free times are shown.", "ru": "Показаны только свободные окна.", "cs": "Zobrazeny jsou pouze volné termíny.", "pl": "Wyświetlane są tylko wolne terminy.", "de": "Es werden nur freie Termine angezeigt."},
  "booking.timezone": {"en": "Salon time zone", "ru": "Часовой пояс салона", "cs": "Časové pásmo salonu", "pl": "Strefa czasowa salonu", "de": "Zeitzone des Salons"},
  "booking.back": {"en": "Back", "ru": "Назад", "cs": "Zpět", "pl": "Wstecz", "de": "Zurück"},
  "booking.yourDetails": {"en": "Your details", "ru": "Ваши данные", "cs": "Vaše údaje", "pl": "Twoje dane", "de": "Ihre Daten"},
  "booking.contactHint": {"en": "Leave a phone, an email or both — one contact is enough.", "ru": "Оставьте телефон, email или оба — достаточно одного контакта.", "cs": "Zanechte telefon, e-mail nebo obojí — stačí jeden kontakt.", "pl": "Podaj telefon, e-mail lub oba — wystarczy jeden kontakt.", "de": "Geben Sie Telefon, E-Mail oder beides an – ein Kontakt genügt."},
  "booking.nameRequired": {"en": "Enter your name", "ru": "Укажите имя", "cs": "Zadejte své jméno", "pl": "Podaj swoje imię", "de": "Geben Sie Ihren Namen ein"},
  "booking.contactRequired": {"en": "Enter a phone number or an email", "ru": "Укажите телефон или email", "cs": "Zadejte telefon nebo e-mail", "pl": "Podaj telefon lub e-mail", "de": "Geben Sie eine Telefonnummer oder E-Mail-Adresse ein"},
  "booking.invalidEmail": {"en": "Check the email address", "ru": "Проверьте адрес email", "cs": "Zkontrolujte e-mailovou adresu", "pl": "Sprawdź adres e-mail", "de": "Prüfen Sie die E-Mail-Adresse"},
  "booking.invalidPhone": {"en": "Check the phone number", "ru": "Проверьте номер телефона", "cs": "Zkontrolujte telefonní číslo", "pl": "Sprawdź numer telefonu", "de": "Prüfen Sie die Telefonnummer"},
  "booking.phoneHint": {"en": "International format, e.g. +420777123456", "ru": "Международный формат, например +420777123456", "cs": "Mezinárodní formát, např. +420777123456", "pl": "Format międzynarodowy, np. +420777123456", "de": "Internationales Format, z. B. +420777123456"},
  "booking.processingConsent": {"en": "I agree that the salon may process my details to create and manage this booking.", "ru": "Согласен(на), что салон обработает мои данные для создания записи и связи со мной.", "cs": "Souhlasím, aby salon zpracoval mé údaje pro vytvoření rezervace a kontakt se mnou.", "pl": "Wyrażam zgodę, aby salon przetwarzał moje dane w celu utworzenia rezerwacji i kontaktu ze mną.", "de": "Ich stimme zu, dass der Salon meine Daten zur Erstellung und Verwaltung dieser Buchung verarbeitet."},
  "booking.processingConsentRequired": {"en": "Please agree to the processing of your details", "ru": "Подтвердите согласие на обработку данных", "cs": "Potvrďte souhlas se zpracováním údajů", "pl": "Wymagana jest zgoda na przetwarzanie danych", "de": "Bitte stimmen Sie der Verarbeitung Ihrer Daten zu"},
  "booking.marketingConsent": {"en": "I agree to receive offers and news from the salon. Optional.", "ru": "Согласен(на) получать предложения и новости салона. Необязательно.", "cs": "Souhlasím se zasíláním nabídek a novinek salonu. Nepovinné.", "pl": "Wyrażam zgodę na otrzymywanie ofert i nowości salonu. Opcjonalnie.", "de": "Ich bin damit einverstanden, Angebote und Neuigkeiten des Salons zu erhalten. Optional."},
  "booking.continue": {"en": "Continue", "ru": "Продолжить", "cs": "Pokračovat", "pl": "Dalej", "de": "Weiter"},
  "booking.summary": {"en": "Check your booking", "ru": "Проверьте запись", "cs": "Zkontrolujte rezervaci", "pl": "Sprawdź rezerwację", "de": "Buchung prüfen"},
  "booking.service": {"en": "Service", "ru": "Услуга", "cs": "Služba", "pl": "Usługa", "de": "Leistung"},
  "booking.master": {"en": "Master", "ru": "Мастер", "cs": "Specialista", "pl": "Specjalista", "de": "Spezialist"},
  "booking.dateTime": {"en": "Date and time", "ru": "Дата и время", "cs": "Datum a čas", "pl": "Data i godzina", "de": "Datum und Uhrzeit"},
  "booking.price": {"en": "Price", "ru": "Стоимость", "cs": "Cena", "pl": "Cena", "de": "Preis"},
  "booking.contact": {"en": "Contact", "ru": "Контакт", "cs": "Kontakt", "pl": "Kontakt", "de": "Kontakt"},
  "booking.confirm": {"en": "Confirm booking", "ru": "Подтвердить запись", "cs": "Potvrdit rezervaci", "pl": "Potwierdź rezerwację", "de": "Buchung bestätigen"},
  "booking.submitting": {"en": "Sending...", "ru": "Отправляем...", "cs": "Odesílám...", "pl": "Wysyłanie...", "de": "Wird gesendet ..."},
  "booking.chooseAnotherTime": {"en": "Choose another time", "ru": "Выбрать другое время", "cs": "Vybrat jiný čas", "pl": "Wybierz inną godzinę", "de": "Anderen Termin wählen"},
  'booking.cancelWindowNote': { en: 'You can cancel or move this booking online until {hours} hours before the visit. Later, contact the salon.', ru: 'Отменить или перенести запись онлайн можно не позже чем за {hours} ч до визита. Позже — только через салон.', cs: 'Rezervaci můžete online zrušit nebo přeložit nejpozději {hours} h před návštěvou. Později jen přes salon.', pl: 'Rezerwację możesz anulować lub przełożyć online najpóźniej {hours} godz. przed wizytą. Później tylko przez salon.', de: 'Sie können diese Buchung online bis {hours} Stunden vor dem Termin stornieren oder verschieben. Danach nur über den Salon.' },
  'booking.cancelUntilStartNote': { en: 'You can cancel or move this booking online until the visit starts.', ru: 'Отменить или перенести запись онлайн можно до начала визита.', cs: 'Rezervaci můžete online zrušit nebo přeložit až do začátku návštěvy.', pl: 'Rezerwację możesz anulować lub przełożyć online aż do rozpoczęcia wizyty.', de: 'Sie können diese Buchung bis zum Beginn des Termins online stornieren oder verschieben.' },
  "booking.waitlist.cta": {"en": "Join the waitlist", "ru": "Встать в лист ожидания", "cs": "Zařadit se na seznam čekatelů", "pl": "Zapisz się na listę oczekujących", "de": "Auf die Warteliste setzen"},
  "booking.waitlist.noSlotsHint": {"en": "You can leave a request — the salon will email you if a matching time frees up.", "ru": "Можно оставить заявку — салон напишет на email, если подходящее время освободится.", "cs": "Můžete zanechat žádost — salon vám napíše e-mailem, když se uvolní vhodný termín.", "pl": "Możesz zostawić zgłoszenie — salon napisze do Ciebie e-mailem, gdy zwolni się odpowiedni termin.", "de": "Sie können eine Anfrage hinterlassen – der Salon schreibt Ihnen per E-Mail, wenn ein passender Termin frei wird."},
  "booking.waitlist.title": {"en": "Waitlist request", "ru": "Заявка в лист ожидания", "cs": "Žádost do seznamu čekatelů", "pl": "Zgłoszenie na listę oczekujących", "de": "Anfrage für die Warteliste"},
  "booking.waitlist.notBooking": {"en": "This is not a booking and does not hold a time.", "ru": "Это не запись и не резерв времени.", "cs": "Toto není rezervace ani rezervace času.", "pl": "To nie jest rezerwacja i nie blokuje terminu.", "de": "Dies ist keine Buchung und reserviert keinen Termin."},
  "booking.waitlist.explanation": {"en": "If a suitable slot frees up, you may get a time-limited offer by email. The time is not held for you until you accept it.", "ru": "Если подходящее окно освободится, на email придёт предложение с ограниченным сроком. До подтверждения время за вами не закреплено.", "cs": "Když se uvolní vhodný termín, přijde vám e-mailem nabídka s omezenou platností. Do potvrzení není čas pro vás blokován.", "pl": "Gdy zwolni się odpowiedni termin, możesz otrzymać e-mailem ofertę o ograniczonej ważności. Termin nie jest dla Ciebie zablokowany do czasu jej przyjęcia.", "de": "Wenn ein passender Termin frei wird, erhalten Sie möglicherweise ein zeitlich begrenztes Angebot per E-Mail. Der Termin ist erst nach Ihrer Annahme für Sie reserviert."},
  "booking.waitlist.join": {"en": "Send request", "ru": "Отправить заявку", "cs": "Odeslat žádost", "pl": "Wyślij zgłoszenie", "de": "Anfrage senden"},
  "booking.waitlist.decline": {"en": "Don't join", "ru": "Отказаться", "cs": "Nezařazovat se", "pl": "Nie zapisuj się", "de": "Nicht eintragen"},
  "booking.waitlist.joinedTitle": {"en": "Request saved", "ru": "Заявка сохранена", "cs": "Žádost uložena", "pl": "Zgłoszenie zapisane", "de": "Anfrage gespeichert"},
  "booking.waitlist.joinedText": {"en": "The salon will see your preferences. If a matching time frees up, you may receive an email with a time-limited offer.", "ru": "Салон увидит ваши пожелания. Если подходящее время освободится, вы можете получить письмо с предложением на ограниченный срок.", "cs": "Salon uvidí vaše preference. Pokud se uvolní vhodný termín, můžete dostat e-mail s nabídkou na omezenou dobu.", "pl": "Salon zobaczy Twoje preferencje. Jeśli zwolni się odpowiedni termin, możesz otrzymać e-mail z ofertą o ograniczonym czasie ważności.", "de": "Der Salon sieht Ihre Präferenzen. Wenn ein passender Termin frei wird, erhalten Sie möglicherweise eine E-Mail mit einem zeitlich begrenzten Angebot."},
  "booking.waitlist.leave": {"en": "Leave the waitlist", "ru": "Убрать заявку", "cs": "Odebrat žádost", "pl": "Wypisz się z listy", "de": "Von der Warteliste entfernen"},
  "booking.waitlist.leftTitle": {"en": "You left the waitlist", "ru": "Вы убрали заявку", "cs": "Žádost byla odebrána", "pl": "Zgłoszenie zostało usunięte", "de": "Anfrage entfernt"},
  "booking.waitlist.leftText": {"en": "No new offers will be sent for this request.", "ru": "Новые предложения по этой заявке приходить не будут.", "cs": "Pro tuto žádost už nebudou chodit nové nabídky.", "pl": "Dla tego zgłoszenia nie będą już wysyłane nowe oferty.", "de": "Für diese Anfrage werden keine neuen Angebote mehr gesendet."},
  "booking.waitlist.emailRequired": {"en": "Enter an email to receive an offer", "ru": "Укажите email, чтобы получить предложение", "cs": "Zadejte e-mail pro zaslání nabídky", "pl": "Podaj e-mail, aby otrzymać ofertę", "de": "Geben Sie eine E-Mail-Adresse an, um ein Angebot zu erhalten"},
  "booking.waitlist.dateRange": {"en": "Check the preferred dates", "ru": "Проверьте желаемые даты", "cs": "Zkontrolujte požadované termíny", "pl": "Sprawdź wybrane daty", "de": "Prüfen Sie die gewünschten Daten"},
  "booking.waitlist.timePreference": {"en": "Preferred time of day", "ru": "Желаемое время", "cs": "Preferovaný čas", "pl": "Preferowana pora dnia", "de": "Bevorzugte Tageszeit"},
  "booking.waitlist.timeAny": {"en": "Any time", "ru": "Любое", "cs": "Jakýkoli", "pl": "Dowolna", "de": "Beliebig"},
  "booking.waitlist.timeMorning": {"en": "Morning (before 12)", "ru": "Утро (до 12)", "cs": "Ráno (do 12)", "pl": "Rano (do 12)", "de": "Morgens (bis 12 Uhr)"},
  "booking.waitlist.timeAfternoon": {"en": "Afternoon (12–17)", "ru": "День (12–17)", "cs": "Odpoledne (12–17)", "pl": "Po południu (12–17)", "de": "Nachmittags (12–17 Uhr)"},
  "booking.waitlist.timeEvening": {"en": "Evening (after 17)", "ru": "Вечер (после 17)", "cs": "Večer (po 17)", "pl": "Wieczorem (po 17)", "de": "Abends (nach 17 Uhr)"},
  "booking.waitlist.dateFrom": {"en": "Earliest date", "ru": "Дата с", "cs": "Datum od", "pl": "Data od", "de": "Frühestes Datum"},
  "booking.waitlist.dateTo": {"en": "Latest date", "ru": "Дата по", "cs": "Datum do", "pl": "Data do", "de": "Spätestes Datum"},
  "booking.waitlist.processingConsent": {"en": "I agree that the salon may process my details to contact me about this waitlist request.", "ru": "Согласен(на), что салон обработает мои данные, чтобы связаться со мной по этой заявке.", "cs": "Souhlasím, aby salon zpracoval mé údaje pro kontakt ohledně této žádosti.", "pl": "Wyrażam zgodę, aby salon przetwarzał moje dane w celu kontaktu w sprawie tego zgłoszenia.", "de": "Ich stimme zu, dass der Salon meine Daten verarbeitet, um mich zu dieser Wartelistenanfrage zu kontaktieren."},
  "waitlist.title": {"en": "Waitlist", "ru": "Лист ожидания", "cs": "Seznam čekatelů", "pl": "Lista oczekujących", "de": "Warteliste"},
  "waitlist.subtitle": {"en": "Requests are preferences, not bookings. When a slot frees up, matching guests receive a time-limited offer by email.", "ru": "Заявки — это пожелания, а не записи. Когда окно освобождается, подходящие гости получают письмо с предложением на ограниченный срок.", "cs": "Žádosti jsou preference, ne rezervace. Když se uvolní termín, vhodní hosté dostanou e-mailem nabídku s omezenou platností.", "pl": "Zgłoszenia to preferencje, a nie rezerwacje. Gdy zwolni się termin, pasujący goście otrzymają e-mailem ofertę o ograniczonej ważności.", "de": "Anfragen sind Präferenzen, keine Buchungen. Wenn ein Termin frei wird, erhalten passende Gäste per E-Mail ein zeitlich begrenztes Angebot."},
  "waitlist.offersOff": {"en": "Notifications are off, so guests on the waitlist get no offers when a time frees up. Their requests wait.", "ru": "Уведомления выключены, поэтому гости из листа ожидания не получают предложений, когда освобождается время. Заявки просто ждут.", "cs": "Upozornění jsou vypnutá, takže hosté z čekací listiny nedostanou nabídku, když se uvolní termín. Jejich žádosti čekají.", "pl": "Powiadomienia są wyłączone, więc goście z listy oczekujących nie dostają ofert, gdy zwolni się termin. Ich zgłoszenia czekają.", "de": "Benachrichtigungen sind aus, daher erhalten Gäste auf der Warteliste keine Angebote, wenn ein Termin frei wird. Ihre Anfragen warten."},
  "waitlist.offersOffLink": {"en": "Turn on notifications", "ru": "Включить уведомления", "cs": "Zapnout upozornění", "pl": "Włącz powiadomienia", "de": "Benachrichtigungen einschalten"},
  "waitlist.filter.status": {"en": "Status", "ru": "Статус", "cs": "Stav", "pl": "Status", "de": "Status"},
  "waitlist.filter.service": {"en": "Service", "ru": "Услуга", "cs": "Služba", "pl": "Usługa", "de": "Leistung"},
  "waitlist.filter.anyService": {"en": "All services", "ru": "Все услуги", "cs": "Všechny služby", "pl": "Wszystkie usługi", "de": "Alle Leistungen"},
  "waitlist.filter.dateFrom": {"en": "Preferences from", "ru": "Пожелания с", "cs": "Preference od", "pl": "Preferencje od", "de": "Präferenzen ab"},
  "waitlist.filter.dateTo": {"en": "Preferences to", "ru": "Пожелания по", "cs": "Preference do", "pl": "Preferencje do", "de": "Präferenzen bis"},
  "waitlist.filter.reset": {"en": "Reset filters", "ru": "Сбросить фильтры", "cs": "Zrušit filtry", "pl": "Resetuj filtry", "de": "Filter zurücksetzen"},
  "waitlist.status.all": {"en": "All statuses", "ru": "Все статусы", "cs": "Všechny stavy", "pl": "Wszystkie statusy", "de": "Alle Status"},
  "waitlist.status.active": {"en": "Active", "ru": "Активна", "cs": "Aktivní", "pl": "Aktywne", "de": "Aktiv"},
  "waitlist.status.cancelled": {"en": "Closed", "ru": "Закрыта", "cs": "Uzavřená", "pl": "Zamknięte", "de": "Geschlossen"},
  "waitlist.status.fulfilled": {"en": "Booked", "ru": "Записана", "cs": "Rezervovaná", "pl": "Zarezerwowane", "de": "Gebucht"},
  "waitlist.offer.pending": {"en": "Offer waiting", "ru": "Ожидает ответа", "cs": "Nabídka čeká", "pl": "Oferta oczekuje", "de": "Angebot ausstehend"},
  "waitlist.offer.accepted": {"en": "Offer accepted", "ru": "Предложение принято", "cs": "Nabídka přijata", "pl": "Oferta przyjęta", "de": "Angebot angenommen"},
  "waitlist.offer.declined": {"en": "Offer declined", "ru": "Предложение отклонено", "cs": "Nabídka odmítnuta", "pl": "Oferta odrzucona", "de": "Angebot abgelehnt"},
  "waitlist.offer.expired": {"en": "Offer expired", "ru": "Предложение истекло", "cs": "Nabídka vypršela", "pl": "Oferta wygasła", "de": "Angebot abgelaufen"},
  "waitlist.offer.conflict": {"en": "Time taken", "ru": "Время занято", "cs": "Čas obsazen", "pl": "Termin zajęty", "de": "Termin vergeben"},
  "waitlist.empty": {"en": "No waitlist requests match these filters.", "ru": "По этим фильтрам заявок нет.", "cs": "Těmto filtrům neodpovídají žádné žádosti.", "pl": "Żadne zgłoszenia nie pasują do tych filtrów.", "de": "Keine Wartelistenanfragen entsprechen diesen Filtern."},
  "waitlist.table.guest": {"en": "Guest", "ru": "Гость", "cs": "Host", "pl": "Gość", "de": "Gast"},
  "waitlist.table.preferences": {"en": "Preferences", "ru": "Пожелания", "cs": "Preference", "pl": "Preferencje", "de": "Präferenzen"},
  "waitlist.table.offer": {"en": "Latest offer", "ru": "Последнее предложение", "cs": "Poslední nabídka", "pl": "Ostatnia oferta", "de": "Letztes Angebot"},
  "waitlist.table.created": {"en": "Created", "ru": "Создана", "cs": "Vytvořeno", "pl": "Utworzono", "de": "Erstellt"},
  "waitlist.table.actions": {"en": "Actions", "ru": "Действия", "cs": "Akce", "pl": "Akcje", "de": "Aktionen"},
  "waitlist.table.expires": {"en": "Expires", "ru": "Действует до", "cs": "Platí do", "pl": "Ważne do", "de": "Gültig bis"},
  "waitlist.table.noOffer": {"en": "No offers yet", "ru": "Предложений ещё не было", "cs": "Zatím žádná nabídka", "pl": "Brak ofert", "de": "Noch kein Angebot"},
  "waitlist.cancel": {"en": "Close request", "ru": "Закрыть заявку", "cs": "Uzavřít žádost", "pl": "Zamknij zgłoszenie", "de": "Anfrage schließen"},
  "waitlist.cancelConfirm": {"en": "Close this waitlist request? No new offers will be sent.", "ru": "Закрыть эту заявку? Новые предложения приходить не будут.", "cs": "Uzavřít tuto žádost? Nové nabídky už nebudou zasílány.", "pl": "Zamknąć to zgłoszenie? Nowe oferty nie będą już wysyłane.", "de": "Diese Anfrage schließen? Es werden keine neuen Angebote mehr gesendet."},
  "waitlistOffer.title": {"en": "Waitlist offer", "ru": "Предложение из листа ожидания", "cs": "Nabídka ze seznamu čekatelů", "pl": "Oferta z listy oczekujących", "de": "Angebot von der Warteliste"},
  "waitlistOffer.subtitle": {"en": "A free time matched your waitlist request. Review it and confirm if it suits you.", "ru": "Освободилось время по вашей заявке в листе ожидания. Проверьте его и подтвердите, если подходит.", "cs": "Uvolnil se čas odpovídající vaší žádosti. Zkontrolujte jej a potvrďte, pokud vám vyhovuje.", "pl": "Zwolnił się termin pasujący do Twojego zgłoszenia. Sprawdź go i potwierdź, jeśli Ci odpowiada.", "de": "Ein Termin, der zu Ihrer Anfrage passt, ist frei geworden. Prüfen Sie ihn und bestätigen Sie, wenn er Ihnen passt."},
  "waitlistOffer.unavailableTitle": {"en": "Offer is not available", "ru": "Предложение недоступно", "cs": "Nabídka není dostupná", "pl": "Oferta jest niedostępna", "de": "Angebot nicht verfügbar"},
  "waitlistOffer.unavailableText": {"en": "The link is invalid, has expired, or the offer was already answered. Ask the salon to add you to the waitlist again.", "ru": "Ссылка недействительна, истекла или на предложение уже ответили. Попросите салон добавить вас в лист ожидания снова.", "cs": "Odkaz je neplatný, vypršel nebo už na nabídku bylo odpovězeno. Požádejte salon, aby vás znovu zařadil do seznamu čekatelů.", "pl": "Link jest nieprawidłowy, wygasł lub na ofertę już odpowiedziano. Poproś salon o ponowne dodanie Cię do listy oczekujących.", "de": "Der Link ist ungültig, abgelaufen oder das Angebot wurde bereits beantwortet. Bitten Sie den Salon, Sie erneut auf die Warteliste zu setzen."},
  "waitlistOffer.loadError": {"en": "Couldn't load the offer", "ru": "Не удалось загрузить предложение", "cs": "Nabídku se nepodařilo načíst", "pl": "Nie udało się wczytać oferty", "de": "Das Angebot konnte nicht geladen werden"},
  "waitlistOffer.notReserved": {"en": "This time is not reserved for you. It stays open to everyone until you accept the offer.", "ru": "Это время за вами не закреплено. Оно остаётся свободным для всех, пока вы не примете предложение.", "cs": "Tento čas pro vás není blokován. Zůstává volný pro všechny, dokud nabídku nepřijmete.", "pl": "Ten termin nie jest dla Ciebie zablokowany. Pozostaje dostępny dla wszystkich, dopóki nie przyjmiesz oferty.", "de": "Dieser Termin ist nicht für Sie reserviert. Er bleibt für alle offen, bis Sie das Angebot annehmen."},
  "waitlistOffer.expires": {"en": "Offer valid until", "ru": "Предложение действует до", "cs": "Nabídka platí do", "pl": "Oferta ważna do", "de": "Angebot gültig bis"},
  "waitlistOffer.accept": {"en": "Book this time", "ru": "Записаться на это время", "cs": "Rezervovat tento čas", "pl": "Zarezerwuj ten termin", "de": "Diesen Termin buchen"},
  "waitlistOffer.accepting": {"en": "Booking...", "ru": "Записываю...", "cs": "Rezervuji...", "pl": "Rezerwowanie...", "de": "Wird gebucht ..."},
  "waitlistOffer.decline": {"en": "Not this time", "ru": "Не подходит", "cs": "Tentokrát ne", "pl": "Nie tym razem", "de": "Diesmal nicht"},
  "waitlistOffer.declining": {"en": "Sending...", "ru": "Отправляю...", "cs": "Odesílám...", "pl": "Wysyłanie...", "de": "Wird gesendet ..."},
  "waitlistOffer.acceptedTitle": {"en": "You are booked", "ru": "Вы записаны", "cs": "Rezervace potvrzena", "pl": "Rezerwacja potwierdzona", "de": "Buchung bestätigt"},
  "waitlistOffer.acceptedText": {"en": "The time is now yours. The salon will contact you using the details from your waitlist request.", "ru": "Время закреплено за вами. Салон свяжется с вами по контактам из заявки.", "cs": "Čas je nyní váš. Salon vás bude kontaktovat na údaje z vaší žádosti.", "pl": "Termin jest już zarezerwowany. Salon skontaktuje się, korzystając z danych podanych w zgłoszeniu na listę oczekujących.", "de": "Der Termin gehört nun Ihnen. Der Salon kontaktiert Sie über die Angaben aus Ihrer Wartelistenanfrage."},
  "waitlistOffer.declinedTitle": {"en": "Offer declined", "ru": "Предложение отклонено", "cs": "Nabídka odmítnuta", "pl": "Oferta odrzucona", "de": "Angebot abgelehnt"},
  "waitlistOffer.declinedText": {"en": "Your waitlist request stays active, and you may receive another offer if a suitable time frees up.", "ru": "Заявка в листе ожидания остаётся активной — вы можете получить новое предложение, если подходящее время освободится.", "cs": "Vaše žádost zůstává aktivní a můžete dostat další nabídku, když se uvolní vhodný čas.", "pl": "Zgłoszenie na listę oczekujących pozostaje aktywne i może pojawić się kolejna oferta, gdy zwolni się odpowiedni termin.", "de": "Ihre Wartelistenanfrage bleibt aktiv, und Sie erhalten möglicherweise ein weiteres Angebot, wenn ein passender Termin frei wird."},
  "waitlistOffer.closedText": {"en": "This offer can no longer be accepted. Ask the salon if you would like to join the waitlist again.", "ru": "Это предложение больше нельзя принять. Спросите салон, если хотите снова встать в лист ожидания.", "cs": "Tuto nabídku už nelze přijmout. Pokud se chcete znovu zařadit, kontaktujte salon.", "pl": "Tej oferty nie można już przyjąć. Jeśli chcesz ponownie zapisać się na listę oczekujących, skontaktuj się z salonem.", "de": "Dieses Angebot kann nicht mehr angenommen werden. Wenn Sie sich erneut auf die Warteliste setzen lassen möchten, wenden Sie sich an den Salon."},
  "waitlistOffer.actionError": {"en": "Couldn't complete the action. Try again.", "ru": "Не удалось выполнить действие. Попробуйте ещё раз.", "cs": "Akci se nepodařilo dokončit. Zkuste to znovu.", "pl": "Nie udało się wykonać akcji. Spróbuj ponownie.", "de": "Die Aktion konnte nicht abgeschlossen werden. Versuchen Sie es erneut."},
  "waitlistOffer.status.accepted": {"en": "Offer already accepted", "ru": "Предложение уже принято", "cs": "Nabídka již přijata", "pl": "Oferta została już przyjęta", "de": "Angebot bereits angenommen"},
  "waitlistOffer.status.declined": {"en": "Offer declined", "ru": "Предложение отклонено", "cs": "Nabídka odmítnuta", "pl": "Oferta odrzucona", "de": "Angebot abgelehnt"},
  "waitlistOffer.status.expired": {"en": "Offer expired", "ru": "Предложение истекло", "cs": "Nabídka vypršela", "pl": "Oferta wygasła", "de": "Angebot abgelaufen"},
  "waitlistOffer.status.conflict": {"en": "Time is already taken", "ru": "Время уже занято", "cs": "Čas je již obsazen", "pl": "Termin jest już zajęty", "de": "Termin ist bereits vergeben"},
  "waitlistOffer.status.cancelled": {"en": "Offer cancelled", "ru": "Предложение отменено", "cs": "Nabídka zrušena", "pl": "Oferta anulowana", "de": "Angebot storniert"},
  "booking.successTitle": {"en": "You are booked", "ru": "Вы записаны", "cs": "Rezervace potvrzena", "pl": "Rezerwacja potwierdzona", "de": "Buchung bestätigt"},
  'booking.successTextEmail': { en: 'A confirmation is on its way to your e-mail, with a link to confirm, move or cancel the visit.', ru: 'Подтверждение уже идёт на вашу почту: по ссылке в письме визит можно подтвердить, перенести или отменить.', cs: 'Potvrzení už vám jde na e-mail. Přes odkaz v něm můžete návštěvu potvrdit, přesunout nebo zrušit.', pl: 'Potwierdzenie jest już w drodze na Twój e-mail. Link w nim pozwala potwierdzić, przenieść lub odwołać wizytę.', de: 'Eine Bestätigung ist unterwegs an Ihre E-Mail. Über den Link darin können Sie den Termin bestätigen, verschieben oder absagen.' },
  'business.publicBooking.emailsOff': { en: 'Guests get no confirmation or reminder by e-mail.', ru: 'Гости не получают на почту ни подтверждения, ни напоминания.', cs: 'Hosté nedostávají e-mailem potvrzení ani připomínku.', pl: 'Goście nie dostają e-mailem ani potwierdzenia, ani przypomnienia.', de: 'Gäste erhalten weder Bestätigung noch Erinnerung per E-Mail.' },
  'business.publicBooking.emailsOffLink': { en: 'Turn messages on', ru: 'Включить уведомления', cs: 'Zapnout oznámení', pl: 'Włącz powiadomienia', de: 'Nachrichten einschalten' },
  "booking.successText": {"en": "The salon will contact you using the details you left. No email confirmation is sent automatically.", "ru": "Салон свяжется с вами по оставленным контактам. Письмо-подтверждение автоматически не отправляется.", "cs": "Salon vás bude kontaktovat na uvedené údaje. Potvrzovací e-mail se automaticky neposílá.", "pl": "Salon skontaktuje się, korzystając z podanych danych. E-mail z potwierdzeniem nie jest wysyłany automatycznie.", "de": "Der Salon kontaktiert Sie über die angegebenen Daten. Eine Bestätigungs-E-Mail wird nicht automatisch versendet."},
  "booking.bookingNumber": {"en": "Booking number", "ru": "Номер записи", "cs": "Číslo rezervace", "pl": "Numer rezerwacji", "de": "Buchungsnummer"},
  "booking.newBooking": {"en": "Book another time", "ru": "Записаться ещё раз", "cs": "Rezervovat další termín", "pl": "Zarezerwuj kolejny termin", "de": "Weiteren Termin buchen"},
  "booking.manageLink": {"en": "Manage this booking", "ru": "Управление записью", "cs": "Spravovat rezervaci", "pl": "Zarządzaj rezerwacją", "de": "Buchung verwalten"},
  "booking.manageHint": {"en": "Save this link: you can confirm, reschedule or cancel the visit there.", "ru": "Сохраните ссылку: по ней можно подтвердить, перенести или отменить визит.", "cs": "Uložte si odkaz: můžete tam návštěvu potvrdit, přeložit nebo zrušit.", "pl": "Zapisz ten link: tam można potwierdzić, przełożyć lub anulować wizytę.", "de": "Speichern Sie diesen Link: Dort können Sie den Termin bestätigen, verschieben oder stornieren."},
  "booking.depositTermsTitle": {"en": "Deposit to confirm", "ru": "Предоплата для подтверждения", "cs": "Záloha pro potvrzení", "pl": "Zaliczka na potwierdzenie", "de": "Anzahlung zur Bestätigung"},
  "booking.depositFixed": {"en": "Fixed deposit", "ru": "Фиксированная предоплата", "cs": "Pevná záloha", "pl": "Stała zaliczka", "de": "Feste Anzahlung"},
  "booking.depositPercent": {"en": "{n}% of the price", "ru": "{n}% от стоимости", "cs": "{n} % z ceny", "pl": "{n}% ceny", "de": "{n} % des Preises"},
  "booking.depositAmount": {"en": "Deposit now", "ru": "Предоплата", "cs": "Záloha", "pl": "Zaliczka teraz", "de": "Anzahlung jetzt"},
  "booking.remainingAmount": {"en": "Remaining at the salon", "ru": "Остаток в салоне", "cs": "Zbytek v salonu", "pl": "Reszta w salonie", "de": "Restbetrag im Salon"},
  "booking.holdMinutes": {"en": "The slot is held for {n} minutes.", "ru": "Время удерживается {n} мин.", "cs": "Termín držíme {n} min.", "pl": "Termin jest zarezerwowany na {n} min.", "de": "Der Termin wird {n} Min. gehalten."},
  "booking.holdNote": {"en": "The booking is confirmed only when the payment provider confirms the deposit.", "ru": "Запись подтверждается только после подтверждения оплаты провайдером.", "cs": "Rezervace se potvrdí až po potvrzení platby poskytovatelem.", "pl": "Rezerwacja zostanie potwierdzona dopiero po potwierdzeniu płatności przez operatora.", "de": "Die Buchung wird erst bestätigt, wenn der Zahlungsanbieter die Anzahlung bestätigt."},
  "booking.heldTitle": {"en": "Slot held — pay the deposit", "ru": "Время удержано — внесите предоплату", "cs": "Termín držíme — zaplaťte zálohu", "pl": "Termin wstrzymany — wpłać zaliczkę", "de": "Termin reserviert – Anzahlung leisten"},
  "booking.heldText": {"en": "We are holding this time for you. Pay the deposit to confirm the booking; the rest is paid at the salon.", "ru": "Мы держим это время за вами. Внесите предоплату для подтверждения записи, остаток оплатите в салоне.", "cs": "Tento čas pro vás držíme. Zaplaťte zálohu pro potvrzení rezervace, zbytek uhradíte v salonu.", "pl": "Ten termin jest dla Ciebie wstrzymany. Wpłać zaliczkę, aby potwierdzić rezerwację, resztę uregulujesz w salonie.", "de": "Wir halten diesen Termin für Sie frei. Leisten Sie die Anzahlung, um die Buchung zu bestätigen; den Rest zahlen Sie im Salon."},
  "booking.payDeposit": {"en": "Pay deposit", "ru": "Оплатить предоплату", "cs": "Zaplatit zálohu", "pl": "Wpłać zaliczkę", "de": "Anzahlung leisten"},
  "booking.payBefore": {"en": "Pay before", "ru": "Оплатить до", "cs": "Zaplatit do", "pl": "Zapłać do", "de": "Zahlen bis"},
  "payment.deposit": {"en": "Deposit", "ru": "Предоплата", "cs": "Záloha", "pl": "Zaliczka", "de": "Anzahlung"},
  "payment.remaining": {"en": "Remaining", "ru": "Остаток", "cs": "Zbytek", "pl": "Reszta", "de": "Rest"},
  "payment.sandboxTitle": {"en": "Sandbox checkout", "ru": "Тестовая оплата", "cs": "Testovací platba", "pl": "Płatność testowa", "de": "Test-Zahlung"},
  "payment.sandboxBadge": {"en": "Test mode — no real money", "ru": "Тестовый режим — реальные деньги не списываются", "cs": "Testovací režim — skutečné peníze se neplatí", "pl": "Tryb testowy — bez prawdziwych pieniędzy", "de": "Testmodus – kein echtes Geld"},
  "payment.sandboxText": {"en": "The local sandbox provider signs the result and sends it to the booking service. No card is charged.", "ru": "Локальный sandbox-провайдер подписывает результат и отправляет его сервису записи. Карта не используется.", "cs": "Místní sandbox poskytovatel podepíše výsledek a odešle ho rezervační službě. Karta se nepoužívá.", "pl": "Lokalny operator sandbox podpisuje wynik i wysyła go do usługi rezerwacji. Karta nie jest obciążana.", "de": "Der lokale Sandbox-Anbieter signiert das Ergebnis und sendet es an den Buchungsdienst. Es wird keine Karte belastet."},
  "payment.sandboxPay": {"en": "Pay {amount}", "ru": "Оплатить {amount}", "cs": "Zaplatit {amount}", "pl": "Zapłać {amount}", "de": "{amount} zahlen"},
  "payment.sandboxFail": {"en": "Simulate a failed payment", "ru": "Смоделировать неуспешную оплату", "cs": "Simulovat neúspěšnou platbu", "pl": "Zasymuluj nieudaną płatność", "de": "Fehlgeschlagene Zahlung simulieren"},
  "payment.sandboxSending": {"en": "Sending the result…", "ru": "Отправляю результат…", "cs": "Odesílám výsledek…", "pl": "Wysyłanie wyniku…", "de": "Ergebnis wird gesendet …"},
  "payment.alreadySettled": {"en": "This payment is already settled. Check its status.", "ru": "Эта оплата уже завершена. Проверьте её статус.", "cs": "Tato platba je již dokončena. Zkontrolujte její stav.", "pl": "Ta płatność została już zakończona. Sprawdź jej status.", "de": "Diese Zahlung ist bereits abgeschlossen. Prüfen Sie ihren Status."},
  "payment.checkStatus": {"en": "Check status", "ru": "Проверить статус", "cs": "Zkontrolovat stav", "pl": "Sprawdź status", "de": "Status prüfen"},
  "payment.invalidLink": {"en": "Payment link is not valid", "ru": "Ссылка на оплату недействительна", "cs": "Odkaz na platbu není platný", "pl": "Link do płatności jest nieprawidłowy", "de": "Der Zahlungslink ist ungültig"},
  "payment.invalidLinkText": {"en": "Open the link from the booking confirmation again.", "ru": "Откройте ссылку из подтверждения записи заново.", "cs": "Otevřete znovu odkaz z potvrzení rezervace.", "pl": "Otwórz ponownie link z potwierdzenia rezerwacji.", "de": "Öffnen Sie den Link aus der Buchungsbestätigung erneut."},
  "payment.returnTitle": {"en": "Payment status", "ru": "Статус оплаты", "cs": "Stav platby", "pl": "Status płatności", "de": "Zahlungsstatus"},
  "payment.checking": {"en": "Checking the payment status…", "ru": "Проверяю статус оплаты…", "cs": "Kontroluji stav platby…", "pl": "Sprawdzanie statusu płatności…", "de": "Zahlungsstatus wird geprüft …"},
  "payment.waitingTitle": {"en": "Waiting for confirmation", "ru": "Ждём подтверждения", "cs": "Čekáme na potvrzení", "pl": "Oczekiwanie na potwierdzenie", "de": "Warten auf Bestätigung"},
  "payment.waitingText": {"en": "The provider has not confirmed the payment yet. This page checks the server and never trusts the return URL alone.", "ru": "Провайдер ещё не подтвердил оплату. Страница проверяет сервер и не доверяет одному лишь адресу возврата.", "cs": "Poskytovatel zatím platbu nepotvrdil. Stránka kontroluje server a nespoléhá jen na návratovou adresu.", "pl": "Operator nie potwierdził jeszcze płatności. Strona sprawdza serwer i nie polega wyłącznie na adresie powrotu.", "de": "Der Anbieter hat die Zahlung noch nicht bestätigt. Diese Seite prüft den Server und vertraut nie allein der Rückkehr-URL."},
  "payment.waitingHint": {"en": "You can close this page and open the link later to check the status.", "ru": "Страницу можно закрыть и открыть ссылку позже, чтобы проверить статус.", "cs": "Stránku můžete zavřít a odkaz otevřít později pro kontrolu stavu.", "pl": "Możesz zamknąć tę stronę i otworzyć link później, aby sprawdzić status.", "de": "Sie können diese Seite schließen und den Link später öffnen, um den Status zu prüfen."},
  "payment.checkAgain": {"en": "Check again", "ru": "Проверить снова", "cs": "Zkontrolovat znovu", "pl": "Sprawdź ponownie", "de": "Erneut prüfen"},
  "payment.paidTitle": {"en": "Payment received", "ru": "Оплата получена", "cs": "Platba přijata", "pl": "Płatność otrzymana", "de": "Zahlung eingegangen"},
  "payment.paidText": {"en": "The deposit is paid and the booking is confirmed.", "ru": "Предоплата оплачена, запись подтверждена.", "cs": "Záloha je zaplacena a rezervace potvrzena.", "pl": "Zaliczka została opłacona, a rezerwacja potwierdzona.", "de": "Die Anzahlung ist bezahlt und die Buchung bestätigt."},
  "payment.failedTitle": {"en": "Payment was not completed", "ru": "Оплата не прошла", "cs": "Platba neproběhla", "pl": "Płatność nie została zrealizowana", "de": "Zahlung nicht abgeschlossen"},
  "payment.failedText": {"en": "The slot has been released. You can book again or contact the salon.", "ru": "Время освобождено. Можно записаться снова или связаться с салоном.", "cs": "Termín byl uvolněn. Můžete rezervovat znovu nebo kontaktovat salon.", "pl": "Termin został zwolniony. Można zarezerwować ponownie lub skontaktować się z salonem.", "de": "Der Termin wurde freigegeben. Sie können erneut buchen oder den Salon kontaktieren."},
  "payment.expiredTitle": {"en": "The hold has expired", "ru": "Удержание истекло", "cs": "Rezervace vypršela", "pl": "Rezerwacja terminu wygasła", "de": "Die Reservierung ist abgelaufen"},
  "payment.expiredText": {"en": "The slot was released because the deposit was not paid in time. You can book again.", "ru": "Время освобождено, потому что предоплата не поступила вовремя. Можно записаться снова.", "cs": "Termín byl uvolněn, protože záloha nepřišla včas. Můžete rezervovat znovu.", "pl": "Termin został zwolniony, ponieważ zaliczka nie wpłynęła na czas. Można zarezerwować ponownie.", "de": "Der Termin wurde freigegeben, da die Anzahlung nicht rechtzeitig eingegangen ist. Sie können erneut buchen."},
  "payment.cancelledTitle": {"en": "Payment cancelled", "ru": "Оплата отменена", "cs": "Platba zrušena", "pl": "Płatność anulowana", "de": "Zahlung storniert"},
  "payment.cancelledText": {"en": "The hold was released. You can book again.", "ru": "Удержание снято. Можно записаться снова.", "cs": "Držení termínu bylo zrušeno. Můžete rezervovat znovu.", "pl": "Rezerwacja terminu została zwolniona. Można zarezerwować ponownie.", "de": "Die Reservierung wurde aufgehoben. Sie können erneut buchen."},
  "payment.reviewTitle": {"en": "Payment needs a manual check", "ru": "Оплата требует ручной проверки", "cs": "Platba vyžaduje ruční kontrolu", "pl": "Płatność wymaga ręcznej weryfikacji", "de": "Zahlung muss manuell geprüft werden"},
  "payment.reviewText": {"en": "The provider confirmed the payment after the hold changed. The salon will reconcile it with you.", "ru": "Провайдер подтвердил оплату после изменения удержания. Салон сверит платёж с вами.", "cs": "Poskytovatel potvrdil platbu po změně držení termínu. Salon ji s vámi vyrovná.", "pl": "Operator potwierdził płatność po zmianie rezerwacji terminu. Salon rozliczy ją z Tobą.", "de": "Der Anbieter hat die Zahlung bestätigt, nachdem sich die Reservierung geändert hatte. Der Salon klärt dies mit Ihnen."},
  "payment.loadError": {"en": "Could not load the payment.", "ru": "Не удалось загрузить оплату.", "cs": "Platbu se nepodařilo načíst.", "pl": "Nie udało się wczytać płatności.", "de": "Die Zahlung konnte nicht geladen werden."},
  "payment.status.pending": {"en": "Pending", "ru": "Ожидает", "cs": "Čeká", "pl": "Oczekuje", "de": "Ausstehend"},
  "payment.status.paid": {"en": "Paid", "ru": "Оплачено", "cs": "Zaplaceno", "pl": "Opłacona", "de": "Bezahlt"},
  "payment.status.failed": {"en": "Failed", "ru": "Не прошла", "cs": "Neúspěšná", "pl": "Nieudana", "de": "Fehlgeschlagen"},
  "payment.status.expired": {"en": "Expired", "ru": "Истекла", "cs": "Vypršela", "pl": "Wygasła", "de": "Abgelaufen"},
  "payment.status.cancelled": {"en": "Cancelled", "ru": "Отменена", "cs": "Zrušena", "pl": "Anulowana", "de": "Storniert"},
  "payment.status.reconcile": {"en": "Needs review", "ru": "Нужна сверка", "cs": "Ke kontrole", "pl": "Do weryfikacji", "de": "Zu prüfen"},
  "payment.status.partially_refunded": {"en": "Partly refunded", "ru": "Частично возвращено", "cs": "Částečně vráceno", "pl": "Częściowo zwrócona", "de": "Teilweise erstattet"},
  "payment.status.refunded": {"en": "Refunded", "ru": "Возвращено", "cs": "Vráceno", "pl": "Zwrócona", "de": "Erstattet"},
  "finance.servicePayments.title": {"en": "Guest deposits", "ru": "Предоплаты гостей", "cs": "Zálohy hostů", "pl": "Zaliczki gości", "de": "Anzahlungen der Gäste"},
  "finance.servicePayments.subtitle": {"en": "Prepayments from online bookings, separate from your Xtrix subscription.", "ru": "Оплаты онлайн-записей, отдельно от подписки Xtrix.", "cs": "Platby z online rezervací, odděleně od předplatného Xtrix.", "pl": "Przedpłaty z rezerwacji online, oddzielone od subskrypcji Xtrix.", "de": "Vorauszahlungen aus Online-Buchungen, getrennt vom Xtrix-Abonnement."},
  "finance.servicePayments.empty": {"en": "No deposits yet.", "ru": "Предоплат пока нет.", "cs": "Zatím žádné zálohy.", "pl": "Brak zaliczek.", "de": "Noch keine Anzahlungen."},
  "finance.servicePayments.loadError": {"en": "Could not load guest deposits.", "ru": "Не удалось загрузить предоплаты.", "cs": "Zálohy se nepodařilo načíst.", "pl": "Nie udało się wczytać zaliczek gości.", "de": "Die Anzahlungen der Gäste konnten nicht geladen werden."},
  "finance.servicePayments.filter": {"en": "Status", "ru": "Статус", "cs": "Stav", "pl": "Status", "de": "Status"},
  "finance.servicePayments.allStatuses": {"en": "All statuses", "ru": "Все статусы", "cs": "Všechny stavy", "pl": "Wszystkie statusy", "de": "Alle Status"},
  "finance.servicePayments.client": {"en": "Client", "ru": "Клиент", "cs": "Klient", "pl": "Klient", "de": "Kunde"},
  "finance.servicePayments.service": {"en": "Service", "ru": "Услуга", "cs": "Služba", "pl": "Usługa", "de": "Leistung"},
  "finance.servicePayments.visit": {"en": "Visit", "ru": "Визит", "cs": "Návštěva", "pl": "Wizyta", "de": "Termin"},
  "finance.servicePayments.status": {"en": "Status", "ru": "Статус", "cs": "Stav", "pl": "Status", "de": "Status"},
  "finance.servicePayments.amount": {"en": "Deposit", "ru": "Предоплата", "cs": "Záloha", "pl": "Zaliczka", "de": "Anzahlung"},
  "finance.servicePayments.refunded": {"en": "Refunded", "ru": "Возвращено", "cs": "Vráceno", "pl": "Zwrócono", "de": "Erstattet"},
  "finance.servicePayments.refundable": {"en": "Refundable", "ru": "К возврату", "cs": "K vrácení", "pl": "Do zwrotu", "de": "Erstattbar"},
  "finance.servicePayments.holdExpires": {"en": "Hold expires", "ru": "Удержание до", "cs": "Držení do", "pl": "Rezerwacja do", "de": "Reserviert bis"},
  "finance.servicePayments.refund": {"en": "Refund", "ru": "Вернуть", "cs": "Vrátit", "pl": "Zwróć", "de": "Erstatten"},
  "finance.servicePayments.refundTitle": {"en": "Refund deposit", "ru": "Возврат предоплаты", "cs": "Vrácení zálohy", "pl": "Zwrot zaliczki", "de": "Anzahlung erstatten"},
  "finance.servicePayments.amountLabel": {"en": "Amount", "ru": "Сумма", "cs": "Částka", "pl": "Kwota", "de": "Betrag"},
  "finance.servicePayments.amountHint": {"en": "Leave empty to refund the remaining amount.", "ru": "Оставьте пустым, чтобы вернуть остаток.", "cs": "Ponechte prázdné pro vrácení zbytku.", "pl": "Zostaw puste, aby zwrócić pozostałą kwotę.", "de": "Leer lassen, um den Restbetrag zu erstatten."},
  "finance.servicePayments.reason": {"en": "Reason", "ru": "Причина", "cs": "Důvod", "pl": "Powód", "de": "Grund"},
  "finance.servicePayments.reasonPlaceholder": {"en": "For example, the guest cancelled", "ru": "Например, гость отменил запись", "cs": "Například host zrušil rezervaci", "pl": "Na przykład gość anulował rezerwację", "de": "Zum Beispiel: Gast hat die Buchung storniert"},
  "finance.servicePayments.submit": {"en": "Refund", "ru": "Вернуть", "cs": "Vrátit", "pl": "Zwróć", "de": "Erstatten"},
  "finance.servicePayments.submitting": {"en": "Refunding…", "ru": "Возвращаю…", "cs": "Vracím…", "pl": "Zwracanie…", "de": "Wird erstattet …"},
  "finance.servicePayments.cancel": {"en": "Cancel", "ru": "Отмена", "cs": "Zrušit", "pl": "Anuluj", "de": "Abbrechen"},
  "finance.servicePayments.done": {"en": "Refund recorded.", "ru": "Возврат записан.", "cs": "Vrácení zaznamenáno.", "pl": "Zwrot zapisany.", "de": "Erstattung erfasst."},
  "finance.servicePayments.error": {"en": "Could not refund the deposit.", "ru": "Не удалось вернуть предоплату.", "cs": "Zálohu se nepodařilo vrátit.", "pl": "Nie udało się zwrócić zaliczki.", "de": "Die Anzahlung konnte nicht erstattet werden."},
  "finance.servicePayments.refundsTitle": {"en": "Refunds", "ru": "Возвраты", "cs": "Vrácení", "pl": "Zwroty", "de": "Erstattungen"},
  "business.publicBooking.depositTitle": {"en": "Deposit for online bookings", "ru": "Предоплата для онлайн-записи", "cs": "Záloha pro online rezervace", "pl": "Zaliczka przy rezerwacjach online", "de": "Anzahlung bei Online-Buchungen"},
  "business.publicBooking.depositHint": {"en": "A guest pays part of the price to hold a slot. The rest is paid at the salon.", "ru": "Гость оплачивает часть стоимости, чтобы удержать время. Остаток — в салоне.", "cs": "Host zaplatí část ceny, aby mu termín zůstal. Zbytek zaplatí v salonu.", "pl": "Gość płaci część ceny, aby zatrzymać termin. Resztę płaci w salonie.", "de": "Der Gast zahlt einen Teil des Preises, um den Termin zu sichern. Den Rest zahlt er im Salon."},
  "business.publicBooking.depositType": {"en": "Deposit type", "ru": "Тип предоплаты", "cs": "Typ zálohy", "pl": "Typ zaliczki", "de": "Art der Anzahlung"},
  "business.publicBooking.depositNone": {"en": "No deposit", "ru": "Без предоплаты", "cs": "Bez zálohy", "pl": "Bez zaliczki", "de": "Keine Anzahlung"},
  "business.publicBooking.depositFixed": {"en": "Fixed amount", "ru": "Фиксированная сумма", "cs": "Pevná částka", "pl": "Stała kwota", "de": "Fester Betrag"},
  "business.publicBooking.depositPercentage": {"en": "Percentage of the price", "ru": "Процент от стоимости", "cs": "Procento z ceny", "pl": "Procent ceny", "de": "Prozentsatz des Preises"},
  "business.publicBooking.depositValue": {"en": "Amount", "ru": "Сумма", "cs": "Částka", "pl": "Kwota", "de": "Betrag"},
  "business.publicBooking.depositHold": {"en": "Hold, minutes", "ru": "Удержание, минут", "cs": "Držení, minuty", "pl": "Rezerwacja terminu, minuty", "de": "Reservierung, Minuten"},
  "business.publicBooking.depositSave": {"en": "Save deposit settings", "ru": "Сохранить настройки предоплаты", "cs": "Uložit nastavení zálohy", "pl": "Zapisz ustawienia zaliczki", "de": "Anzahlungseinstellungen speichern"},
  "business.publicBooking.depositSaving": {"en": "Saving…", "ru": "Сохранение…", "cs": "Ukládám…", "pl": "Zapisywanie…", "de": "Wird gespeichert …"},
  "business.publicBooking.depositSaved": {"en": "Deposit settings saved.", "ru": "Настройки предоплаты сохранены.", "cs": "Nastavení zálohy uloženo.", "pl": "Ustawienia zaliczki zapisane.", "de": "Anzahlungseinstellungen gespeichert."},
  "business.publicBooking.depositUnavailable": {"en": "The payment provider is not configured on this server, so guests do not see a deposit.", "ru": "Платёжный провайдер на этом сервере не настроен, поэтому гости не видят предоплату.", "cs": "Poskytovatel plateb není na tomto serveru nastaven, proto hosté zálohu nevidí.", "pl": "Operator płatności nie jest skonfigurowany na tym serwerze, dlatego goście nie widzą zaliczki.", "de": "Der Zahlungsanbieter ist auf diesem Server nicht konfiguriert, daher sehen Gäste keine Anzahlung."},
  "business.publicBooking.depositInvalid": {"en": "Check the deposit amount and hold time.", "ru": "Проверьте сумму предоплаты и время удержания.", "cs": "Zkontrolujte částku zálohy a dobu držení.", "pl": "Sprawdź kwotę zaliczki i czas rezerwacji terminu.", "de": "Prüfen Sie den Anzahlungsbetrag und die Reservierungsdauer."},
  "portal.title": {"en": "Client area", "ru": "Кабинет клиента", "cs": "Klientský portál", "pl": "Portal klienta", "de": "Kundenportal"},
  "portal.login.title": {"en": "Sign in to your client area", "ru": "Вход в кабинет клиента", "cs": "Přihlášení do klientského portálu", "pl": "Logowanie do portalu klienta", "de": "Anmeldung im Kundenportal"},
  "portal.login.subtitle": {"en": "See your visits, points and questionnaires. Sign-in is by a one-time link — no password needed.", "ru": "Смотрите свои визиты, баллы и анкеты. Вход по одноразовой ссылке — пароль не нужен.", "cs": "Prohlédněte si návštěvy, body a dotazníky. Přihlášení je jednorázovým odkazem — bez hesla.", "pl": "Zobacz wizyty, punkty i kwestionariusze. Logowanie jednorazowym linkiem — bez hasła.", "de": "Sehen Sie Ihre Termine, Punkte und Fragebögen ein. Die Anmeldung erfolgt über einen Einmal-Link – ohne Passwort."},
  "portal.login.salon": {"en": "Salon code", "ru": "Код салона", "cs": "Kód salonu", "pl": "Kod salonu", "de": "Salon-Code"},
  "portal.login.salonHint": {"en": "It is in the address of the page the salon shared with you.", "ru": "Он есть в адресе страницы, которую прислал салон.", "cs": "Najdete ho v adrese stránky, kterou vám salon poslal.", "pl": "Znajdziesz go w adresie strony, którą przesłał salon.", "de": "Sie finden ihn in der Adresse der Seite, die Ihnen der Salon geschickt hat."},
  "portal.login.email": {"en": "Email", "ru": "Email", "cs": "E-mail", "pl": "E-mail", "de": "E-Mail"},
  "portal.login.submit": {"en": "Email me a sign-in link", "ru": "Отправить ссылку для входа", "cs": "Poslat odkaz pro přihlášení", "pl": "Wyślij link do logowania", "de": "Anmelde-Link per E-Mail senden"},
  "portal.login.sending": {"en": "Sending...", "ru": "Отправляю...", "cs": "Odesílám...", "pl": "Wysyłanie...", "de": "Wird gesendet ..."},
  "portal.login.sentTitle": {"en": "Check your email", "ru": "Проверьте почту", "cs": "Zkontrolujte e-mail", "pl": "Sprawdź e-mail", "de": "E-Mail prüfen"},
  "portal.login.sent": {"en": "If this email belongs to a client of the salon, a sign-in link has been sent. It is valid for 30 minutes and can be used once.", "ru": "Если этот email принадлежит клиенту салона, ссылка для входа отправлена. Она действует 30 минут и может быть использована один раз.", "cs": "Pokud tento e-mail patří klientovi salonu, odkaz pro přihlášení byl odeslán. Je platný 30 minut a lze jej použít jednou.", "pl": "Jeśli ten adres e-mail należy do klienta salonu, link do logowania został wysłany. Jest ważny 30 minut i można go użyć jednorazowo.", "de": "Wenn diese E-Mail-Adresse zu einem Kunden des Salons gehört, wurde ein Anmelde-Link gesendet. Er ist 30 Minuten gültig und kann einmal verwendet werden."},
  "portal.login.another": {"en": "Use another email", "ru": "Использовать другой email", "cs": "Použít jiný e-mail", "pl": "Użyj innego adresu e-mail", "de": "Andere E-Mail-Adresse verwenden"},
  "portal.login.verifying": {"en": "Opening your client area...", "ru": "Открываю кабинет...", "cs": "Otevírám klientský portál...", "pl": "Otwieranie portalu klienta...", "de": "Kundenportal wird geöffnet ..."},
  "portal.login.invalidLink": {"en": "This sign-in link is invalid, has expired, or has already been used. Request a new one.", "ru": "Ссылка для входа недействительна, истекла или уже использована. Запросите новую.", "cs": "Tento odkaz pro přihlášení je neplatný, vypršel nebo byl již použit. Vyžádejte si nový.", "pl": "Ten link do logowania jest nieprawidłowy, wygasł lub został już użyty. Poproś o nowy.", "de": "Dieser Anmelde-Link ist ungültig, abgelaufen oder wurde bereits verwendet. Fordern Sie einen neuen an."},
  "portal.login.failed": {"en": "Couldn't send the sign-in link. Try again.", "ru": "Не удалось отправить ссылку для входа. Попробуйте ещё раз.", "cs": "Odkaz pro přihlášení se nepodařilo odeslat. Zkuste to znovu.", "pl": "Nie udało się wysłać linku do logowania. Spróbuj ponownie.", "de": "Der Anmelde-Link konnte nicht gesendet werden. Versuchen Sie es erneut."},
  "portal.login.needSalon": {"en": "Open the personal link from the salon's email. To get a new one, enter the salon code and your email.", "ru": "Откройте личную ссылку из письма салона. Чтобы получить новую, укажите код салона и свой email.", "cs": "Otevřete osobní odkaz z e-mailu salonu. Pro nový odkaz zadejte kód salonu a svůj e-mail.", "pl": "Otwórz osobisty link z e-maila od salonu. Aby otrzymać nowy, podaj kod salonu i adres e-mail.", "de": "Öffnen Sie den persönlichen Link aus der E-Mail des Salons. Für einen neuen Link geben Sie den Salon-Code und Ihre E-Mail-Adresse ein."},
  "portal.signedInAs": {"en": "Signed in as", "ru": "Вы вошли как", "cs": "Přihlášen jako", "pl": "Zalogowano jako", "de": "Angemeldet als"},
  "portal.logout": {"en": "Sign out", "ru": "Выйти", "cs": "Odhlásit se", "pl": "Wyloguj się", "de": "Abmelden"},
  "portal.upcoming": {"en": "Upcoming visits", "ru": "Предстоящие визиты", "cs": "Nadcházející návštěvy", "pl": "Nadchodzące wizyty", "de": "Bevorstehende Termine"},
  "portal.past": {"en": "Past visits", "ru": "Прошлые визиты", "cs": "Proběhlé návštěvy", "pl": "Minione wizyty", "de": "Vergangene Termine"},
  "portal.noUpcoming": {"en": "No upcoming visits.", "ru": "Предстоящих визитов нет.", "cs": "Žádné nadcházející návštěvy.", "pl": "Brak nadchodzących wizyt.", "de": "Keine bevorstehenden Termine."},
  "portal.noPast": {"en": "No past visits yet.", "ru": "Прошлых визитов пока нет.", "cs": "Zatím žádné proběhlé návštěvy.", "pl": "Brak minionych wizyt.", "de": "Noch keine vergangenen Termine."},
  "portal.manage": {"en": "Manage booking", "ru": "Управление записью", "cs": "Spravovat rezervaci", "pl": "Zarządzaj rezerwacją", "de": "Buchung verwalten"},
  "portal.openingManage": {"en": "Opening...", "ru": "Открываю...", "cs": "Otevírám...", "pl": "Otwieranie...", "de": "Wird geöffnet ..."},
  "portal.manageError": {"en": "Couldn't open booking management. Try again.", "ru": "Не удалось открыть управление записью. Попробуйте ещё раз.", "cs": "Správu rezervace se nepodařilo otevřít. Zkuste to znovu.", "pl": "Nie udało się otworzyć zarządzania rezerwacją. Spróbuj ponownie.", "de": "Die Buchungsverwaltung konnte nicht geöffnet werden. Versuchen Sie es erneut."},
  "portal.manageHint": {"en": "Rescheduling and cancellation follow the salon's booking rules.", "ru": "Перенос и отмена выполняются по правилам салона.", "cs": "Přeložení a zrušení se řídí pravidly salonu.", "pl": "Przekładanie i anulowanie podlegają zasadom rezerwacji salonu.", "de": "Für Umbuchung und Stornierung gelten die Buchungsregeln des Salons."},
  "portal.bookAgain": {"en": "Book again", "ru": "Записаться снова", "cs": "Rezervovat znovu", "pl": "Zarezerwuj ponownie", "de": "Erneut buchen"},
  "portal.bookingDisabled": {"en": "Online booking is currently off. Contact the salon to book again.", "ru": "Онлайн-запись сейчас выключена. Свяжитесь с салоном, чтобы записаться снова.", "cs": "Online rezervace je momentálně vypnutá. Pro novou rezervaci kontaktujte salon.", "pl": "Rezerwacja online jest obecnie wyłączona. Aby zarezerwować ponownie, skontaktuj się z salonem.", "de": "Die Online-Buchung ist derzeit deaktiviert. Wenden Sie sich an den Salon, um erneut zu buchen."},
  "portal.certificates.title": {"en": "Certificates and packages", "ru": "Сертификаты и абонементы", "cs": "Poukazy a permanentky", "pl": "Bony i karnety", "de": "Gutscheine und Pakete"},
  "portal.certificates.kind.money": {"en": "Gift certificate", "ru": "Подарочный сертификат", "cs": "Dárkový poukaz", "pl": "Bon podarunkowy", "de": "Geschenkgutschein"},
  "portal.certificates.kind.package": {"en": "Visit package", "ru": "Абонемент", "cs": "Permanentka", "pl": "Karnet", "de": "Besuchspaket"},
  "portal.certificates.moneyLeft": {"en": "{left} of {total}", "ru": "{left} из {total}", "cs": "{left} z {total}", "pl": "{left} z {total}", "de": "{left} von {total}"},
  "portal.certificates.visitsLeft": {"en": "{left} of {total} visits", "ru": "{left} из {total} визитов", "cs": "{left} z {total} návštěv", "pl": "{left} z {total} wizyt", "de": "{left} von {total} Besuchen"},
  "portal.certificates.validUntil": {"en": "Valid until {date}", "ru": "Действует до {date}", "cs": "Platí do {date}", "pl": "Ważny do {date}", "de": "Gültig bis {date}"},
  "portal.certificates.code": {"en": "Code ending …{last4}", "ru": "Код на …{last4}", "cs": "Kód končící …{last4}", "pl": "Kod kończący się …{last4}", "de": "Code endet auf …{last4}"},
  "portal.certificates.boughtFor": {"en": "Bought as a gift for {name}", "ru": "Куплен в подарок: {name}", "cs": "Zakoupeno jako dárek pro: {name}", "pl": "Kupiony w prezencie dla: {name}", "de": "Als Geschenk gekauft für: {name}"},
  "portal.certificates.status.active": {"en": "Active", "ru": "Действует", "cs": "Platný", "pl": "Aktywny", "de": "Aktiv"},
  "portal.certificates.status.exhausted": {"en": "Used up", "ru": "Использован", "cs": "Vyčerpán", "pl": "Wykorzystany", "de": "Aufgebraucht"},
  "portal.certificates.status.expired": {"en": "Expired", "ru": "Истёк", "cs": "Propadlý", "pl": "Wygasł", "de": "Abgelaufen"},
  "portal.certificates.status.cancelled": {"en": "Cancelled", "ru": "Отменён", "cs": "Zrušen", "pl": "Anulowany", "de": "Storniert"},
  "portal.loyalty.title": {"en": "Loyalty", "ru": "Лояльность", "cs": "Věrnostní program", "pl": "Program lojalnościowy", "de": "Treueprogramm"},
  "portal.loyalty.points": {"en": "Points", "ru": "Баллы", "cs": "Body", "pl": "Punkty", "de": "Punkte"},
  "portal.loyalty.cashback": {"en": "Cashback", "ru": "Кэшбэк", "cs": "Cashback", "pl": "Cashback", "de": "Cashback"},
  "portal.loyalty.level": {"en": "Level", "ru": "Уровень", "cs": "Úroveň", "pl": "Poziom", "de": "Stufe"},
  "portal.loyalty.benefits": {"en": "Benefits", "ru": "Привилегии", "cs": "Výhody", "pl": "Korzyści", "de": "Vorteile"},
  "portal.loyalty.empty": {"en": "The salon hasn't added loyalty points yet.", "ru": "Салон пока не начислил баллы.", "cs": "Salon zatím nepřidal věrnostní body.", "pl": "Salon nie dodał jeszcze punktów lojalnościowych.", "de": "Der Salon hat noch keine Treuepunkte hinzugefügt."},
  "portal.forms.title": {"en": "My questionnaires", "ru": "Мои анкеты", "cs": "Moje dotazníky", "pl": "Moje kwestionariusze", "de": "Meine Fragebögen"},
  "portal.forms.empty": {"en": "No submitted questionnaires.", "ru": "Заполненных анкет нет.", "cs": "Žádné vyplněné dotazníky.", "pl": "Brak wypełnionych kwestionariuszy.", "de": "Keine ausgefüllten Fragebögen."},
  "portal.forms.version": {"en": "Version", "ru": "Версия", "cs": "Verze", "pl": "Wersja", "de": "Version"},
  "portal.forms.answers": {"en": "Answers", "ru": "Ответы", "cs": "Odpovědi", "pl": "Odpowiedzi", "de": "Antworten"},
  "portal.forms.noAnswers": {"en": "No answers", "ru": "Нет ответов", "cs": "Žádné odpovědi", "pl": "Brak odpowiedzi", "de": "Keine Antworten"},
  "portal.sessionExpiredTitle": {"en": "Session ended", "ru": "Сессия завершена", "cs": "Relace skončila", "pl": "Sesja zakończona", "de": "Sitzung beendet"},
  "portal.sessionExpiredText": {"en": "The client session is invalid or has expired. Request a new sign-in link.", "ru": "Клиентская сессия недействительна или истекла. Запросите новую ссылку для входа.", "cs": "Klientská relace je neplatná nebo vypršela. Vyžádejte si nový odkaz pro přihlášení.", "pl": "Sesja klienta jest nieprawidłowa lub wygasła. Poproś o nowy link do logowania.", "de": "Die Kundensitzung ist ungültig oder abgelaufen. Fordern Sie einen neuen Anmelde-Link an."},
  "portal.goToLogin": {"en": "Go to sign-in", "ru": "Перейти ко входу", "cs": "Přejít k přihlášení", "pl": "Przejdź do logowania", "de": "Zur Anmeldung"},
  "portal.loadError": {"en": "Couldn't load your client area.", "ru": "Не удалось загрузить кабинет.", "cs": "Klientský portál se nepodařilo načíst.", "pl": "Nie udało się wczytać portalu klienta.", "de": "Das Kundenportal konnte nicht geladen werden."},
  "portal.visitNumber": {"en": "Visit", "ru": "Визит", "cs": "Návštěva", "pl": "Wizyta", "de": "Termin"},
  "legacy.title": {"en": "Visit history", "ru": "История визитов", "cs": "Historie návštěv", "pl": "Historia wizyt", "de": "Terminverlauf"},
  "legacy.subtitle": {"en": "Enter the PIN from the salon to see the visits linked to this QR code.", "ru": "Введите PIN от салона, чтобы увидеть визиты, привязанные к этому QR-коду.", "cs": "Zadejte PIN od salonu pro zobrazení návštěv spojených s tímto QR kódem.", "pl": "Wpisz PIN otrzymany w salonie, aby zobaczyć wizyty powiązane z tym kodem QR.", "de": "Geben Sie die PIN vom Salon ein, um die mit diesem QR-Code verknüpften Termine anzuzeigen."},
  "legacy.pin": {"en": "PIN", "ru": "PIN", "cs": "PIN", "pl": "PIN", "de": "PIN"},
  "legacy.show": {"en": "Show history", "ru": "Показать историю", "cs": "Zobrazit historii", "pl": "Pokaż historię", "de": "Verlauf anzeigen"},
  "legacy.showing": {"en": "Checking...", "ru": "Проверяю...", "cs": "Ověřuji...", "pl": "Sprawdzanie...", "de": "Prüfung läuft..."},
  "legacy.invalid": {"en": "The QR code or PIN is invalid. Check the PIN and try again.", "ru": "QR-код или PIN неверный. Проверьте PIN и попробуйте ещё раз.", "cs": "QR kód nebo PIN je neplatný. Zkontrolujte PIN a zkuste to znovu.", "pl": "Kod QR lub PIN jest nieprawidłowy. Sprawdź PIN i spróbuj ponownie.", "de": "Der QR-Code oder die PIN ist ungültig. Prüfen Sie die PIN und versuchen Sie es erneut."},
  "legacy.locked": {"en": "Too many attempts. Try again later or ask the salon.", "ru": "Слишком много попыток. Попробуйте позже или обратитесь в салон.", "cs": "Příliš mnoho pokusů. Zkuste to později nebo kontaktujte salon.", "pl": "Zbyt wiele prób. Spróbuj ponownie później lub skontaktuj się z salonem.", "de": "Zu viele Versuche. Versuchen Sie es später erneut oder wenden Sie sich an den Salon."},
  "legacy.missingCode": {"en": "This page needs a QR code from the salon.", "ru": "Для этой страницы нужен QR-код от салона.", "cs": "Tato stránka vyžaduje QR kód od salonu.", "pl": "Ta strona wymaga kodu QR z salonu.", "de": "Diese Seite erfordert einen QR-Code vom Salon."},
  "legacy.client": {"en": "Client", "ru": "Клиент", "cs": "Klient", "pl": "Klient", "de": "Kunde"},
  "legacy.visits": {"en": "Visits", "ru": "Визиты", "cs": "Návštěvy", "pl": "Wizyty", "de": "Termine"},
  "legacy.noVisits": {"en": "No visits yet.", "ru": "Визитов пока нет.", "cs": "Zatím žádné návštěvy.", "pl": "Brak wizyt.", "de": "Noch keine Termine."},
  "legacy.back": {"en": "Client area", "ru": "Кабинет клиента", "cs": "Klientský portál", "pl": "Portal klienta", "de": "Kundenportal"},
  "legacy.qr": {"en": "QR code", "ru": "QR-код", "cs": "QR kód", "pl": "Kod QR", "de": "QR-Code"},
  "legacy.qrHint": {"en": "It is filled in from the link. You can paste it manually if needed.", "ru": "Подставляется из ссылки. При необходимости вставьте вручную.", "cs": "Vyplní se z odkazu. V případě potřeby jej vložte ručně.", "pl": "Pole wypełnia się z linku. W razie potrzeby wklej kod ręcznie.", "de": "Wird aus dem Link übernommen. Bei Bedarf können Sie ihn manuell einfügen."},
  "validation.code.invalid_assistant_name": {"en": "No line breaks or special characters", "ru": "Без переносов строк и спецсимволов", "cs": "Bez zalomení řádků a speciálních znaků", "pl": "Bez podziałów wiersza i znaków specjalnych", "de": "Keine Zeilenumbrüche oder Sonderzeichen"},
  "field.assistant_name": {"en": "Assistant name", "ru": "Имя помощника", "cs": "Jméno asistenta", "pl": "Imię asystenta", "de": "Name des Assistenten"},
  "field.assistant_gender": {"en": "Assistant gender", "ru": "Род помощника", "cs": "Rod asistenta", "pl": "Płeć asystenta", "de": "Geschlecht des Assistenten"},
  "serviceForm.details": {"en": "Service details", "ru": "Параметры услуги", "cs": "Podrobnosti služby", "pl": "Szczegóły usługi", "de": "Leistungsdetails"},
  "serviceForm.team": {"en": "Who can provide this service", "ru": "Кто оказывает услугу", "cs": "Kdo poskytuje tuto službu", "pl": "Kto wykonuje tę usługę", "de": "Wer diese Leistung erbringt"},
  "serviceForm.name": {"en": "Service Name", "ru": "Название услуги", "cs": "Název služby", "pl": "Nazwa usługi", "de": "Name der Leistung"},
  "serviceForm.duration": {"en": "Duration (minutes)", "ru": "Длительность (минуты)", "cs": "Délka (minuty)", "pl": "Czas trwania (minuty)", "de": "Dauer (Minuten)"},
  "serviceForm.primary": {"en": "Primary Specialist", "ru": "Основной специалист", "cs": "Hlavní specialista", "pl": "Główny specjalista", "de": "Hauptspezialist"},
  "serviceForm.loading": {"en": "Loading specialists...", "ru": "Загрузка специалистов...", "cs": "Načítání specialistů...", "pl": "Wczytywanie specjalistów...", "de": "Spezialisten werden geladen..."},
  "serviceForm.additional": {"en": "Additional Specialists (Optional)", "ru": "Дополнительные специалисты (необязательно)", "cs": "Další specialisté (nepovinné)", "pl": "Dodatkowi specjaliści (opcjonalnie)", "de": "Weitere Spezialisten (optional)"},
  "serviceForm.hint": {"en": "Select all specialists who can provide this service", "ru": "Выберите всех специалистов, которые оказывают эту услугу", "cs": "Vyberte všechny specialisty, kteří poskytují tuto službu", "pl": "Wybierz wszystkich specjalistów, którzy wykonują tę usługę", "de": "Wählen Sie alle Spezialisten aus, die diese Leistung erbringen"},
  "serviceForm.primaryBadge": {"en": "(Primary)", "ru": "(Основной)", "cs": "(Hlavní)", "pl": "(Główny)", "de": "(Haupt)"},
  "serviceForm.seats": {"en": "Seats", "ru": "Мест", "cs": "Počet míst", "pl": "Liczba miejsc", "de": "Plätze"},
  "serviceForm.seatsHint": {"en": "1 for an individual service; more makes it a group class", "ru": "1 — индивидуальная услуга; больше — групповое занятие", "cs": "1 pro individuální službu; víc z ní udělá skupinovou lekci", "pl": "1 dla usługi indywidualnej; więcej to zajęcia grupowe", "de": "1 für eine Einzelleistung; mehr macht daraus einen Gruppenkurs"},
  "serviceForm.seatsGroup": {"en": "Group class: clients booked at the same time with the same master share one session until the seats run out. It is booked on its own, not together with other services.", "ru": "Групповое занятие: клиенты, записанные на одно время к одному мастеру, занимаются вместе, пока есть места. Записывается отдельно, не вместе с другими услугами.", "cs": "Skupinová lekce: klienti objednaní na stejný čas ke stejnému specialistovi jsou na jedné lekci, dokud jsou volná místa. Rezervuje se samostatně, ne spolu s jinými službami.", "pl": "Zajęcia grupowe: klienci zapisani na tę samą godzinę do tego samego specjalisty ćwiczą razem, dopóki są wolne miejsca. Rezerwuje się je osobno, nie razem z innymi usługami.", "de": "Gruppenkurs: Kunden, die zur selben Zeit beim selben Mitarbeiter gebucht sind, nehmen an einem Termin teil, solange Plätze frei sind. Er wird einzeln gebucht, nicht zusammen mit anderen Leistungen."},
  "serviceForm.placeholder": {"en": "e.g., Facial Treatment", "ru": "Например, уход за лицом", "cs": "Např. ošetření pleti", "pl": "np. zabieg na twarz", "de": "z. B. Gesichtsbehandlung"},
  "serviceForm.create": {"en": "Create Service", "ru": "Создать услугу", "cs": "Vytvořit službu", "pl": "Utwórz usługę", "de": "Leistung erstellen"},
  "serviceForm.update": {"en": "Update Service", "ru": "Сохранить услугу", "cs": "Uložit službu", "pl": "Zapisz usługę", "de": "Leistung speichern"},
  "serviceForm.saveError": {"en": "Failed to save service", "ru": "Не удалось сохранить услугу", "cs": "Službu se nepodařilo uložit", "pl": "Nie udało się zapisać usługi", "de": "Die Leistung konnte nicht gespeichert werden"},
  "register.contactRequired": {"en": "At least one of Email or Phone is required", "ru": "Укажите email или телефон — достаточно одного из двух", "cs": "Zadejte e-mail nebo telefon — stačí jeden z údajů", "pl": "Podaj e-mail lub telefon — wystarczy jedno z nich", "de": "Geben Sie E-Mail oder Telefon an – eine Angabe genügt"},
  "register.namePlaceholder": {"en": "John Doe", "ru": "Иван Иванов", "cs": "Jan Novák", "pl": "Jan Kowalski", "de": "Max Mustermann"},
  "employeeForm.passwordInfo": {"en": "A password will be automatically generated and shown after creation", "ru": "Пароль будет создан автоматически и показан после создания сотрудника", "cs": "Heslo se automaticky vygeneruje a zobrazí po vytvoření zaměstnance", "pl": "Hasło zostanie wygenerowane automatycznie i wyświetlone po utworzeniu pracownika", "de": "Das Passwort wird automatisch generiert und nach dem Anlegen des Mitarbeiters angezeigt"},
  "employeeForm.created": {"en": "Employee Created Successfully!", "ru": "Сотрудник создан!", "cs": "Zaměstnanec byl úspěšně vytvořen!", "pl": "Pracownik został utworzony!", "de": "Mitarbeiter erfolgreich angelegt!"},
  "employeeForm.password": {"en": "Generated Password:", "ru": "Сгенерированный пароль:", "cs": "Vygenerované heslo:", "pl": "Wygenerowane hasło:", "de": "Generiertes Passwort:"},
  "employeeForm.passwordHint": {"en": "Please save this password and provide it to the employee. They can log in using their email or phone number.", "ru": "Сохраните пароль и передайте сотруднику. Для входа он может использовать email или телефон.", "cs": "Uložte si heslo a předejte ho zaměstnanci. Přihlásit se může pomocí e-mailu nebo telefonu.", "pl": "Zapisz hasło i przekaż je pracownikowi. Może się zalogować przy użyciu e-maila lub telefonu.", "de": "Speichern Sie das Passwort und geben Sie es an den Mitarbeiter weiter. Die Anmeldung ist per E-Mail oder Telefon möglich."},
  "employeeForm.copy": {"en": "Copy", "ru": "Копировать", "cs": "Kopírovat", "pl": "Kopiuj", "de": "Kopieren"},
  "employeeForm.copied": {"en": "✓ Copied!", "ru": "✓ Скопировано!", "cs": "✓ Zkopírováno!", "pl": "✓ Skopiowano!", "de": "✓ Kopiert!"},
  "register.passwordHint": {"en": "Minimum 8 characters, include uppercase, lowercase, number, and special character", "ru": "Минимум 8 символов: заглавная и строчная буквы, цифра и специальный символ", "cs": "Alespoň 8 znaků, včetně velkého a malého písmene, číslice a speciálního znaku", "pl": "Co najmniej 8 znaków, w tym wielka i mała litera, cyfra oraz znak specjalny", "de": "Mindestens 8 Zeichen, mit Groß- und Kleinbuchstaben, Ziffer und Sonderzeichen"},
  "register.passwordMismatch": {"en": "Passwords do not match", "ru": "Пароли не совпадают", "cs": "Hesla se neshodují", "pl": "Hasła nie są zgodne", "de": "Die Passwörter stimmen nicht überein"},
  "register.failed": {"en": "Registration failed", "ru": "Не удалось зарегистрироваться", "cs": "Registrace se nezdařila", "pl": "Rejestracja nie powiodła się", "de": "Registrierung fehlgeschlagen"},
  "register.creating": {"en": "Creating account...", "ru": "Создание аккаунта...", "cs": "Vytváření účtu...", "pl": "Tworzenie konta...", "de": "Konto wird erstellt..."},
  "import.row": {"en": "Row", "ru": "Строка", "cs": "Řádek", "pl": "Wiersz", "de": "Zeile"},
  "import.moreErrors": {"en": "more errors", "ru": "ещё ошибок", "cs": "dalších chyb", "pl": "więcej błędów", "de": "weitere Fehler"},
  "import.moreRows": {"en": "more rows", "ru": "ещё строк", "cs": "dalších řádků", "pl": "więcej wierszy", "de": "weitere Zeilen"},
  "visits.saveError": {"en": "Failed to save visit", "ru": "Не удалось сохранить визит", "cs": "Návštěvu se nepodařilo uložit", "pl": "Nie udało się zapisać wizyty", "de": "Der Termin konnte nicht gespeichert werden"},
  "visits.loyaltyError": {"en": "Failed to use loyalty points", "ru": "Не удалось списать бонусные баллы", "cs": "Věrnostní body se nepodařilo uplatnit", "pl": "Nie udało się wykorzystać punktów lojalnościowych", "de": "Die Treuepunkte konnten nicht eingelöst werden"},
  "dashboard.remaining": {"en": "Remaining", "ru": "Остальные", "cs": "Ostatní", "pl": "Pozostałe", "de": "Übrige"},
  "dashboard.today": {"en": "Today", "ru": "Сегодня", "cs": "Dnes", "pl": "Dziś", "de": "Heute"},
  "dashboard.versus": {"en": "vs", "ru": "и", "cs": "a", "pl": "vs", "de": "vs."},
  "inventory.businessRequired": {"en": "Create your business first, the stock belongs to it.", "ru": "Сначала создайте бизнес, склад привязан к нему.", "cs": "Nejprve vytvořte firmu, sklad k ní patří.", "pl": "Najpierw utwórz firmę — magazyn jest do niej przypisany.", "de": "Legen Sie zuerst Ihr Unternehmen an – das Lager gehört dazu."},
  "finance.businessRequired": {"en": "Create your business first, expenses belong to it.", "ru": "Сначала создайте бизнес, расходы привязаны к нему.", "cs": "Nejprve vytvořte firmu, výdaje k ní patří.", "pl": "Najpierw utwórz firmę — wydatki są do niej przypisane.", "de": "Legen Sie zuerst Ihr Unternehmen an – die Ausgaben gehören dazu."},
  "inventory.createError": {"en": "Failed to create product. Please try again.", "ru": "Не удалось создать товар. Попробуйте ещё раз.", "cs": "Produkt se nepodařilo vytvořit. Zkuste to znovu.", "pl": "Nie udało się utworzyć produktu. Spróbuj ponownie.", "de": "Das Produkt konnte nicht erstellt werden. Bitte versuchen Sie es erneut."},

  'common.save': { en: 'Save', ru: 'Сохранить', cs: 'Uložit', pl: 'Zapisz', de: 'Speichern' },
  'common.cancel': { en: 'Cancel', ru: 'Отмена', cs: 'Zrušit', pl: 'Anuluj', de: 'Abbrechen' },
  'common.delete': { en: 'Delete', ru: 'Удалить', cs: 'Smazat', pl: 'Usuń', de: 'Löschen' },
  'common.edit': { en: 'Edit', ru: 'Редактировать', cs: 'Upravit', pl: 'Edytuj', de: 'Bearbeiten' },
  'common.create': { en: 'Create', ru: 'Создать', cs: 'Vytvořit', pl: 'Utwórz', de: 'Erstellen' },
  'common.search': { en: 'Search', ru: 'Поиск', cs: 'Hledat', pl: 'Szukaj', de: 'Suchen' },
  'common.filter': { en: 'Filter', ru: 'Фильтр', cs: 'Filtr', pl: 'Filtr', de: 'Filter' },
  'common.loading': { en: 'Loading...', ru: 'Загрузка...', cs: 'Načítání...', pl: 'Wczytywanie...', de: 'Wird geladen...' },
  'common.error': { en: 'Error', ru: 'Ошибка', cs: 'Chyba', pl: 'Błąd', de: 'Fehler' },
  'common.success': { en: 'Success', ru: 'Успешно', cs: 'Úspěch', pl: 'Sukces', de: 'Erfolg' },
  'common.export': { en: 'Export', ru: 'Экспорт', cs: 'Export', pl: 'Eksport', de: 'Export' },
  'common.noData': { en: 'No data available', ru: 'Нет данных', cs: 'Žádná data', pl: 'Brak danych', de: 'Keine Daten verfügbar' },
  'common.print': { en: 'Print', ru: 'Печать', cs: 'Tisk', pl: 'Drukuj', de: 'Drucken' },
  'common.saving': { en: 'Saving...', ru: 'Сохранение...', cs: 'Ukládání...', pl: 'Zapisywanie...', de: 'Wird gespeichert...' },
  'common.view': { en: 'View', ru: 'Просмотр', cs: 'Zobrazit', pl: 'Pokaż', de: 'Anzeigen' },
  
  'export.title': { en: 'Export Data', ru: 'Экспорт данных', cs: 'Export dat', pl: 'Eksport danych', de: 'Daten exportieren' },
  'export.format': { en: 'Format', ru: 'Формат', cs: 'Formát', pl: 'Format', de: 'Format' },
  'export.reportType': { en: 'Report Type', ru: 'Тип отчета', cs: 'Typ reportu', pl: 'Typ raportu', de: 'Berichtstyp' },
  'export.export': { en: 'Export', ru: 'Экспортировать', cs: 'Exportovat', pl: 'Eksportuj', de: 'Exportieren' },
  'export.print': { en: 'Print', ru: 'Печать', cs: 'Tisk', pl: 'Drukuj', de: 'Drucken' },
  'export.exporting': { en: 'Exporting...', ru: 'Экспортирование...', cs: 'Exportování...', pl: 'Eksportowanie...', de: 'Export läuft...' },
  'export.error': { en: 'Error during export. Please try again.', ru: 'Ошибка при экспорте. Попробуйте снова.', cs: 'Chyba při exportu. Zkuste to znovu.', pl: 'Błąd podczas eksportu. Spróbuj ponownie.', de: 'Fehler beim Export. Bitte versuchen Sie es erneut.' },
  'export.includeCharts': { en: 'Include charts/graphs', ru: 'Включить графики', cs: 'Zahrnout grafy', pl: 'Dołącz wykresy', de: 'Diagramme einbeziehen' },
  'export.itemsCount': { en: 'Items to export', ru: 'Элементов для экспорта', cs: 'Položek k exportu', pl: 'Pozycje do eksportu', de: 'Zu exportierende Einträge' },
  'export.items': { en: 'items', ru: 'элементов', cs: 'položek', pl: 'pozycji', de: 'Einträge' },
  'export.clientReport': { en: 'Client Report', ru: 'Отчет по клиенту', cs: 'Report klienta', pl: 'Raport klienta', de: 'Kundenbericht' },
  'export.clientProfile': { en: 'Profile & Contacts', ru: 'Профиль и контакты', cs: 'Profil a kontakty', pl: 'Profil i kontakty', de: 'Profil und Kontakte' },
  'export.clientContacts': { en: 'Contacts', ru: 'Контакты', cs: 'Kontakty', pl: 'Kontakty', de: 'Kontakte' },
  'export.clientVisits': { en: 'Visit History', ru: 'История визитов', cs: 'Historie návštěv', pl: 'Historia wizyt', de: 'Terminverlauf' },
  'export.clientFinance': { en: 'Client Finances', ru: 'Финансы клиента', cs: 'Finance klienta', pl: 'Finanse klienta', de: 'Finanzen des Kunden' },
  'export.visitsReport': { en: 'Visits Report', ru: 'Отчет по визитам', cs: 'Report návštěv', pl: 'Raport wizyt', de: 'Terminbericht' },
  'export.servicesReport': { en: 'Services Report', ru: 'Отчет по услугам', cs: 'Report služeb', pl: 'Raport usług', de: 'Leistungsbericht' },
  'export.financeReport': { en: 'Financial Report', ru: 'Финансовый отчет', cs: 'Finanční report', pl: 'Raport finansowy', de: 'Finanzbericht' },
  'export.payments': { en: 'Payments', ru: 'Платежи', cs: 'Platby', pl: 'Płatności', de: 'Zahlungen' },
  'export.revenue': { en: 'Revenue', ru: 'Выручка', cs: 'Příjmy', pl: 'Przychody', de: 'Einnahmen' },
  'export.periods': { en: 'Periods', ru: 'Периоды', cs: 'Období', pl: 'Okresy', de: 'Zeiträume' },
  'export.employeesReport': { en: 'Employees Report', ru: 'Отчет по сотрудникам', cs: 'Report zaměstnanců', pl: 'Raport pracowników', de: 'Mitarbeiterbericht' },
  'export.employeeVisits': { en: 'Employee Visits', ru: 'Визиты сотрудника', cs: 'Návštěvy zaměstnance', pl: 'Wizyty pracownika', de: 'Termine des Mitarbeiters' },
  'export.employeeServices': { en: 'Employee Services', ru: 'Услуги сотрудника', cs: 'Služby zaměstnance', pl: 'Usługi pracownika', de: 'Leistungen des Mitarbeiters' },
  'export.employeeSalary': { en: 'Employee Salary', ru: 'Зарплата сотрудника', cs: 'Plat zaměstnance', pl: 'Wynagrodzenie pracownika', de: 'Gehalt des Mitarbeiters' },
  'export.analyticsReport': { en: 'Analytics Report', ru: 'Аналитический отчет', cs: 'Analytický report', pl: 'Raport analityczny', de: 'Analysebericht' },
  'export.attendance': { en: 'Attendance', ru: 'Посещаемость', cs: 'Návštěvnost', pl: 'Frekwencja', de: 'Besucherzahlen' },
  'export.topMetrics': { en: 'Top Metrics', ru: 'Топ-показатели', cs: 'Nejlepší metriky', pl: 'Najważniejsze wskaźniki', de: 'Top-Kennzahlen' },
  'export.inventoryReport': { en: 'Inventory Report', ru: 'Отчет по складу', cs: 'Report skladu', pl: 'Raport magazynowy', de: 'Lagerbericht' },
  'export.stockRemaining': { en: 'Stock Remaining', ru: 'Остатки товаров', cs: 'Zbývající zásoby', pl: 'Pozostały stan magazynowy', de: 'Verbleibender Bestand' },
  'export.movements': { en: 'Movements', ru: 'Движения', cs: 'Pohyby', pl: 'Ruchy magazynowe', de: 'Bewegungen' },
  'export.writeoffs': { en: 'Writeoffs', ru: 'Списания', cs: 'Odpisy', pl: 'Odpisy', de: 'Abschreibungen' },
  'export.expensesReport': { en: 'Expenses Report', ru: 'Отчет по расходам', cs: 'Report výdajů', pl: 'Raport wydatków', de: 'Ausgabenbericht' },
  'export.expenseItems': { en: 'Expense Items', ru: 'Статьи расходов', cs: 'Položky výdajů', pl: 'Pozycje wydatków', de: 'Ausgabenposten' },
  'export.amounts': { en: 'Amounts', ru: 'Суммы', cs: 'Částky', pl: 'Kwoty', de: 'Beträge' },
  'export.selectPeriod': { en: 'Select Period', ru: 'Выберите период', cs: 'Vyberte období', pl: 'Wybierz okres', de: 'Zeitraum auswählen' },
  'export.selectReportType': { en: 'Select Report Type', ru: 'Выберите тип отчета', cs: 'Vyberte typ reportu', pl: 'Wybierz typ raportu', de: 'Berichtstyp auswählen' },
  'export.period': { en: 'Period', ru: 'Период', cs: 'Období', pl: 'Okres', de: 'Zeitraum' },
  'export.fromDate': { en: 'From Date', ru: 'С даты', cs: 'Od data', pl: 'Od daty', de: 'Von Datum' },
  'export.toDate': { en: 'To Date', ru: 'По дату', cs: 'Do data', pl: 'Do daty', de: 'Bis Datum' },
  'export.personalReport': { en: 'Personal Report', ru: 'Персональный отчет', cs: 'Osobní report', pl: 'Raport osobisty', de: 'Persönlicher Bericht' },
  'export.selectData': { en: 'Select Data', ru: 'Выберите данные', cs: 'Vyberte data', pl: 'Wybierz dane', de: 'Daten auswählen' },
  'export.allData': { en: 'All Data', ru: 'Все данные', cs: 'Všechna data', pl: 'Wszystkie dane', de: 'Alle Daten' },
  'export.filteredData': { en: 'Filtered Data', ru: 'Отфильтрованные данные', cs: 'Filtrovaná data', pl: 'Przefiltrowane dane', de: 'Gefilterte Daten' },
  'export.selectedRows': { en: 'Selected Rows', ru: 'Выбранные строки', cs: 'Vybrané řádky', pl: 'Zaznaczone wiersze', de: 'Ausgewählte Zeilen' },
  
  'import.title': { en: 'Import Clients from Excel', ru: 'Импорт клиентов из Excel', cs: 'Import klientů z Excelu', pl: 'Import klientów z Excela', de: 'Kunden aus Excel importieren' },
  'import.selectFile': { en: 'Select Excel file (.xlsx, .xls)', ru: 'Выберите Excel файл (.xlsx, .xls)', cs: 'Vyberte Excel soubor (.xlsx, .xls)', pl: 'Wybierz plik Excel (.xlsx, .xls)', de: 'Excel-Datei auswählen (.xlsx, .xls)' },
  'import.fileFormat': { en: 'File must contain columns: Name (required), Phone, Email', ru: 'Файл должен содержать колонки: Имя (обязательно), Телефон, Email', cs: 'Soubor musí obsahovat sloupce: Jméno (povinné), Telefon, Email', pl: 'Plik musi zawierać kolumny: Imię (wymagane), Telefon, E-mail', de: 'Die Datei muss folgende Spalten enthalten: Name (erforderlich), Telefon, E-Mail' },
  'import.preview': { en: 'Preview', ru: 'Предварительный просмотр', cs: 'Náhled', pl: 'Podgląd', de: 'Vorschau' },
  'import.selectOtherFile': { en: 'Select another file', ru: 'Выбрать другой файл', cs: 'Vybrat jiný soubor', pl: 'Wybierz inny plik', de: 'Andere Datei auswählen' },
  'import.totalRows': { en: 'Total rows', ru: 'Всего строк', cs: 'Celkem řádků', pl: 'Wszystkich wierszy', de: 'Zeilen gesamt' },
  'import.validRows': { en: 'Valid rows', ru: 'Корректных', cs: 'Platné', pl: 'Prawidłowe', de: 'Gültige Zeilen' },
  'import.errors': { en: 'Errors', ru: 'Ошибок', cs: 'Chyby', pl: 'Błędy', de: 'Fehler' },
  'import.validationErrors': { en: 'Validation errors:', ru: 'Ошибки валидации:', cs: 'Chyby validace:', pl: 'Błędy walidacji:', de: 'Validierungsfehler:' },
  'import.status': { en: 'Status', ru: 'Статус', cs: 'Stav', pl: 'Status', de: 'Status' },
  'import.error': { en: 'Error', ru: 'Ошибка', cs: 'Chyba', pl: 'Błąd', de: 'Fehler' },
  'import.ready': { en: 'Ready', ru: 'Готов', cs: 'Připraveno', pl: 'Gotowe', de: 'Bereit' },
  'import.result': { en: 'Import result:', ru: 'Результат импорта:', cs: 'Výsledek importu:', pl: 'Wynik importu:', de: 'Importergebnis:' },
  'import.successCount': { en: 'Successfully added', ru: 'Успешно добавлено', cs: 'Úspěšně přidáno', pl: 'Pomyślnie dodano', de: 'Erfolgreich hinzugefügt' },
  'import.skippedCount': { en: 'Skipped', ru: 'Пропущено', cs: 'Přeskočeno', pl: 'Pominięto', de: 'Übersprungen' },
  'import.import': { en: 'Import', ru: 'Импортировать', cs: 'Importovat', pl: 'Importuj', de: 'Importieren' },
  'import.importing': { en: 'Importing...', ru: 'Импорт...', cs: 'Importování...', pl: 'Importowanie...', de: 'Import läuft...' },
  'import.nameRequired': { en: 'Name is required', ru: 'Имя обязательно', cs: 'Jméno je povinné', pl: 'Imię jest wymagane', de: 'Name ist erforderlich' },
  'import.invalidEmail': { en: 'Invalid email format', ru: 'Неверный формат email', cs: 'Neplatný formát emailu', pl: 'Nieprawidłowy format e-maila', de: 'Ungültiges E-Mail-Format' },
  'import.invalidPhone': { en: 'Invalid phone format', ru: 'Неверный формат телефона', cs: 'Neplatný formát telefonu', pl: 'Nieprawidłowy format telefonu', de: 'Ungültiges Telefonformat' },
  'import.duplicateInFile': { en: 'Duplicate in file', ru: 'Дубликат в файле', cs: 'Duplicitní v souboru', pl: 'Duplikat w pliku', de: 'Duplikat in der Datei' },
  'import.duplicateExists': { en: 'Client with this phone/email already exists', ru: 'Клиент с таким телефоном/email уже существует', cs: 'Klient s tímto telefonem/emailem již existuje', pl: 'Klient z tym telefonem/e-mailem już istnieje', de: 'Ein Kunde mit dieser Telefonnummer/E-Mail existiert bereits' },
  'import.emptyFile': { en: 'File is empty', ru: 'Файл пустой', cs: 'Soubor je prázdný', pl: 'Plik jest pusty', de: 'Die Datei ist leer' },
  'import.nameColumnNotFound': { en: 'Name column not found', ru: 'Колонка с именем не найдена', cs: 'Sloupec s názvem nenalezen', pl: 'Nie znaleziono kolumny z imieniem', de: 'Spalte „Name“ nicht gefunden' },
  'import.parseError': { en: 'Error reading file', ru: 'Ошибка при чтении файла', cs: 'Chyba při čtení souboru', pl: 'Błąd odczytu pliku', de: 'Fehler beim Lesen der Datei' },
  'import.importWithErrors': { en: 'There are validation errors. Continue with import?', ru: 'Есть ошибки валидации. Продолжить импорт?', cs: 'Existují chyby validace. Pokračovat s importem?', pl: 'Wystąpiły błędy walidacji. Kontynuować import?', de: 'Es liegen Validierungsfehler vor. Import trotzdem fortsetzen?' },
  'import.importError': { en: 'Import error', ru: 'Ошибка импорта', cs: 'Chyba importu', pl: 'Błąd importu', de: 'Importfehler' },
  
  'specialistType.massage': { en: 'Massage Therapist', ru: 'Массажист', cs: 'Masér', pl: 'Masażysta', de: 'Masseur' },
  'specialistType.cosmetologist': { en: 'Cosmetologist', ru: 'Косметолог', cs: 'Kosmetička', pl: 'Kosmetolog', de: 'Kosmetiker' },
  'specialistType.barber': { en: 'Barber', ru: 'Барбер', cs: 'Holič', pl: 'Barber', de: 'Barbier' },
  'specialistType.hairdresser': { en: 'Hairdresser', ru: 'Парикмахер', cs: 'Kadeřník', pl: 'Fryzjer', de: 'Friseur' },
  'specialistType.esthetician': { en: 'Esthetician', ru: 'Эстетист', cs: 'Estetička', pl: 'Kosmetyczka', de: 'Kosmetikerin' },
  'specialistType.nailTechnician': { en: 'Nail Technician', ru: 'Мастер маникюра/педикюра', cs: 'Manikérka', pl: 'Stylistka paznokci', de: 'Nageldesignerin' },
  'specialistType.lashTechnician': { en: 'Lash & Brow Technician', ru: 'Мастер по ресницам и бровям', cs: 'Technička řas a obočí', pl: 'Stylistka rzęs i brwi', de: 'Wimpern- und Brauenstylistin' },
  'specialistType.makeupArtist': { en: 'Makeup Artist', ru: 'Визажист', cs: 'Vizážistka', pl: 'Wizażystka', de: 'Visagistin' },
  'specialistType.pmuArtist': { en: 'Permanent Makeup Artist', ru: 'Мастер перманентного макияжа', cs: 'Permanentní make-up', pl: 'Makijaż permanentny', de: 'Permanent Make-up' },
  'specialistType.depilationSpecialist': { en: 'Hair Removal Specialist', ru: 'Мастер депиляции', cs: 'Depilace a epilace', pl: 'Depilacja i epilacja', de: 'Haarentfernung' },
  
  'specialistType.physiotherapist': { en: 'Physiotherapist', ru: 'Физиотерапевт', cs: 'Fyzioterapeut', pl: 'Fizjoterapeuta', de: 'Physiotherapeut' },
  'specialistType.nutritionist': { en: 'Nutritionist', ru: 'Нутрициолог', cs: 'Výživový poradce', pl: 'Doradca żywieniowy', de: 'Ernährungsberater' },
  'specialistType.aromatherapist': { en: 'Aromatherapist', ru: 'Ароматерапевт', cs: 'Aromaterapeut', pl: 'Aromaterapeuta', de: 'Aromatherapeut' },
  'specialistType.fitnessCoach': { en: 'Fitness Coach', ru: 'Фитнес-тренер', cs: 'Fitness trenér', pl: 'Trener fitness', de: 'Fitnesstrainer' },
  'specialistType.yogaInstructor': { en: 'Yoga Instructor', ru: 'Инструктор йоги', cs: 'Instruktor jógy', pl: 'Instruktor jogi', de: 'Yogalehrer' },
  'specialistType.psychologist': { en: 'Psychologist', ru: 'Психолог', cs: 'Psycholog', pl: 'Psycholog', de: 'Psychologe' },
  'specialistType.psychotherapist': { en: 'Psychotherapist', ru: 'Психотерапевт', cs: 'Psychoterapeut', pl: 'Psychoterapeuta', de: 'Psychotherapeut' },
  
  'specialistType.therapist': { en: 'Therapist', ru: 'Терапевт', cs: 'Terapeut', pl: 'Terapeuta', de: 'Therapeut' },
  'specialistType.dentist': { en: 'Dentist', ru: 'Стоматолог', cs: 'Zubař', pl: 'Dentysta', de: 'Zahnarzt' },
  'specialistType.dermatologist': { en: 'Dermatologist', ru: 'Дерматолог', cs: 'Dermatolog', pl: 'Dermatolog', de: 'Dermatologe' },
  'specialistType.doctor': { en: 'Doctor', ru: 'Врач-специалист', cs: 'Lékař', pl: 'Lekarz', de: 'Arzt' },
  'specialistType.cardiologist': { en: 'Cardiologist', ru: 'Кардиолог', cs: 'Kardiolog', pl: 'Kardiolog', de: 'Kardiologe' },
  'specialistType.neurologist': { en: 'Neurologist', ru: 'Невролог', cs: 'Neurolog', pl: 'Neurolog', de: 'Neurologe' },
  'specialistType.orthopedist': { en: 'Orthopedist', ru: 'Ортопед', cs: 'Ortoped', pl: 'Ortopeda', de: 'Orthopäde' },
  'specialistType.gynecologist': { en: 'Gynecologist', ru: 'Гинеколог', cs: 'Gynekolog', pl: 'Ginekolog', de: 'Gynäkologe' },
  'specialistType.urologist': { en: 'Urologist', ru: 'Уролог', cs: 'Urolog', pl: 'Urolog', de: 'Urologe' },
  'specialistType.ophthalmologist': { en: 'Ophthalmologist', ru: 'Офтальмолог', cs: 'Oftalmolog', pl: 'Okulista', de: 'Augenarzt' },
  'specialistType.endocrinologist': { en: 'Endocrinologist', ru: 'Эндокринолог', cs: 'Endokrinolog', pl: 'Endokrynolog', de: 'Endokrinologe' },
  'specialistType.pediatrician': { en: 'Pediatrician', ru: 'Педиатр', cs: 'Pediatr', pl: 'Pediatra', de: 'Kinderarzt' },
  'specialistType.surgeon': { en: 'Surgeon', ru: 'Хирург', cs: 'Chirurg', pl: 'Chirurg', de: 'Chirurg' },
  'specialistType.oncologist': { en: 'Oncologist', ru: 'Онколог', cs: 'Onkolog', pl: 'Onkolog', de: 'Onkologe' },
  
  'category.beauty': { en: 'Beauty', ru: 'Красота', cs: 'Krása', pl: 'Uroda', de: 'Beauty' },
  'category.wellness': { en: 'Wellness', ru: 'Велнес', cs: 'Wellness', pl: 'Wellness', de: 'Wellness' },
  'category.healthcare': { en: 'Healthcare', ru: 'Здравоохранение', cs: 'Zdravotní péče', pl: 'Opieka zdrowotna', de: 'Gesundheitswesen' },
  
  'businessType.individual': { en: 'Individual Specialist', ru: 'Индивидуальный специалист', cs: 'Individuální specialista', pl: 'Indywidualny specjalista', de: 'Einzelspezialist' },
  'businessType.salon': { en: 'Beauty Salon', ru: 'Салон красоты', cs: 'Kosmetický salón', pl: 'Salon kosmetyczny', de: 'Kosmetiksalon' },
  'businessType.clinic': { en: 'Clinic', ru: 'Клиника', cs: 'Klinika', pl: 'Klinika', de: 'Klinik' },
  'businessType.medical': { en: 'Medical Center', ru: 'Медицинский центр', cs: 'Zdravotní středisko', pl: 'Centrum medyczne', de: 'Medizinisches Zentrum' },
  'businessType.dental': { en: 'Dental Clinic', ru: 'Стоматология', cs: 'Zubní ordinace', pl: 'Gabinet stomatologiczny', de: 'Zahnarztpraxis' },
  'businessType.hospital': { en: 'Hospital', ru: 'Больница', cs: 'Nemocnice', pl: 'Szpital', de: 'Krankenhaus' },
  'businessType.barbershop': { en: 'Barbershop', ru: 'Барбершоп', cs: 'Holičství', pl: 'Barbershop', de: 'Barbershop' },
  'businessType.rehabCenter': { en: 'Rehabilitation Center', ru: 'Реабилитационный центр', cs: 'Rehabilitační centrum', pl: 'Centrum rehabilitacji', de: 'Rehabilitationszentrum' },
  
  'register.title': { en: 'Create your account', ru: 'Создайте свой аккаунт', cs: 'Vytvořte si účet', pl: 'Utwórz konto', de: 'Konto erstellen' },
  'register.trial_badge': { en: '7 days CRM trial · No credit card required', ru: '7 дней CRM без карты · Без скрытых списаний', cs: '7 dní CRM zdarma · Bez platební karty', pl: '7 dni CRM za darmo · Bez karty płatniczej', de: '7 Tage CRM kostenlos · Keine Zahlungskarte erforderlich' },
  'register.trial_desc': {"en": "Try CRM with up to 300 visits and AI for 7 days. No payment card is required.", "ru": "Попробуйте CRM с лимитом 300 визитов и ИИ на 7 дней. Банковская карта не нужна.", "cs": "Vyzkoušejte CRM s limitem 300 návštěv a AI na 7 dní. Platební karta není potřeba.", "pl": "Wypróbuj CRM z limitem 300 wizyt i AI przez 7 dni. Karta płatnicza nie jest wymagana.", "de": "Testen Sie das CRM 7 Tage lang mit bis zu 300 Terminen und KI. Eine Zahlungskarte ist nicht erforderlich."},
  'register.ai_bonus': {"en": "AI is included for 7 days: 50 requests per day.", "ru": "ИИ включён на 7 дней: 50 запросов в день.", "cs": "AI je zahrnuta na 7 dní: 50 požadavků denně.", "pl": "AI jest wliczone na 7 dni: 50 zapytań dziennie.", "de": "KI ist 7 Tage lang inklusive: 50 Anfragen pro Tag."},
  'register.fullName': { en: 'Full Name', ru: 'Полное имя', cs: 'Celé jméno', pl: 'Imię i nazwisko', de: 'Vollständiger Name' },
  'register.email': { en: 'Email', ru: 'Email', cs: 'Email', pl: 'E-mail', de: 'E-Mail' },
  'register.phone': { en: 'Phone', ru: 'Телефон', cs: 'Telefon', pl: 'Telefon', de: 'Telefon' },
  'register.password': { en: 'Password', ru: 'Пароль', cs: 'Heslo', pl: 'Hasło', de: 'Passwort' },
  'register.confirmPassword': { en: 'Confirm Password', ru: 'Подтвердите пароль', cs: 'Potvrďte heslo', pl: 'Potwierdź hasło', de: 'Passwort bestätigen' },
  'register.role': { en: 'Role', ru: 'Роль', cs: 'Role', pl: 'Rola', de: 'Rolle' },
  'role.admin': { en: 'Administrator', ru: 'Администратор', cs: 'Správce', pl: 'Administrator', de: 'Administrator' },
  'role.businessOwner': { en: 'Business owner', ru: 'Владелец бизнеса', cs: 'Majitel podniku', pl: 'Właściciel firmy', de: 'Geschäftsinhaber' },
  'role.specialist': { en: 'Specialist', ru: 'Специалист', cs: 'Specialista', pl: 'Specjalista', de: 'Spezialist' },
  'role.employee': { en: 'Employee', ru: 'Сотрудник', cs: 'Zaměstnanec', pl: 'Pracownik', de: 'Mitarbeiter' },
  'role.client': { en: 'Client', ru: 'Клиент', cs: 'Klient', pl: 'Klient', de: 'Kunde' },
  'register.specialistType': { en: 'Specialist Type', ru: 'Тип специалиста', cs: 'Typ specialisty', pl: 'Typ specjalisty', de: 'Spezialistentyp' },
  'register.selectSpecialistType': { en: 'Select specialist type', ru: 'Выберите тип специалиста', cs: 'Vyberte typ specialisty', pl: 'Wybierz typ specjalisty', de: 'Spezialistentyp auswählen' },
  'register.createAccount': { en: 'Create Account', ru: 'Создать аккаунт', cs: 'Vytvořit účet', pl: 'Utwórz konto', de: 'Konto erstellen' },
  'register.alreadyHaveAccount': { en: 'Already have an account?', ru: 'Уже есть аккаунт?', cs: 'Již máte účet?', pl: 'Masz już konto?', de: 'Sie haben bereits ein Konto?' },
  'register.signIn': { en: 'Sign in', ru: 'Войти', cs: 'Přihlásit se', pl: 'Zaloguj się', de: 'Anmelden' },
  'register.accountCreatedSignIn': { en: 'Your account has been created. Please sign in.', ru: 'Аккаунт создан. Войдите в систему.', cs: 'Účet byl vytvořen. Přihlaste se prosím.', pl: 'Konto zostało utworzone. Zaloguj się.', de: 'Ihr Konto wurde erstellt. Bitte melden Sie sich an.' },
  'register.specialistTypeRequired': { en: 'Please select your specialist type', ru: 'Пожалуйста, выберите тип специалиста', cs: 'Vyberte prosím typ specialisty', pl: 'Wybierz typ specjalisty', de: 'Bitte wählen Sie Ihren Spezialistentyp aus' },
  
  'clientForm.allergies': { en: 'Allergies', ru: 'Аллергии', cs: 'Alergie', pl: 'Alergie', de: 'Allergien' },
  'clientForm.chronicDiseases': { en: 'Chronic Diseases', ru: 'Хронические заболевания', cs: 'Chronická onemocnění', pl: 'Choroby przewlekłe', de: 'Chronische Erkrankungen' },
  'clientForm.messageLanguage': { en: 'Language of messages to the client', ru: 'Язык сообщений клиенту', cs: 'Jazyk zpráv klientovi', pl: 'Język wiadomości do klienta', de: 'Sprache der Nachrichten an den Kunden' },
  'clientForm.messageLanguageHint': { en: 'Reminders and greetings go out in this language. It doesn\'t depend on your interface language.', ru: 'На этом языке клиенту уходят напоминания и поздравления. От языка интерфейса не зависит.', cs: 'V tomto jazyce chodí klientovi připomínky a přání. Na jazyku rozhraní nezávisí.', pl: 'W tym języku klient otrzymuje przypomnienia i życzenia. Nie zależy on od języka interfejsu.', de: 'In dieser Sprache erhält der Kunde Erinnerungen und Glückwünsche. Sie ist unabhängig von der Sprache der Benutzeroberfläche.' },
  "clientForm.preferredChannel": {"en": "Preferred channel for visit messages", "ru": "Предпочитаемый канал для сообщений о визитах", "cs": "Preferovaný kanál pro zprávy o návštěvách", "pl": "Preferowany kanał wiadomości o wizytach", "de": "Bevorzugter Kanal für Terminnachrichten"},
  "clientForm.preferredChannelSalon": {"en": "As the salon sends", "ru": "Как шлёт салон", "cs": "Jak posílá salon", "pl": "Jak wysyła salon", "de": "Wie der Salon sendet"},
  'clientForm.preferredChannelHint': {"en": "Goes first when the salon sends this message by that channel; otherwise the salon's choice applies.", "ru": "Идёт первым, если салон отправляет сообщение и этим каналом; иначе действует выбор салона.", "cs": "Jde první, pokud salon zprávu tímto kanálem posílá; jinak platí volba salonu.", "pl": "Idzie pierwszy, jeśli salon wysyła wiadomość także tym kanałem; inaczej obowiązuje wybór salonu.", "de": "Kommt zuerst, wenn der Salon die Nachricht auch über diesen Kanal sendet; sonst gilt die Auswahl des Salons."},
  'clientForm.languageFromPhone': { en: 'Picked by the country of the phone number. Reminders and greetings go out in this language.', ru: 'Выбран по стране номера телефона. На этом языке клиенту уходят напоминания и поздравления.', cs: 'Vybráno podle země telefonního čísla. V tomto jazyce chodí klientovi připomínky a přání.', pl: 'Wybrany według kraju numeru telefonu. W tym języku klient otrzymuje przypomnienia i życzenia.', de: 'Nach dem Land der Telefonnummer gewählt. In dieser Sprache erhält der Kunde Erinnerungen und Glückwünsche.' },
  'clientForm.healthcareRequired': { en: 'Required for Healthcare Specialists', ru: 'Обязательно для медицинских специалистов', cs: 'Povinné pro zdravotnické specialisty', pl: 'Wymagane dla specjalistów medycznych', de: 'Erforderlich für Gesundheitsspezialisten' },
  'clientForm.healthcareRequiredDescription': { en: 'For healthcare specialists, allergies and chronic diseases are required fields.', ru: 'Для медицинских специалистов поля аллергии и хронических заболеваний являются обязательными.', cs: 'Pro zdravotnické specialisty jsou pole alergie a chronická onemocnění povinná.', pl: 'Dla specjalistów medycznych pola alergie i choroby przewlekłe są obowiązkowe.', de: 'Für Gesundheitsspezialisten sind die Felder Allergien und chronische Erkrankungen Pflichtfelder.' },
  
  'specialistProfile.title': { en: 'My Specialist Profile', ru: 'Мой профиль специалиста', cs: 'Můj profil specialisty', pl: 'Mój profil specjalisty', de: 'Mein Spezialistenprofil' },
  'specialistProfile.notFound': { en: 'Specialist profile not found. Please create your profile.', ru: 'Профиль специалиста не найден. Пожалуйста, создайте профиль.', cs: 'Profil specialisty nebyl nalezen. Vytvořte prosím profil.', pl: 'Nie znaleziono profilu specjalisty. Utwórz swój profil.', de: 'Spezialistenprofil nicht gefunden. Bitte erstellen Sie Ihr Profil.' },
  'specialistProfile.saveError': { en: 'Could not save the profile', ru: 'Не удалось сохранить профиль', cs: 'Profil se nepodařilo uložit', pl: 'Nie udało się zapisać profilu', de: 'Profil konnte nicht gespeichert werden' },
  'specialistProfile.typesLoadError': { en: 'Could not load the specialist types', ru: 'Не удалось загрузить типы специалистов', cs: 'Typy specialistů se nepodařilo načíst', pl: 'Nie udało się wczytać typów specjalistów', de: 'Spezialistentypen konnten nicht geladen werden' },
  'specialistProfile.verificationPending': { en: 'Your profile is pending verification.', ru: 'Ваш профиль ожидает верификации.', cs: 'Váš profil čeká na ověření.', pl: 'Twój profil oczekuje na weryfikację.', de: 'Ihr Profil wartet auf die Verifizierung.' },
  'specialistProfile.verified': { en: 'Your profile is verified.', ru: 'Ваш профиль верифицирован.', cs: 'Váš profil je ověřen.', pl: 'Twój profil został zweryfikowany.', de: 'Ihr Profil ist verifiziert.' },
  'specialistProfile.basicInfo': { en: 'Basic Information', ru: 'Основная информация', cs: 'Základní informace', pl: 'Podstawowe informacje', de: 'Grundlegende Informationen' },
  'specialistProfile.specialistType': { en: 'Specialist Type', ru: 'Тип специалиста', cs: 'Typ specialisty', pl: 'Typ specjalisty', de: 'Spezialistentyp' },
  'specialistProfile.category': { en: 'Category', ru: 'Категория', cs: 'Kategorie', pl: 'Kategoria', de: 'Kategorie' },
  'specialistProfile.specialization': { en: 'Specialization', ru: 'Специализация', cs: 'Specializace', pl: 'Specjalizacja', de: 'Spezialisierung' },
  'specialistProfile.specializationPlaceholder': { en: 'Describe your specialization...', ru: 'Опишите вашу специализацию...', cs: 'Popište svou specializaci...', pl: 'Opisz swoją specjalizację...', de: 'Beschreiben Sie Ihre Spezialisierung...' },
  'specialistProfile.experience': { en: 'Experience', ru: 'Опыт работы', cs: 'Zkušenosti', pl: 'Doświadczenie', de: 'Erfahrung' },
  'specialistProfile.experienceYears': { en: 'Years of Experience', ru: 'Лет опыта', cs: 'Let zkušeností', pl: 'Lata doświadczenia', de: 'Jahre Erfahrung' },
  'specialistProfile.years': { en: 'years', ru: 'лет', cs: 'let', pl: 'lat', de: 'Jahre' },
  'specialistProfile.education': { en: 'Education', ru: 'Образование', cs: 'Vzdělání', pl: 'Wykształcenie', de: 'Ausbildung' },
  'specialistProfile.educationPlaceholder': { en: 'Your education background...', ru: 'Ваше образование...', cs: 'Vaše vzdělání...', pl: 'Twoje wykształcenie...', de: 'Ihr Ausbildungshintergrund...' },
  'specialistProfile.certifications': { en: 'Certifications', ru: 'Сертификаты', cs: 'Certifikáty', pl: 'Certyfikaty', de: 'Zertifikate' },
  'specialistProfile.certificationsPlaceholder': { en: 'Your certifications and licenses...', ru: 'Ваши сертификаты и лицензии...', cs: 'Vaše certifikáty a licence...', pl: 'Twoje certyfikaty i licencje...', de: 'Ihre Zertifikate und Lizenzen...' },
  'specialistProfile.businessInfo': { en: 'Business Information', ru: 'Информация о бизнесе', cs: 'Obchodní informace', pl: 'Informacje o firmie', de: 'Geschäftsinformationen' },
  'specialistProfile.businessName': { en: 'Business Name', ru: 'Название бизнеса', cs: 'Název podniku', pl: 'Nazwa firmy', de: 'Firmenname' },
  'specialistProfile.businessType': { en: 'Business Type', ru: 'Тип бизнеса', cs: 'Typ podniku', pl: 'Typ firmy', de: 'Unternehmenstyp' },
  'specialistProfile.address': { en: 'Address', ru: 'Адрес', cs: 'Adresa', pl: 'Adres', de: 'Adresse' },
  'specialistProfile.additionalInfo': { en: 'Additional Information', ru: 'Дополнительная информация', cs: 'Další informace', pl: 'Dodatkowe informacje', de: 'Weitere Informationen' },
  'specialistProfile.description': { en: 'Description', ru: 'Описание', cs: 'Popis', pl: 'Opis', de: 'Beschreibung' },
  'specialistProfile.descriptionPlaceholder': { en: 'Public description...', ru: 'Публичное описание...', cs: 'Veřejný popis...', pl: 'Opis publiczny...', de: 'Öffentliche Beschreibung...' },
  'specialistProfile.languages': { en: 'Languages', ru: 'Языки', cs: 'Jazyky', pl: 'Języki', de: 'Sprachen' },
  'specialistProfile.languagesPlaceholder': { en: 'e.g., English, Russian, Czech', ru: 'например, Английский, Русский, Чешский', cs: 'např. Angličtina, Ruština, Čeština', pl: 'np. angielski, rosyjski, czeski', de: 'z. B. Englisch, Russisch, Tschechisch' },
  
  'nav.dashboard': { en: 'Today', ru: 'Сегодня', cs: 'Dnes', pl: 'Dziś', de: 'Heute' },
  'nav.clients': { en: 'Clients', ru: 'Клиенты', cs: 'Klienti', pl: 'Klienci', de: 'Kunden' },
  'nav.visits': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy', pl: 'Wizyty', de: 'Termine' },
  'nav.calendar': { en: 'Calendar', ru: 'Календарь', cs: 'Kalendář', pl: 'Kalendarz', de: 'Kalender' },
  'nav.services': { en: 'Services', ru: 'Услуги', cs: 'Služby', pl: 'Usługi', de: 'Leistungen' },
  'nav.waitlist': { en: 'Waitlist', ru: 'Лист ожидания', cs: 'Seznam čekatelů', pl: 'Lista oczekujących', de: 'Warteliste' },
  'nav.profile': { en: 'Profile', ru: 'Профиль', cs: 'Profil', pl: 'Profil', de: 'Profil' },
  'nav.logout': { en: 'Logout', ru: 'Выйти', cs: 'Odhlásit se', pl: 'Wyloguj się', de: 'Abmelden' },
  
  'login.title': { en: 'Sign in to your account', ru: 'Войдите в свой аккаунт', cs: 'Přihlaste se ke svému účtu', pl: 'Zaloguj się na swoje konto', de: 'Melden Sie sich bei Ihrem Konto an' },
  'login.sessionEnded': {
    en: 'Your session has ended. Sign in again to continue.',
    ru: 'Сессия закончилась. Войдите снова, чтобы продолжить.',
    cs: 'Vaše relace skončila. Pro pokračování se znovu přihlaste.',
    pl: 'Sesja wygasła. Zaloguj się ponownie, aby kontynuować.',
    de: 'Ihre Sitzung ist abgelaufen. Melden Sie sich erneut an, um fortzufahren.',
  },
  'visits.draftFound': {
    en: 'A new visit you did not save is kept from {time}.',
    ru: 'Сохранён несохранённый новый визит от {time}.',
    cs: 'Je uložena neuložená nová návštěva z {time}.',
    pl: 'Zachowano niezapisaną nową wizytę z {time}.',
    de: 'Ein nicht gespeicherter neuer Termin von {time} ist aufbewahrt.',
  },
  'visits.draftRestore': { en: 'Restore', ru: 'Восстановить', cs: 'Obnovit', pl: 'Przywróć', de: 'Wiederherstellen' },
  'visits.draftDiscard': { en: 'Discard', ru: 'Удалить', cs: 'Zahodit', pl: 'Odrzuć', de: 'Verwerfen' },
  'login.subtitle': { en: 'Sign in to your account', ru: 'Войдите в свой аккаунт', cs: 'Přihlaste se ke svému účtu', pl: 'Zaloguj się na swoje konto', de: 'Melden Sie sich bei Ihrem Konto an' },
  'login.email': { en: 'Email', ru: 'Email', cs: 'Email', pl: 'E-mail', de: 'E-Mail' },
  'login.password': { en: 'Password', ru: 'Пароль', cs: 'Heslo', pl: 'Hasło', de: 'Passwort' },
  'login.signIn': { en: 'Sign in', ru: 'Войти', cs: 'Přihlásit se', pl: 'Zaloguj się', de: 'Anmelden' },
  'login.loggingIn': { en: 'Logging in...', ru: 'Вход...', cs: 'Přihlašování...', pl: 'Logowanie...', de: 'Anmeldung läuft...' },
  'login.dontHaveAccount': { en: "Don't have an account?", ru: 'Нет аккаунта?', cs: 'Nemáte účet?', pl: 'Nie masz konta?', de: 'Sie haben noch kein Konto?' },
  'login.signUp': { en: 'Sign up', ru: 'Зарегистрироваться', cs: 'Registrovat se', pl: 'Zarejestruj się', de: 'Registrieren' },
  'login.failed': { en: 'Login failed', ru: 'Ошибка входа', cs: 'Přihlášení se nezdařilo', pl: 'Logowanie nie powiodło się', de: 'Anmeldung fehlgeschlagen' },
  'login.forgotPassword': { en: 'Forgot password?', ru: 'Забыли пароль?', cs: 'Zapomněli jste heslo?', pl: 'Nie pamiętasz hasła?', de: 'Passwort vergessen?' },
  'forgot.subtitle': {
    en: 'Enter your email and we will send a reset link if an account exists.',
    ru: 'Укажите email — мы отправим ссылку для сброса, если аккаунт существует.',
    cs: 'Zadejte e-mail a pokud účet existuje, pošleme odkaz pro obnovení.',
    pl: 'Podaj e-mail, a jeśli konto istnieje, wyślemy link do zresetowania hasła.',
    de: 'Geben Sie Ihre E-Mail-Adresse ein. Falls ein Konto existiert, senden wir einen Link zum Zurücksetzen.',
  },
  'forgot.email': { en: 'Email', ru: 'Email', cs: 'Email', pl: 'E-mail', de: 'E-Mail' },
  'forgot.submit': { en: 'Send reset link', ru: 'Отправить ссылку', cs: 'Odeslat odkaz', pl: 'Wyślij link', de: 'Link senden' },
  'forgot.sending': { en: 'Sending...', ru: 'Отправка...', cs: 'Odesílání...', pl: 'Wysyłanie...', de: 'Wird gesendet...' },
  'forgot.successTitle': { en: 'Check your email', ru: 'Проверьте почту', cs: 'Zkontrolujte e-mail', pl: 'Sprawdź e-mail', de: 'Prüfen Sie Ihr E-Mail-Postfach' },
  'forgot.success': {
    en: 'If an account with this email exists, a reset link has been sent. The link is valid for 30 minutes.',
    ru: 'Если аккаунт с таким email существует, ссылка для сброса отправлена. Ссылка действует 30 минут.',
    cs: 'Pokud účet s tímto e-mailem existuje, odkaz pro obnovení byl odeslán. Odkaz je platný 30 minut.',
    pl: 'Jeśli konto z tym adresem e-mail istnieje, link do zresetowania hasła został wysłany. Link jest ważny 30 minut.',
    de: 'Falls ein Konto mit dieser E-Mail-Adresse existiert, wurde ein Link zum Zurücksetzen gesendet. Der Link ist 30 Minuten gültig.',
  },
  'forgot.backToLogin': { en: 'Back to sign in', ru: 'Вернуться ко входу', cs: 'Zpět k přihlášení', pl: 'Wróć do logowania', de: 'Zurück zur Anmeldung' },
  'forgot.failed': {
    en: 'Could not send the reset link. Try again later.',
    ru: 'Не удалось отправить ссылку для сброса. Попробуйте позже.',
    cs: 'Odkaz pro obnovení se nepodařilo odeslat. Zkuste to později.',
    pl: 'Nie udało się wysłać linku. Spróbuj ponownie później.',
    de: 'Der Link konnte nicht gesendet werden. Versuchen Sie es später erneut.',
  },
  'reset.subtitle': { en: 'Choose a new password for your account.', ru: 'Придумайте новый пароль для аккаунта.', cs: 'Zvolte nové heslo pro svůj účet.', pl: 'Wybierz nowe hasło do swojego konta.', de: 'Wählen Sie ein neues Passwort für Ihr Konto.' },
  'reset.newPassword': { en: 'New password', ru: 'Новый пароль', cs: 'Nové heslo', pl: 'Nowe hasło', de: 'Neues Passwort' },
  'reset.confirmPassword': { en: 'Repeat new password', ru: 'Повторите новый пароль', cs: 'Zopakujte nové heslo', pl: 'Powtórz nowe hasło', de: 'Neues Passwort wiederholen' },
  'reset.submit': { en: 'Change password', ru: 'Изменить пароль', cs: 'Změnit heslo', pl: 'Zmień hasło', de: 'Passwort ändern' },
  'reset.saving': { en: 'Saving...', ru: 'Сохранение...', cs: 'Ukládání...', pl: 'Zapisywanie...', de: 'Wird gespeichert...' },
  'reset.successTitle': { en: 'Password changed', ru: 'Пароль изменён', cs: 'Heslo změněno', pl: 'Hasło zostało zmienione', de: 'Passwort geändert' },
  'reset.success': {
    en: 'Your password has been changed. Sign in with the new password; other sessions were signed out.',
    ru: 'Пароль изменён. Войдите с новым паролем; остальные сеансы завершены.',
    cs: 'Heslo bylo změněno. Přihlaste se novým heslem; ostatní relace byly odhlášeny.',
    pl: 'Hasło zostało zmienione. Zaloguj się nowym hasłem; pozostałe sesje zostały wylogowane.',
    de: 'Ihr Passwort wurde geändert. Melden Sie sich mit dem neuen Passwort an; andere Sitzungen wurden abgemeldet.',
  },
  'reset.invalidTitle': { en: 'Link is not valid', ru: 'Ссылка недействительна', cs: 'Odkaz není platný', pl: 'Link jest nieprawidłowy', de: 'Link ist ungültig' },
  'reset.invalid': {
    en: 'This reset link is invalid, has expired, or has already been used.',
    ru: 'Эта ссылка для сброса недействительна, истекла или уже была использована.',
    cs: 'Tento odkaz pro obnovení je neplatný, vypršel nebo už byl použit.',
    pl: 'Ten link do resetowania hasła jest nieprawidłowy, wygasł lub został już użyty.',
    de: 'Dieser Link zum Zurücksetzen ist ungültig, abgelaufen oder wurde bereits verwendet.',
  },
  'reset.requestNew': { en: 'Request a new link', ru: 'Запросить новую ссылку', cs: 'Vyžádat nový odkaz', pl: 'Poproś o nowy link', de: 'Neuen Link anfordern' },
  'reset.backToLogin': { en: 'Back to sign in', ru: 'Вернуться ко входу', cs: 'Zpět k přihlášení', pl: 'Wróć do logowania', de: 'Zurück zur Anmeldung' },
  'reset.failed': {
    en: 'Could not change the password. Try again later.',
    ru: 'Не удалось изменить пароль. Попробуйте позже.',
    cs: 'Heslo se nepodařilo změnit. Zkuste to později.',
    pl: 'Nie udało się zmienić hasła. Spróbuj ponownie później.',
    de: 'Das Passwort konnte nicht geändert werden. Versuchen Sie es später erneut.',
  },
  
  'dashboard.title': { en: 'Workday', ru: 'Рабочий день', cs: 'Pracovní den', pl: 'Dzień pracy', de: 'Arbeitstag' },
  'dashboard.subtitle': { en: 'Appointments and the work ahead, in one place.', ru: 'Записи и дела на сегодня — в одном месте.', cs: 'Dnešní návštěvy a práce na jednom místě.', pl: 'Dzisiejsze wizyty i zadania w jednym miejscu.', de: 'Heutige Termine und anstehende Aufgaben an einem Ort.' },
  'dashboard.greeting.morning': {"en":"Good morning","ru":"Доброе утро","cs":"Dobré ráno", "pl": "Dzień dobry", "de": "Guten Morgen"},
  'dashboard.greeting.afternoon': {"en":"Good afternoon","ru":"Добрый день","cs":"Dobré odpoledne", "pl": "Dzień dobry", "de": "Guten Tag"},
  'dashboard.greeting.evening': {"en":"Good evening","ru":"Добрый вечер","cs":"Dobrý večer", "pl": "Dobry wieczór", "de": "Guten Abend"},
  'dashboard.monthlyRevenue': { en: 'Monthly Revenue', ru: 'Месячный доход', cs: 'Měsíční příjem', pl: 'Przychód miesięczny', de: 'Monatlicher Umsatz' },
  'dashboard.monthlyProfit': { en: 'Monthly Profit', ru: 'Месячная прибыль', cs: 'Měsíční zisk', pl: 'Zysk miesięczny', de: 'Monatlicher Gewinn' },
  'dashboard.monthlyExpenses': { en: 'Monthly Expenses', ru: 'Месячные расходы', cs: 'Měsíční výdaje', pl: 'Wydatki miesięczne', de: 'Monatliche Ausgaben' },
  'dashboard.profitMargin': { en: 'Profit Margin', ru: 'Рентабельность', cs: 'Zisková marže', pl: 'Marża zysku', de: 'Gewinnmarge' },
  'dashboard.margin': { en: 'Margin', ru: 'Маржа', cs: 'Marže', pl: 'Marża', de: 'Marge' },
  'dashboard.thisMonth': { en: 'This month', ru: 'Этот месяц', cs: 'Tento měsíc', pl: 'Ten miesiąc', de: 'Dieser Monat' },
  'dashboard.reservations': { en: 'Reservations', ru: 'Бронирования', cs: 'Rezervace', pl: 'Rezerwacje', de: 'Reservierungen' },
  'dashboard.totalVisits': { en: 'Total Visits', ru: 'Всего визитов', cs: 'Celkem návštěv', pl: 'Wszystkich wizyt', de: 'Termine gesamt' },
  'dashboard.completedVisits': { en: 'Completed', ru: 'Завершено', cs: 'Dokončeno', pl: 'Zakończone', de: 'Abgeschlossen' },
  'dashboard.plannedVisits': { en: 'Planned', ru: 'Запланировано', cs: 'Plánováno', pl: 'Zaplanowane', de: 'Geplant' },
  'dashboard.cancelledVisits': { en: 'Cancelled', ru: 'Отменено', cs: 'Zrušeno', pl: 'Anulowane', de: 'Storniert' },
  'dashboard.totalClients': { en: 'Total Clients', ru: 'Всего клиентов', cs: 'Celkem klientů', pl: 'Wszystkich klientów', de: 'Kunden gesamt' },
  'dashboard.newClients': { en: 'New Clients', ru: 'Новые клиенты', cs: 'Noví klienti', pl: 'Nowi klienci', de: 'Neue Kunden' },
  'dashboard.averageSpending': { en: 'Average Spending', ru: 'Средние траты', cs: 'Průměrné výdaje', pl: 'Średnie wydatki', de: 'Durchschnittliche Ausgaben' },
  'dashboard.quickStatus': { en: 'Quick Status', ru: 'Быстрый статус', cs: 'Rychlý status', pl: 'Szybki status', de: 'Schnellstatus' },
  'dashboard.noVisits': { en: 'No visits yet', ru: 'Пока нет визитов', cs: 'Zatím žádné návštěvy', pl: 'Brak wizyt', de: 'Noch keine Termine' },
  'dashboard.noVisitsDescription': { en: 'Create your first visit to see statistics here', ru: 'Создайте первый визит, чтобы увидеть статистику', cs: 'Vytvořte první návštěvu, abyste zde viděli statistiky', pl: 'Utwórz pierwszą wizytę, aby zobaczyć tutaj statystyki', de: 'Erstellen Sie Ihren ersten Termin, um hier Statistiken zu sehen' },
  'dashboard.noClients': { en: 'No clients yet', ru: 'Пока нет клиентов', cs: 'Zatím žádní klienti', pl: 'Brak klientów', de: 'Noch keine Kunden' },
  'dashboard.noClientsDescription': { en: 'Add your first client to see statistics here', ru: 'Добавьте первого клиента, чтобы увидеть статистику', cs: 'Přidejte svého prvního klienta, abyste zde viděli statistiky', pl: 'Dodaj pierwszego klienta, aby zobaczyć tutaj statystyki', de: 'Fügen Sie Ihren ersten Kunden hinzu, um hier Statistiken zu sehen' },
  'dashboard.noData': { en: 'No data available', ru: 'Нет данных', cs: 'Žádná data', pl: 'Brak danych', de: 'Keine Daten verfügbar' },
  'dashboard.noProfitData': { en: 'No profit data available for this month', ru: 'Нет данных о прибыли за этот месяц', cs: 'Žádná data o zisku za tento měsíc', pl: 'Brak danych o zysku za ten miesiąc', de: 'Keine Gewinndaten für diesen Monat verfügbar' },
  
  'clients.title': { en: 'Clients', ru: 'Клиенты', cs: 'Klienti', pl: 'Klienci', de: 'Kunden' },
  'clients.addClient': { en: 'Add Client', ru: 'Добавить клиента', cs: 'Přidat klienta', pl: 'Dodaj klienta', de: 'Kunde hinzufügen' },
  'clients.searchPlaceholder': { en: 'Search by name, phone, or email...', ru: 'Поиск по имени, телефону или email...', cs: 'Hledat podle jména, telefonu nebo emailu...', pl: 'Szukaj według imienia, telefonu lub e-maila...', de: 'Nach Name, Telefon oder E-Mail suchen...' },
  'clients.allGenders': { en: 'All Genders', ru: 'Любой пол', cs: 'Všechna pohlaví', pl: 'Wszystkie płcie', de: 'Alle Geschlechter' },
  'clients.male': { en: 'Male', ru: 'Мужской', cs: 'Muž', pl: 'Mężczyzna', de: 'Männlich' },
  'clients.female': { en: 'Female', ru: 'Женский', cs: 'Žena', pl: 'Kobieta', de: 'Weiblich' },
  'clients.other': { en: 'Other', ru: 'Другое', cs: 'Jiné', pl: 'Inna', de: 'Divers' },
  'clients.clearFilters': { en: 'Clear filters', ru: 'Очистить фильтры', cs: 'Vymazat filtry', pl: 'Wyczyść filtry', de: 'Filter zurücksetzen' },
  'clients.noClientsMatch': { en: 'No clients match your filters', ru: 'Нет клиентов, соответствующих фильтрам', cs: 'Žádní klienti neodpovídají filtru', pl: 'Żaden klient nie pasuje do filtrów', de: 'Keine Kunden entsprechen Ihren Filtern' },
  'clients.emptyTitle': { en: 'No clients yet', ru: 'Клиентов пока нет', cs: 'Zatím žádní klienti', pl: 'Na razie brak klientów', de: 'Noch keine Kunden' },
  'clients.emptyBody': { en: 'Add the first client by hand, or bring your whole client base over from another system with a CSV or Excel file.', ru: 'Добавьте первого клиента вручную или перенесите всю базу из другой системы файлом CSV или Excel.', cs: 'Přidejte prvního klienta ručně, nebo přeneste celou databázi z jiného systému souborem CSV či Excel.', pl: 'Dodaj pierwszego klienta ręcznie albo przenieś całą bazę z innego systemu plikiem CSV lub Excel.', de: 'Legen Sie den ersten Kunden von Hand an oder übernehmen Sie Ihren ganzen Kundenstamm per CSV- oder Excel-Datei aus einem anderen System.' },
  'onboarding.import.cta': { en: 'Import from another system', ru: 'Импорт из другой системы', cs: 'Import z jiného systému', pl: 'Import z innego systemu', de: 'Aus anderem System importieren' },
  'clients.noClientsFound': { en: 'No clients found', ru: 'Клиенты не найдены', cs: 'Klienti nenalezeni', pl: 'Nie znaleziono klientów', de: 'Keine Kunden gefunden' },
  'clients.name': { en: 'Name', ru: 'Имя', cs: 'Jméno', pl: 'Imię i nazwisko', de: 'Name' },
  'clients.phone': { en: 'Phone', ru: 'Телефон', cs: 'Telefon', pl: 'Telefon', de: 'Telefon' },
  'clients.email': { en: 'Email', ru: 'Email', cs: 'Email', pl: 'E-mail', de: 'E-Mail' },
  'clients.open': { en: 'Open', ru: 'Открыть', cs: 'Otevřít', pl: 'Otwórz', de: 'Öffnen' },
  'clientWorkspace.fullPage': { en: 'Open full page', ru: 'Открыть отдельной страницей', cs: 'Otevřít samostatnou stránku', pl: 'Otwórz na osobnej stronie', de: 'Auf eigener Seite öffnen' },
  'clientWorkspace.record': { en: 'Client record', ru: 'Карточка клиента', cs: 'Karta klienta', pl: 'Karta klienta', de: 'Kundenkarte' },
  'clientWorkspace.back': { en: 'Back to clients', ru: 'К списку клиентов', cs: 'Zpět na klienty', pl: 'Wróć do klientów', de: 'Zurück zu den Kunden' },
  'clientWorkspace.totalVisits': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy', pl: 'Wizyty', de: 'Termine' },
  'clientWorkspace.completedVisits': { en: 'Completed', ru: 'Завершено', cs: 'Dokončeno', pl: 'Zakończone', de: 'Abgeschlossen' },
  'clientWorkspace.cancelledVisits': { en: 'Cancelled', ru: 'Отменено', cs: 'Zrušeno', pl: 'Anulowane', de: 'Storniert' },
  'clientWorkspace.paidTotal': { en: 'Paid', ru: 'Оплачено', cs: 'Zaplaceno', pl: 'Zapłacono', de: 'Bezahlt' },
  'clientWorkspace.nextVisit': { en: 'Next visit', ru: 'Ближайший визит', cs: 'Nejbližší návštěva', pl: 'Najbliższa wizyta', de: 'Nächster Termin' },
  'clientWorkspace.noUpcoming': { en: 'No upcoming visits', ru: 'Ближайших визитов нет', cs: 'Žádná nadcházející návštěva', pl: 'Brak nadchodzących wizyt', de: 'Keine bevorstehenden Termine' },
  'clientWorkspace.history': { en: 'Visit history', ru: 'История визитов', cs: 'Historie návštěv', pl: 'Historia wizyt', de: 'Terminverlauf' },
  'clientWorkspace.historyLimited': { en: 'Showing the latest {count} past visits', ru: 'Показаны последние {count} прошедших визитов', cs: 'Zobrazeno posledních {count} proběhlých návštěv', pl: 'Wyświetlono ostatnie {count} odbytych wizyt', de: 'Angezeigt werden die letzten {count} vergangenen Termine' },
  'clientWorkspace.lastVisit': { en: 'Last visit', ru: 'Последний визит', cs: 'Poslední návštěva', pl: 'Ostatnia wizyta', de: 'Letzter Termin' },
  'clientWorkspace.noVisits': { en: 'No visits yet', ru: 'Визитов пока нет', cs: 'Zatím žádné návštěvy', pl: 'Brak wizyt', de: 'Noch keine Termine' },
  'clientWorkspace.details': { en: 'Details', ru: 'Подробнее', cs: 'Podrobnosti', pl: 'Szczegóły', de: 'Details' },
  'clientWorkspace.hideDetails': { en: 'Hide', ru: 'Скрыть', cs: 'Skrýt', pl: 'Ukryj', de: 'Ausblenden' },
  'clientWorkspace.questionnaire': { en: 'Questionnaire', ru: 'Анкета', cs: 'Dotazník', pl: 'Ankieta', de: 'Fragebogen' },
  'clientWorkspace.noQuestionnaire': { en: 'No questionnaire filled in', ru: 'Анкета не заполнена', cs: 'Dotazník není vyplněn', pl: 'Ankieta nie została wypełniona', de: 'Kein Fragebogen ausgefüllt' },
  'clientWorkspace.attachments': { en: 'Files', ru: 'Файлы', cs: 'Soubory', pl: 'Pliki', de: 'Dateien' },
  'common.download': { en: 'Download', ru: 'Скачать', cs: 'Stáhnout', pl: 'Pobierz', de: 'Herunterladen' },
  'clientWorkspace.fileUnavailable': { en: 'The file could not be downloaded', ru: 'Файл не удалось скачать', cs: 'Soubor se nepodařilo stáhnout', pl: 'Nie udało się pobrać pliku', de: 'Die Datei konnte nicht heruntergeladen werden' },
  'clientWorkspace.noAttachments': { en: 'No files', ru: 'Файлов нет', cs: 'Žádné soubory', pl: 'Brak plików', de: 'Keine Dateien' },
  'clientWorkspace.notes': { en: 'Notes', ru: 'Заметки', cs: 'Poznámky', pl: 'Notatki', de: 'Notizen' },
  'clientWorkspace.noNotes': { en: 'No notes yet', ru: 'Заметок пока нет', cs: 'Zatím žádné poznámky', pl: 'Brak notatek', de: 'Noch keine Notizen' },
  'clientWorkspace.notePlaceholder': { en: 'A note only your team can see', ru: 'Заметка, которую видит только команда', cs: 'Poznámka viditelná jen pro váš tým', pl: 'Notatka widoczna tylko dla Twojego zespołu', de: 'Eine Notiz, die nur Ihr Team sehen kann' },
  'clientWorkspace.addNote': { en: 'Add note', ru: 'Добавить заметку', cs: 'Přidat poznámku', pl: 'Dodaj notatkę', de: 'Notiz hinzufügen' },
  'clientWorkspace.deleteNoteConfirm': { en: 'Delete this note?', ru: 'Удалить эту заметку?', cs: 'Smazat tuto poznámku?', pl: 'Usunąć tę notatkę?', de: 'Diese Notiz löschen?' },
  'clientWorkspace.noteError': { en: 'Could not save the note', ru: 'Не удалось сохранить заметку', cs: 'Poznámku se nepodařilo uložit', pl: 'Nie udało się zapisać notatki', de: 'Die Notiz konnte nicht gespeichert werden' },
  'clientWorkspace.tags': { en: 'Tags', ru: 'Теги', cs: 'Štítky', pl: 'Tagi', de: 'Tags' },
  'clientConsent.title': {"en": "Marketing consent", "ru": "Согласие на рекламу", "cs": "Marketingový souhlas", "pl": "Zgoda marketingowa", "de": "Marketing-Einwilligung"},
  "clientInvite.title": {"en": "Client's personal account", "ru": "Личный кабинет клиента", "cs": "Osobní účet klienta", "pl": "Konto osobiste klienta", "de": "Persönliches Kundenkonto"},
  "clientInvite.hint": {"en": "An invitation link lets the client see their visits with your salon in the Xtrix personal account, cancel or reschedule them.", "ru": "По ссылке-приглашению клиент увидит свои визиты в ваш салон в личном кабинете Xtrix, сможет отменить или перенести их.", "cs": "Přes odkaz s pozvánkou klient uvidí své návštěvy ve vašem salonu v osobním účtu Xtrix a může je zrušit nebo přesunout.", "pl": "Dzięki linkowi z zaproszeniem klient zobaczy swoje wizyty w Twoim salonie na koncie Xtrix i będzie mógł je odwołać lub przełożyć.", "de": "Über den Einladungslink sieht der Kunde seine Termine in Ihrem Salon im persönlichen Xtrix-Konto und kann sie absagen oder verschieben."},
  "clientInvite.email": {"en": "Client email", "ru": "Почта клиента", "cs": "E-mail klienta", "pl": "E-mail klienta", "de": "E-Mail des Kunden"},
  "clientInvite.create": {"en": "Create an invitation link", "ru": "Создать ссылку-приглашение", "cs": "Vytvořit odkaz s pozvánkou", "pl": "Utwórz link z zaproszeniem", "de": "Einladungslink erstellen"},
  "clientInvite.link": {"en": "Invitation link", "ru": "Ссылка-приглашение", "cs": "Odkaz s pozvánkou", "pl": "Link z zaproszeniem", "de": "Einladungslink"},
  "clientInvite.copy": {"en": "Copy", "ru": "Копировать", "cs": "Kopírovat", "pl": "Kopiuj", "de": "Kopieren"},
  "clientInvite.copied": {"en": "Copied", "ru": "Скопировано", "cs": "Zkopírováno", "pl": "Skopiowano", "de": "Kopiert"},
  "clientInvite.terms": {"en": "The link works once, until {time}, and only for signing in with {email}. Xtrix doesn't send it: pass it to the client yourself or open it at the desk.", "ru": "Ссылка одноразовая, действует до {time} и только для входа с почтой {email}. Xtrix её не отправляет: передайте клиенту сами или откройте на стойке.", "cs": "Odkaz funguje jednou, do {time}, a jen pro přihlášení s e-mailem {email}. Xtrix ho neposílá: předejte ho klientovi sami nebo ho otevřete na recepci.", "pl": "Link działa jednorazowo, do {time}, i tylko przy logowaniu adresem {email}. Xtrix go nie wysyła: przekaż go klientowi sam lub otwórz w recepcji.", "de": "Der Link funktioniert einmal, bis {time}, und nur für die Anmeldung mit {email}. Xtrix versendet ihn nicht: Geben Sie ihn dem Kunden selbst oder öffnen Sie ihn am Empfang."},
  "clientInvite.failed": {"en": "Could not create the invitation.", "ru": "Не удалось создать приглашение.", "cs": "Pozvánku se nepodařilo vytvořit.", "pl": "Nie udało się utworzyć zaproszenia.", "de": "Die Einladung konnte nicht erstellt werden."},
  'clientConsent.subscribed': {"en": "Agreed to marketing emails", "ru": "Согласен(на) на рекламные письма", "cs": "Souhlasí s marketingovými e-maily", "pl": "Zgoda na e-maile marketingowe", "de": "Hat Marketing-E-Mails zugestimmt"},
  'clientConsent.unsubscribed': {"en": "No marketing emails", "ru": "Рекламные письма отключены", "cs": "Bez marketingových e-mailů", "pl": "Bez e-maili marketingowych", "de": "Keine Marketing-E-Mails"},
  'clientConsent.never': {"en": "Never agreed to marketing emails", "ru": "Согласия на рекламу не давал(а)", "cs": "Nikdy nesouhlasil(a) s marketingovými e-maily", "pl": "Nigdy nie wyraził(a) zgody na e-maile marketingowe", "de": "Hat Marketing-E-Mails nie zugestimmt"},
  'clientConsent.withdraw': {"en": "Withdraw consent", "ru": "Отозвать согласие", "cs": "Odvolat souhlas", "pl": "Wycofaj zgodę", "de": "Einwilligung widerrufen"},
  'clientConsent.withdrawFailed': {"en": "Could not withdraw the consent", "ru": "Не удалось отозвать согласие", "cs": "Souhlas se nepodařilo odvolat", "pl": "Nie udało się wycofać zgody", "de": "Einwilligung konnte nicht widerrufen werden"},
  'notifications.reviews': {"en": "Ask for a review after the visit", "ru": "Просить отзыв после визита", "cs": "Žádat o hodnocení po návštěvě", "pl": "Proś o opinię po wizycie", "de": "Nach dem Besuch um eine Bewertung bitten"},
  'notifications.reviewsHint': {"en": "Two hours after a completed visit the client gets an email to rate it 1–5. Everyone also gets your Google link, whatever the rating. At most once in 30 days per client.", "ru": "Через два часа после завершённого визита клиент получает письмо с просьбой оценить его от 1 до 5. Ссылку на Google получают все, независимо от оценки. Не чаще раза в 30 дней на клиента.", "cs": "Dvě hodiny po dokončené návštěvě dostane klient e-mail s prosbou o hodnocení 1–5. Odkaz na Google dostanou všichni bez ohledu na hodnocení. Nejvýše jednou za 30 dní na klienta.", "pl": "Dwie godziny po zakończonej wizycie klient dostaje e-mail z prośbą o ocenę 1–5. Link do Google dostają wszyscy, niezależnie od oceny. Najwyżej raz na 30 dni na klienta.", "de": "Zwei Stunden nach einem abgeschlossenen Besuch erhält der Kunde eine E-Mail mit der Bitte um eine Bewertung von 1–5. Ihren Google-Link erhalten alle, unabhängig von der Bewertung. Höchstens einmal in 30 Tagen pro Kunde."},
  'notifications.googleReviewUrl': {"en": "Google review link", "ru": "Ссылка на отзывы в Google", "cs": "Odkaz na recenze Google", "pl": "Link do opinii Google", "de": "Google-Bewertungslink"},
  'notifications.googleReviewUrlHint': {"en": "From your Google Business Profile («Ask for reviews»). Every client who answers sees it.", "ru": "Из профиля компании в Google («Попросить отзывы»). Её видит каждый ответивший клиент.", "cs": "Z firemního profilu Google („Požádat o recenze“). Uvidí ho každý klient, který odpoví.", "pl": "Z Profilu Firmy w Google („Poproś o opinie”). Zobaczy go każdy klient, który odpowie.", "de": "Aus Ihrem Google-Unternehmensprofil („Rezensionen anfordern“). Jeder Kunde, der antwortet, sieht ihn."},
  'reviews.title': {"en": "Visit ratings", "ru": "Оценки визитов", "cs": "Hodnocení návštěv", "pl": "Oceny wizyt", "de": "Besuchsbewertungen"},
  'reviews.onlyLow': {"en": "Only low ratings (3 or less)", "ru": "Только низкие (3 и ниже)", "cs": "Jen nízká hodnocení (3 a méně)", "pl": "Tylko niskie oceny (3 i mniej)", "de": "Nur niedrige Bewertungen (3 oder weniger)"},
  'reviews.empty': {"en": "No ratings yet", "ru": "Оценок пока нет", "cs": "Zatím žádná hodnocení", "pl": "Brak ocen", "de": "Noch keine Bewertungen"},
  'reviews.loadError': {"en": "Could not load the ratings", "ru": "Не удалось загрузить оценки", "cs": "Hodnocení se nepodařilo načíst", "pl": "Nie udało się wczytać ocen", "de": "Bewertungen konnten nicht geladen werden"},
  'reviewPage.title': {"en": "Rate your visit", "ru": "Оцените визит", "cs": "Ohodnoťte návštěvu", "pl": "Oceń wizytę", "de": "Bewerten Sie Ihren Besuch"},
  'reviewPage.rating': {"en": "Your rating", "ru": "Ваша оценка", "cs": "Vaše hodnocení", "pl": "Twoja ocena", "de": "Ihre Bewertung"},
  'reviewPage.comment': {"en": "Comment (optional)", "ru": "Комментарий (необязательно)", "cs": "Komentář (nepovinné)", "pl": "Komentarz (opcjonalnie)", "de": "Kommentar (optional)"},
  'reviewPage.send': {"en": "Send", "ru": "Отправить", "cs": "Odeslat", "pl": "Wyślij", "de": "Senden"},
  'reviewPage.sending': {"en": "Sending…", "ru": "Отправляем…", "cs": "Odesílám…", "pl": "Wysyłanie…", "de": "Wird gesendet…"},
  'reviewPage.thanks': {"en": "Thank you for your rating!", "ru": "Спасибо за оценку!", "cs": "Děkujeme za hodnocení!", "pl": "Dziękujemy za ocenę!", "de": "Vielen Dank für Ihre Bewertung!"},
  'reviewPage.google': {"en": "Leave a review on Google", "ru": "Оставить отзыв в Google", "cs": "Napsat recenzi na Googlu", "pl": "Wystaw opinię w Google", "de": "Bewertung bei Google schreiben"},
  'reviewPage.invalid': {"en": "This review link is invalid or has expired.", "ru": "Ссылка на отзыв недействительна или устарела.", "cs": "Odkaz na hodnocení je neplatný nebo vypršel.", "pl": "Link do opinii jest nieprawidłowy lub wygasł.", "de": "Dieser Bewertungslink ist ungültig oder abgelaufen."},
  'reviewPage.missing': {"en": "The link is incomplete. Open it from the email.", "ru": "Ссылка неполная. Откройте её из письма.", "cs": "Odkaz je neúplný. Otevřete ho z e-mailu.", "pl": "Link jest niepełny. Otwórz go z e-maila.", "de": "Der Link ist unvollständig. Öffnen Sie ihn aus der E-Mail."},
  'reviewPage.error': {"en": "Something went wrong. Please try again.", "ru": "Что-то пошло не так. Попробуйте ещё раз.", "cs": "Něco se pokazilo. Zkuste to znovu.", "pl": "Coś poszło nie tak. Spróbuj ponownie.", "de": "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut."},
  'validation.code.invalid_url': {"en": "Enter a web address starting with https://", "ru": "Введите адрес, начинающийся с https://", "cs": "Zadejte adresu začínající https://", "pl": "Podaj adres zaczynający się od https://", "de": "Geben Sie eine Adresse ein, die mit https:// beginnt"},
  'clientConsent.history': {"en": "Consent history", "ru": "История согласия", "cs": "Historie souhlasu", "pl": "Historia zgody", "de": "Verlauf der Einwilligung"},
  'clientConsent.agreed': {"en": "Agreed", "ru": "Дал(а) согласие", "cs": "Souhlasil(a)", "pl": "Wyraził(a) zgodę", "de": "Zugestimmt"},
  'clientConsent.withdrew': {"en": "Withdrew", "ru": "Отозвал(а)", "cs": "Odvolal(a)", "pl": "Wycofał(a)", "de": "Widerrufen"},
  'clientConsent.source.public_booking': {"en": "online booking", "ru": "онлайн-запись", "cs": "online rezervace", "pl": "rezerwacja online", "de": "Online-Buchung"},
  'clientConsent.source.waitlist': {"en": "waiting list", "ru": "лист ожидания", "cs": "čekací listina", "pl": "lista oczekujących", "de": "Warteliste"},
  'clientConsent.source.unsubscribe_link': {"en": "link in an email", "ru": "ссылка в письме", "cs": "odkaz v e-mailu", "pl": "link w e-mailu", "de": "Link in einer E-Mail"},
  'clientConsent.source.owner_request': {"en": "by the salon", "ru": "салоном", "cs": "salonem", "pl": "przez salon", "de": "durch den Salon"},
  'clientDuplicates.title': {"en": "Duplicates", "ru": "Дубли", "cs": "Duplicity", "pl": "Duplikaty", "de": "Duplikate"},
  'clientDuplicates.hint': {"en": "Cards that look like the same person. Choose the card that stays: the other one brings over its visits, notes, loyalty and everything else in this salon. A merge can be undone.", "ru": "Карточки, похожие на одного человека. Выберите, какая остаётся: вторая перенесёт в неё визиты, заметки, лояльность и всё остальное в этом салоне. Слияние можно отменить.", "cs": "Karty, které vypadají jako jeden člověk. Vyberte kartu, která zůstane: druhá do ní přenese návštěvy, poznámky, věrnost a vše ostatní v tomto salonu. Sloučení lze vrátit.", "pl": "Karty, które wyglądają na jedną osobę. Wybierz kartę, która zostaje: druga przeniesie do niej wizyty, notatki, lojalność i resztę w tym salonie. Scalenie można cofnąć.", "de": "Karten, die nach derselben Person aussehen. Wählen Sie die bleibende Karte: Die andere bringt Termine, Notizen, Treue und alles andere in diesem Salon mit. Die Zusammenführung lässt sich rückgängig machen."},
  'clientDuplicates.none': {"en": "No duplicates found.", "ru": "Дублей не найдено.", "cs": "Žádné duplicity.", "pl": "Nie znaleziono duplikatów.", "de": "Keine Duplikate gefunden."},
  'clientDuplicates.reason.phone': {"en": "Same phone", "ru": "Один телефон", "cs": "Stejný telefon", "pl": "Ten sam telefon", "de": "Gleiche Telefonnummer"},
  'clientDuplicates.reason.email': {"en": "Same email", "ru": "Одна почта", "cs": "Stejný e-mail", "pl": "Ten sam e-mail", "de": "Gleiche E-Mail"},
  'clientDuplicates.reason.name_birthday': {"en": "Same name and birthday", "ru": "Одно имя и день рождения", "cs": "Stejné jméno a narozeniny", "pl": "To samo imię i data urodzenia", "de": "Gleicher Name und Geburtstag"},
  'clientDuplicates.mergeInto': {"en": "Merge {merge} into {keep}", "ru": "Слить {merge} в {keep}", "cs": "Sloučit {merge} do {keep}", "pl": "Scal {merge} z {keep}", "de": "{merge} in {keep} zusammenführen"},
  'clientDuplicates.preview': {"en": "What moves", "ru": "Что переедет", "cs": "Co se přesune", "pl": "Co zostanie przeniesione", "de": "Was übertragen wird"},
  'clientDuplicates.nothingMoves': {"en": "The duplicate has no records here yet.", "ru": "У дубля здесь пока нет записей.", "cs": "Duplicita tu zatím nemá žádné záznamy.", "pl": "Duplikat nie ma tu jeszcze żadnych wpisów.", "de": "Das Duplikat hat hier noch keine Einträge."},
  'clientDuplicates.tagsAfter': {"en": "Tags after the merge", "ru": "Теги после слияния", "cs": "Štítky po sloučení", "pl": "Tagi po scaleniu", "de": "Tags nach der Zusammenführung"},
  'clientDuplicates.contactsAdded': {"en": "Added to the kept card", "ru": "Добавятся в карточку", "cs": "Přidá se do zachované karty", "pl": "Zostaną dodane do karty", "de": "Werden der Karte hinzugefügt"},
  'clientDuplicates.contactsNotAdded': {"en": "Not added: the kept card is shared with another salon", "ru": "Не добавятся: карточка общая с другим салоном", "cs": "Nepřidá se: karta je sdílená s jiným salonem", "pl": "Nie zostaną dodane: karta jest wspólna z innym salonem", "de": "Nicht hinzugefügt: Die Karte wird mit einem anderen Salon geteilt"},
  'clientDuplicates.mergeShared': {"en": "The duplicate is also a client of another salon: it stays there as it is.", "ru": "Дубль — клиент и другого салона: там он останется как есть.", "cs": "Duplicita je i klientem jiného salonu: tam zůstane beze změny.", "pl": "Duplikat jest też klientem innego salonu: tam zostanie bez zmian.", "de": "Das Duplikat ist auch Kunde eines anderen Salons: Dort bleibt es unverändert."},
  'clientDuplicates.merge': {"en": "Merge", "ru": "Слить", "cs": "Sloučit", "pl": "Scal", "de": "Zusammenführen"},
  'clientDuplicates.mergeFailed': {"en": "Could not merge the clients", "ru": "Не удалось слить клиентов", "cs": "Klienty se nepodařilo sloučit", "pl": "Nie udało się scalić klientów", "de": "Kunden konnten nicht zusammengeführt werden"},
  'clientDuplicates.recent': {"en": "Recent merges", "ru": "Последние слияния", "cs": "Poslední sloučení", "pl": "Ostatnie scalenia", "de": "Letzte Zusammenführungen"},
  'clientDuplicates.merged': {"en": "{merge} merged into {keep}", "ru": "{merge} слит в {keep}", "cs": "{merge} sloučen do {keep}", "pl": "{merge} scalony z {keep}", "de": "{merge} in {keep} zusammengeführt"},
  'clientDuplicates.undo': {"en": "Undo", "ru": "Отменить", "cs": "Vrátit", "pl": "Cofnij", "de": "Rückgängig"},
  'clientDuplicates.undoFailed': {"en": "Could not undo the merge", "ru": "Не удалось отменить слияние", "cs": "Sloučení se nepodařilo vrátit", "pl": "Nie udało się cofnąć scalenia", "de": "Zusammenführung konnte nicht rückgängig gemacht werden"},
  'clientDuplicates.area.visits': {"en": "Visits", "ru": "Визиты", "cs": "Návštěvy", "pl": "Wizyty", "de": "Termine"},
  'clientDuplicates.area.notes': {"en": "Notes", "ru": "Заметки", "cs": "Poznámky", "pl": "Notatki", "de": "Notizen"},
  'clientDuplicates.area.field_values': {"en": "Salon fields", "ru": "Поля салона", "cs": "Pole salonu", "pl": "Pola salonu", "de": "Salonfelder"},
  'clientDuplicates.area.consents': {"en": "Consents", "ru": "Согласия", "cs": "Souhlasy", "pl": "Zgody", "de": "Einwilligungen"},
  'clientDuplicates.area.loyalty': {"en": "Loyalty records", "ru": "Операции лояльности", "cs": "Záznamy věrnosti", "pl": "Operacje lojalnościowe", "de": "Treuebuchungen"},
  'clientDuplicates.area.cashback': {"en": "Cashback balances", "ru": "Балансы кэшбэка", "cs": "Zůstatky cashbacku", "pl": "Salda cashbacku", "de": "Cashback-Guthaben"},
  'clientDuplicates.area.conversations': {"en": "Chats", "ru": "Чаты", "cs": "Chaty", "pl": "Czaty", "de": "Chats"},
  'clientDuplicates.area.telegram': {"en": "Telegram links", "ru": "Привязки Telegram", "cs": "Propojení Telegramu", "pl": "Powiązania Telegrama", "de": "Telegram-Verknüpfungen"},
  'clientDuplicates.area.waitlist': {"en": "Waiting list", "ru": "Лист ожидания", "cs": "Čekací listina", "pl": "Lista oczekujących", "de": "Warteliste"},
  'clientDuplicates.area.questionnaires': {"en": "Questionnaires", "ru": "Анкеты", "cs": "Dotazníky", "pl": "Ankiety", "de": "Fragebögen"},
  'clientDuplicates.area.online_bookings': {"en": "Online bookings", "ru": "Онлайн-записи", "cs": "Online rezervace", "pl": "Rezerwacje online", "de": "Online-Buchungen"},
  'clientDuplicates.area.product_usage': {"en": "Product usage", "ru": "Расход материалов", "cs": "Spotřeba materiálu", "pl": "Zużycie materiałów", "de": "Materialverbrauch"},
  'clientDuplicates.area.specialists': {"en": "Specialist links", "ru": "Связи со специалистами", "cs": "Vazby na specialisty", "pl": "Powiązania ze specjalistami", "de": "Spezialisten-Verknüpfungen"},
  'clientSegments.segment': {"en": "Segment", "ru": "Сегмент", "cs": "Segment", "pl": "Segment", "de": "Segment"},
  'clientSegments.all': {"en": "All clients", "ru": "Все клиенты", "cs": "Všichni klienti", "pl": "Wszyscy klienci", "de": "Alle Kunden"},
  'clientSegments.new': {"en": "New", "ru": "Новые", "cs": "Noví", "pl": "Nowi", "de": "Neu"},
  'clientSegments.returning': {"en": "Coming back", "ru": "Вернувшиеся", "cs": "Vracející se", "pl": "Powracający", "de": "Wiederkehrend"},
  'clientSegments.lost': {"en": "Lost (60 days)", "ru": "Потерянные (60 дней)", "cs": "Ztracení (60 dní)", "pl": "Utraceni (60 dni)", "de": "Verloren (60 Tage)"},
  'clientSegments.sleeping': {"en": "Asleep by their rhythm", "ru": "Спящие по своему ритму", "cs": "Spící podle svého rytmu", "pl": "Uśpieni według swojego rytmu", "de": "Nach eigenem Rhythmus eingeschlafen"},
  'clientSegments.no_next_visit': {"en": "No next visit", "ru": "Без следующей записи", "cs": "Bez další návštěvy", "pl": "Bez kolejnej wizyty", "de": "Ohne nächsten Termin"},
  'clientSegments.birthday_week': {"en": "Birthday this week", "ru": "ДР на этой неделе", "cs": "Narozeniny tento týden", "pl": "Urodziny w tym tygodniu", "de": "Geburtstag diese Woche"},
  'clientSegments.vip': {"en": "VIP", "ru": "VIP", "cs": "VIP", "pl": "VIP", "de": "VIP"},
  'clientSegments.no_show': {"en": "With a no-show", "ru": "С неявкой", "cs": "S nedostavením", "pl": "Z nieobecnością", "de": "Mit Nichterscheinen"},
  'clientSegments.debtors': { en: 'Owe for a visit', ru: 'Должны за визит', cs: 'Dluží za návštěvu', pl: 'Zalegają za wizytę', de: 'Schulden für einen Termin' },
  'clientSegments.saved': {"en": "Saved segments", "ru": "Сохранённые сегменты", "cs": "Uložené segmenty", "pl": "Zapisane segmenty", "de": "Gespeicherte Segmente"},
  'clientSegments.saveAs': {"en": "Save as segment", "ru": "Сохранить как сегмент", "cs": "Uložit jako segment", "pl": "Zapisz jako segment", "de": "Als Segment speichern"},
  'clientSegments.name': {"en": "Segment name", "ru": "Название сегмента", "cs": "Název segmentu", "pl": "Nazwa segmentu", "de": "Segmentname"},
  'clientSegments.delete': {"en": "Delete segment", "ru": "Удалить сегмент", "cs": "Smazat segment", "pl": "Usuń segment", "de": "Segment löschen"},
  'clientSegments.saveFailed': {"en": "Could not save the segment", "ru": "Не удалось сохранить сегмент", "cs": "Segment se nepodařilo uložit", "pl": "Nie udało się zapisać segmentu", "de": "Segment konnte nicht gespeichert werden"},
  'clients.tagFilter': {"en": "Tag", "ru": "Тег", "cs": "Štítek", "pl": "Tag", "de": "Tag"},
  'clients.tagFilterAll': {"en": "All tags", "ru": "Все теги", "cs": "Všechny štítky", "pl": "Wszystkie tagi", "de": "Alle Tags"},
  'clients.select': {"en": "Select", "ru": "Выбрать", "cs": "Vybrat", "pl": "Zaznacz", "de": "Auswählen"},
  'clients.selectAll': {"en": "Select all on this page", "ru": "Выбрать всех на странице", "cs": "Vybrat vše na stránce", "pl": "Zaznacz wszystkich na stronie", "de": "Alle auf dieser Seite auswählen"},
  'clients.tagBulkInput': {"en": "Tag for the selected clients", "ru": "Тег для выбранных клиентов", "cs": "Štítek pro vybrané klienty", "pl": "Tag dla zaznaczonych klientów", "de": "Tag für die ausgewählten Kunden"},
  'clients.tagBulkAdd': {"en": "Add tag", "ru": "Добавить тег", "cs": "Přidat štítek", "pl": "Dodaj tag", "de": "Tag hinzufügen"},
  'clients.tagBulkRemove': {"en": "Remove tag", "ru": "Снять тег", "cs": "Odebrat štítek", "pl": "Usuń tag", "de": "Tag entfernen"},
  'clients.tagBulkDone': {"en": "Changed {count} clients", "ru": "Изменено клиентов: {count}", "cs": "Změněno klientů: {count}", "pl": "Zmieniono klientów: {count}", "de": "{count} Kunden geändert"},
  'clients.tagBulkFailed': {"en": "Could not change the tags", "ru": "Не удалось изменить теги", "cs": "Štítky se nepodařilo změnit", "pl": "Nie udało się zmienić tagów", "de": "Tags konnten nicht geändert werden"},
  'clientTags.title': {"en": "Client tags", "ru": "Теги клиентов", "cs": "Štítky klientů", "pl": "Tagi klientów", "de": "Kunden-Tags"},
  'clientTags.hint': {"en": "Colours show in the client card. Rename or remove a tag here and it changes for every client.", "ru": "Цвет виден в карточке клиента. Переименование и удаление тега здесь меняют его у всех клиентов.", "cs": "Barva se zobrazuje v kartě klienta. Přejmenování nebo odebrání štítku zde ho změní u všech klientů.", "pl": "Kolor widać w karcie klienta. Zmiana nazwy lub usunięcie tagu tutaj zmienia go u wszystkich klientów.", "de": "Die Farbe erscheint in der Kundenkarte. Umbenennen oder Entfernen hier ändert den Tag bei allen Kunden."},
  'clientTags.empty': {"en": "No tags yet: add them in a client card or to several clients in the list.", "ru": "Тегов пока нет: добавьте их в карточке клиента или сразу нескольким в списке.", "cs": "Zatím žádné štítky: přidejte je v kartě klienta nebo více klientům v seznamu.", "pl": "Brak tagów: dodaj je w karcie klienta lub kilku klientom na liście.", "de": "Noch keine Tags: fügen Sie sie in der Kundenkarte oder mehreren Kunden in der Liste hinzu."},
  'clientTags.clients': {"en": "{count} clients", "ru": "Клиентов: {count}", "cs": "Klientů: {count}", "pl": "Klientów: {count}", "de": "{count} Kunden"},
  'clientTags.colour': {"en": "Colour", "ru": "Цвет", "cs": "Barva", "pl": "Kolor", "de": "Farbe"},
  'clientTags.noColour': {"en": "No colour", "ru": "Без цвета", "cs": "Bez barvy", "pl": "Bez koloru", "de": "Ohne Farbe"},
  'clientTags.color.amber': {"en": "Amber", "ru": "Янтарный", "cs": "Jantarová", "pl": "Bursztynowy", "de": "Bernstein"},
  'clientTags.color.blue': {"en": "Blue", "ru": "Синий", "cs": "Modrá", "pl": "Niebieski", "de": "Blau"},
  'clientTags.color.green': {"en": "Green", "ru": "Зелёный", "cs": "Zelená", "pl": "Zielony", "de": "Grün"},
  'clientTags.color.pink': {"en": "Pink", "ru": "Розовый", "cs": "Růžová", "pl": "Różowy", "de": "Rosa"},
  'clientTags.color.red': {"en": "Red", "ru": "Красный", "cs": "Červená", "pl": "Czerwony", "de": "Rot"},
  'clientTags.rename': {"en": "Rename", "ru": "Переименовать", "cs": "Přejmenovat", "pl": "Zmień nazwę", "de": "Umbenennen"},
  'clientTags.newName': {"en": "New name", "ru": "Новое название", "cs": "Nový název", "pl": "Nowa nazwa", "de": "Neuer Name"},
  'clientTags.remove': {"en": "Remove", "ru": "Удалить", "cs": "Odebrat", "pl": "Usuń", "de": "Entfernen"},
  'clientTags.removeConfirm': {"en": "Remove from {count} clients", "ru": "Снять у клиентов: {count}", "cs": "Odebrat u klientů: {count}", "pl": "Usuń u klientów: {count}", "de": "Bei {count} Kunden entfernen"},
  'clientTags.saveFailed': {"en": "Could not change the tag", "ru": "Не удалось изменить тег", "cs": "Štítek se nepodařilo změnit", "pl": "Nie udało się zmienić tagu", "de": "Tag konnte nicht geändert werden"},
  'clientWorkspace.noTags': { en: 'No tags yet', ru: 'Тегов пока нет', cs: 'Zatím žádné štítky', pl: 'Brak tagów', de: 'Noch keine Tags' },
  'clientWorkspace.tagPlaceholder': { en: 'Add a tag', ru: 'Добавить тег', cs: 'Přidat štítek', pl: 'Dodaj tag', de: 'Tag hinzufügen' },
  'clientWorkspace.addTag': { en: 'Add', ru: 'Добавить', cs: 'Přidat', pl: 'Dodaj', de: 'Hinzufügen' },
  'clientWorkspace.preferences': { en: 'Preferences', ru: 'Предпочтения', cs: 'Preference', pl: 'Preferencje', de: 'Präferenzen' },
  'clientWorkspace.preferencesPlaceholder': { en: 'Anything the team should know before a visit', ru: 'Что команде важно знать до визита', cs: 'Co má tým vědět před návštěvou', pl: 'Co zespół powinien wiedzieć przed wizytą', de: 'Was das Team vor dem Termin wissen sollte' },
  'clientWorkspace.saveProfile': { en: 'Save tags and preferences', ru: 'Сохранить теги и предпочтения', cs: 'Uložit štítky a preference', pl: 'Zapisz tagi i preferencje', de: 'Tags und Präferenzen speichern' },
  'clientWorkspace.profileError': { en: 'Could not save tags and preferences', ru: 'Не удалось сохранить теги и предпочтения', cs: 'Štítky a preference se nepodařilo uložit', pl: 'Nie udało się zapisać tagów i preferencji', de: 'Tags und Präferenzen konnten nicht gespeichert werden' },
  'clientWorkspace.forbidden': { en: 'You do not have permission to change this client', ru: 'Недостаточно прав для изменения клиента', cs: 'Nemáte oprávnění měnit tohoto klienta', pl: 'Nie masz uprawnień do zmiany tego klienta', de: 'Sie haben keine Berechtigung, diesen Kunden zu ändern' },
  'clientWorkspace.dataUnavailable': { en: 'This section is unavailable', ru: 'Этот раздел недоступен', cs: 'Tato část není dostupná', pl: 'Ta sekcja jest niedostępna', de: 'Dieser Bereich ist nicht verfügbar' },
  
  'services.subtitle': { en: 'Your service catalogue, with duration and pricing.', ru: 'Каталог услуг, длительность и стоимость.', cs: 'Katalog služeb, délka a ceny.', pl: 'Katalog usług, czas trwania i ceny.', de: 'Ihr Leistungskatalog mit Dauer und Preisen.' },
  'services.editService': { en: 'Edit service', ru: 'Редактирование услуги', cs: 'Upravit službu', pl: 'Edytuj usługę', de: 'Leistung bearbeiten' },
  'services.title': { en: 'Services', ru: 'Услуги', cs: 'Služby', pl: 'Usługi', de: 'Leistungen' },
  'services.stats.total': {"en":"All services","ru":"Все услуги","cs":"Všechny služby", "pl": "Wszystkie usługi", "de": "Alle Leistungen"},
  'services.stats.avgPrice': {"en":"Average price","ru":"Средняя цена","cs":"Průměrná cena", "pl": "Średnia cena", "de": "Durchschnittspreis"},
  'services.stats.avgDuration': {"en":"Average length","ru":"Средняя длительность","cs":"Průměrná délka", "pl": "Średni czas trwania", "de": "Durchschnittliche Dauer"},
  'services.addService': { en: 'Add Service', ru: 'Добавить услугу', cs: 'Přidat službu', pl: 'Dodaj usługę', de: 'Leistung hinzufügen' },
  'services.searchPlaceholder': { en: 'Search by service name...', ru: 'Поиск по названию услуги...', cs: 'Hledat podle názvu služby...', pl: 'Szukaj według nazwy usługi...', de: 'Nach Leistungsname suchen...' },
  'services.allServices': { en: 'All Services', ru: 'Все услуги', cs: 'Všechny služby', pl: 'Wszystkie usługi', de: 'Alle Leistungen' },
  'services.activeOnly': { en: 'Active Only', ru: 'Только активные', cs: 'Pouze aktivní', pl: 'Tylko aktywne', de: 'Nur aktive' },
  'services.inactiveOnly': { en: 'Inactive Only', ru: 'Только неактивные', cs: 'Pouze neaktivní', pl: 'Tylko nieaktywne', de: 'Nur inaktive' },
  'services.clearFilters': { en: 'Clear filters', ru: 'Очистить фильтры', cs: 'Vymazat filtry', pl: 'Wyczyść filtry', de: 'Filter zurücksetzen' },
  'services.noServicesMatch': { en: 'No services match your filters', ru: 'Нет услуг, соответствующих фильтрам', cs: 'Žádné služby neodpovídají filtru', pl: 'Żadne usługi nie pasują do filtrów', de: 'Keine Leistungen entsprechen Ihren Filtern' },
  'services.noServicesFound': { en: 'No services found', ru: 'Услуги не найдены', cs: 'Služby nenalezeny', pl: 'Nie znaleziono usług', de: 'Keine Leistungen gefunden' },
  'services.name': { en: 'Name', ru: 'Название', cs: 'Název', pl: 'Nazwa', de: 'Name' },
  'services.duration': { en: 'Duration', ru: 'Длительность', cs: 'Délka trvání', pl: 'Czas trwania', de: 'Dauer' },
  'services.price': { en: 'Price', ru: 'Цена', cs: 'Cena', pl: 'Cena', de: 'Preis' },
  'services.status': { en: 'Status', ru: 'Статус', cs: 'Stav', pl: 'Status', de: 'Status' },
  'services.active': { en: 'Active', ru: 'Активна', cs: 'Aktivní', pl: 'Aktywna', de: 'Aktiv' },
  'services.inactive': { en: 'Inactive', ru: 'Неактивна', cs: 'Neaktivní', pl: 'Nieaktywna', de: 'Inaktiv' },
  'services.min': { en: 'min', ru: 'мин', cs: 'min', pl: 'min', de: 'min' },
  
  'visits.title': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy', pl: 'Wizyty', de: 'Termine' },
  'visits.editVisit': { en: 'Edit visit', ru: 'Редактирование визита', cs: 'Upravit návštěvu', pl: 'Edytuj wizytę', de: 'Termin bearbeiten' },
  'visits.newVisit': { en: 'New Visit', ru: 'Новый визит', cs: 'Nová návštěva', pl: 'Nowa wizyta', de: 'Neuer Termin' },
  'visits.searchPlaceholder': { en: 'Search by service or client name...', ru: 'Поиск по услуге или клиенту...', cs: 'Hledat podle služby nebo klienta...', pl: 'Szukaj według usługi lub klienta...', de: 'Nach Leistung oder Kunde suchen...' },
  'visits.allStatuses': { en: 'All Statuses', ru: 'Все статусы', cs: 'Všechny stavy', pl: 'Wszystkie statusy', de: 'Alle Status' },
  'visits.planned': { en: 'Planned', ru: 'Запланирован', cs: 'Plánováno', pl: 'Zaplanowana', de: 'Geplant' },
  'visits.inProgress': { en: 'In Progress', ru: 'В процессе', cs: 'Probíhá', pl: 'W trakcie', de: 'Läuft' },
  'visits.completed': { en: 'Completed', ru: 'Завершен', cs: 'Dokončeno', pl: 'Zakończona', de: 'Abgeschlossen' },
  'visits.cancelled': { en: 'Cancelled', ru: 'Отменен', cs: 'Zrušeno', pl: 'Anulowana', de: 'Storniert' },
  'visits.clearFilters': { en: 'Clear filters', ru: 'Очистить фильтры', cs: 'Vymazat filtry', pl: 'Wyczyść filtry', de: 'Filter zurücksetzen' },
  'visits.fromDate': { en: 'From date', ru: 'С даты', cs: 'Od data', pl: 'Od daty', de: 'Von Datum' },
  'visits.toDate': { en: 'To date', ru: 'По дату', cs: 'Do data', pl: 'Do daty', de: 'Bis Datum' },
  'visits.noVisitsMatch': { en: 'No visits match your filters', ru: 'Нет визитов, соответствующих фильтрам', cs: 'Žádné návštěvy neodpovídají filtru', pl: 'Żadne wizyty nie pasują do filtrów', de: 'Keine Termine entsprechen Ihren Filtern' },
  'visits.noVisitsFound': { en: 'No visits found', ru: 'Визиты не найдены', cs: 'Návštěvy nenalezeny', pl: 'Nie znaleziono wizyt', de: 'Keine Termine gefunden' },
  'visits.date': { en: 'Date', ru: 'Дата', cs: 'Datum', pl: 'Data', de: 'Datum' },
  'visits.service': { en: 'Service', ru: 'Услуга', cs: 'Služba', pl: 'Usługa', de: 'Leistung' },
  'visits.specialist': { en: 'Specialist', ru: 'Специалист', cs: 'Specialista', pl: 'Specjalista', de: 'Spezialist' },
  'visits.status': { en: 'Status', ru: 'Статус', cs: 'Stav', pl: 'Status', de: 'Status' },
  'visits.client': { en: 'Client', ru: 'Клиент', cs: 'Klient', pl: 'Klient', de: 'Kunde' },
  'visits.clientList': { en: 'Client List', ru: 'Список клиентов', cs: 'Seznam klientů', pl: 'Lista klientów', de: 'Kundenliste' },
  'visits.clientSearch': { en: 'Search Client', ru: 'Поиск клиента', cs: 'Vyhledat klienta', pl: 'Wyszukaj klienta', de: 'Kunde suchen' },
  'visits.searchClientPlaceholder': { en: 'Phone, email or client name...', ru: 'Телефон, email или имя клиента...', cs: 'Telefon, email nebo jméno klienta...', pl: 'Telefon, e-mail lub imię klienta...', de: 'Telefon, E-Mail oder Kundenname...' },
  'visits.clientNotFound': { en: 'No such client among yours', ru: 'Среди ваших клиентов такого нет', cs: 'Mezi vašimi klienty takový není', pl: 'Nie ma takiego klienta wśród Twoich klientów', de: 'Kein solcher Kunde unter Ihren Kunden' },
  'visits.newClientOption': { en: 'New client: {name}', ru: 'Новый клиент: {name}', cs: 'Nový klient: {name}', pl: 'Nowy klient: {name}', de: 'Neuer Kunde: {name}' },
  'visits.newClientNote': { en: 'New client “{name}” is saved together with the visit.', ru: 'Новый клиент «{name}» сохранится вместе с визитом.', cs: 'Nový klient „{name}“ se uloží spolu s návštěvou.', pl: 'Nowy klient „{name}” zostanie zapisany razem z wizytą.', de: 'Neuer Kunde „{name}“ wird zusammen mit dem Termin gespeichert.' },
  'visits.newClientPhone': { en: 'New client\'s phone (optional)', ru: 'Телефон нового клиента (необязательно)', cs: 'Telefon nového klienta (nepovinné)', pl: 'Telefon nowego klienta (opcjonalnie)', de: 'Telefon des neuen Kunden (optional)' },
  'visits.searching': { en: 'Searching...', ru: 'Поиск...', cs: 'Vyhledávání...', pl: 'Wyszukiwanie...', de: 'Suche läuft...' },
  'visits.clientFromOtherBusiness': { en: 'Client from another business', ru: 'Клиент из другого бизнеса', cs: 'Klient z jiného podniku', pl: 'Klient z innej firmy', de: 'Kunde aus einem anderen Unternehmen' },
  'visits.addToMyBusiness': { en: 'Add to my business', ru: 'Добавить в мой бизнес', cs: 'Přidat do mého podniku', pl: 'Dodaj do mojej firmy', de: 'Zu meinem Unternehmen hinzufügen' },
  'visits.basicMedicalInfo': { en: 'Basic Medical Information', ru: 'Базовая медицинская информация', cs: 'Základní lékařské informace', pl: 'Podstawowe informacje medyczne', de: 'Grundlegende medizinische Informationen' },
  'visits.serviceName': { en: 'Service Name (if custom)', ru: 'Название услуги (если нестандартная)', cs: 'Název služby (pokud vlastní)', pl: 'Nazwa usługi (jeśli własna)', de: 'Leistungsname (falls individuell)' },
  'visits.startDateTime': { en: 'Start Date & Time', ru: 'Дата и время начала', cs: 'Datum a čas začátku', pl: 'Data i godzina rozpoczęcia', de: 'Datum und Uhrzeit des Beginns' },
  'visits.endDateTime': { en: 'End Date & Time', ru: 'Дата и время окончания', cs: 'Datum a čas konce', pl: 'Data i godzina zakończenia', de: 'Datum und Uhrzeit des Endes' },
  'visits.price': { en: 'Price', ru: 'Цена', cs: 'Cena', pl: 'Cena', de: 'Preis' },
  'visits.notes': { en: 'Notes', ru: 'Примечания', cs: 'Poznámky', pl: 'Notatki', de: 'Notizen' },
  'visits.selectClient': { en: 'Select client...', ru: 'Выберите клиента...', cs: 'Vyberte klienta...', pl: 'Wybierz klienta...', de: 'Kunde auswählen...' },
  'visits.selectService': { en: 'Select service...', ru: 'Выберите услугу...', cs: 'Vyberte službu...', pl: 'Wybierz usługę...', de: 'Leistung auswählen...' },
  'visits.createVisit': { en: 'Create Visit', ru: 'Создать визит', cs: 'Vytvořit návštěvu', pl: 'Utwórz wizytę', de: 'Termin erstellen' },
  'visits.updateVisit': { en: 'Update Visit', ru: 'Обновить визит', cs: 'Aktualizovat návštěvu', pl: 'Zaktualizuj wizytę', de: 'Termin aktualisieren' },
  'visits.timesInZone': { en: 'Times in the salon time zone ({zone})', ru: 'Время — в поясе салона ({zone})', cs: 'Časy v časovém pásmu salonu ({zone})', pl: 'Godziny w strefie czasowej salonu ({zone})', de: 'Zeiten in der Zeitzone des Salons ({zone})' },
  'visits.addService': { en: 'Add service', ru: 'Добавить услугу', cs: 'Přidat službu', pl: 'Dodaj usługę', de: 'Leistung hinzufügen' },
  'visits.removeService': { en: 'Remove service', ru: 'Убрать услугу', cs: 'Odebrat službu', pl: 'Usuń usługę', de: 'Leistung entfernen' },
  'visits.moveServiceUp': { en: 'Move up', ru: 'Выше', cs: 'Nahoru', pl: 'W górę', de: 'Nach oben' },
  'visits.moveServiceDown': { en: 'Move down', ru: 'Ниже', cs: 'Dolů', pl: 'W dół', de: 'Nach unten' },
  'visits.chainHint': { en: 'Services run one after another from the start time. The server calculates the end, duration and total.', ru: 'Услуги идут подряд от времени начала. Конец, длительность и сумму считает сервер.', cs: 'Služby jdou po sobě od času začátku. Konec, délku a celkovou cenu počítá server.', pl: 'Usługi następują jedna po drugiej od godziny rozpoczęcia. Koniec, czas trwania i łączną cenę wylicza serwer.', de: 'Die Leistungen folgen ab der Startzeit nacheinander. Ende, Dauer und Gesamtpreis berechnet der Server.' },
  'visits.sameTimeAsPrevious': { en: 'At the same time as the previous service', ru: 'Одновременно с предыдущей услугой', cs: 'Současně s předchozí službou', pl: 'Jednocześnie z poprzednią usługą', de: 'Gleichzeitig mit der vorherigen Leistung' },
  'visits.moreOptions': { en: 'More options', ru: 'Дополнительно', cs: 'Další možnosti', pl: 'Więcej opcji', de: 'Weitere Optionen' },
  'visits.moreOptionsHint': { en: 'Own service name, gift certificate, loyalty points', ru: 'Своё название услуги, подарочный сертификат, баллы', cs: 'Vlastní název služby, dárkový poukaz, body', pl: 'Własna nazwa usługi, bon podarunkowy, punkty', de: 'Eigener Leistungsname, Geschenkgutschein, Punkte' },
  'visits.created': { en: 'Visit created', ru: 'Визит создан', cs: 'Návštěva vytvořena', pl: 'Wizyta została utworzona', de: 'Termin erstellt' },
  'visits.openVisit': { en: 'Open visit', ru: 'Открыть визит', cs: 'Otevřít návštěvu', pl: 'Otwórz wizytę', de: 'Termin öffnen' },
  'visits.itemsIncomplete': { en: 'Choose a service for every row', ru: 'Выберите услугу в каждой строке', cs: 'Vyberte službu v každém řádku', pl: 'Wybierz usługę w każdym wierszu', de: 'Wählen Sie in jeder Zeile eine Leistung aus' },
  'visits.chainTotal': { en: 'Total', ru: 'Итого', cs: 'Celkem', pl: 'Razem', de: 'Gesamt' },
  'visits.chainDuration': { en: 'Total duration', ru: 'Общая длительность', cs: 'Celková délka', pl: 'Łączny czas trwania', de: 'Gesamtdauer' },
  'visits.chainEnd': { en: 'Ends around', ru: 'Окончание около', cs: 'Konec kolem', pl: 'Zakończenie około', de: 'Ende ca.' },
  'promoCodes.title': { en: 'Promo codes', ru: 'Промокоды', cs: 'Promo kódy', pl: 'Kody rabatowe', de: 'Aktionscodes' },
  'promoCodes.hint': { en: 'A code takes its discount off a visit at payment. Codes and bonuses together stay under the program limit; one code per visit.', ru: 'Код снимает скидку с визита при оплате. Коды и бонусы вместе — не больше лимита программы; один код на визит.', cs: 'Kód odečte slevu z návštěvy při platbě. Kódy a bonusy dohromady nepřesáhnou limit programu; jeden kód na návštěvu.', pl: 'Kod odejmuje rabat od wizyty przy płatności. Kody i bonusy razem nie przekraczają limitu programu; jeden kod na wizytę.', de: 'Ein Code zieht beim Bezahlen einen Rabatt vom Termin ab. Codes und Boni zusammen bleiben im Programmlimit; ein Code pro Termin.' },
  'promoCodes.empty': { en: 'No codes yet.', ru: 'Кодов пока нет.', cs: 'Zatím žádné kódy.', pl: 'Na razie brak kodów.', de: 'Noch keine Codes.' },
  'promoCodes.failed': { en: 'The code was not saved', ru: 'Код не сохранился', cs: 'Kód se neuložil', pl: 'Kod nie został zapisany', de: 'Der Code wurde nicht gespeichert' },
  'promoCodes.uses': { en: 'Used', ru: 'Применён', cs: 'Použit', pl: 'Użyty', de: 'Benutzt' },
  'promoCodes.until': { en: 'until', ru: 'до', cs: 'do', pl: 'do', de: 'bis' },
  'promoCodes.active': { en: 'Active', ru: 'Действует', cs: 'Aktivní', pl: 'Aktywny', de: 'Aktiv' },
  'promoCodes.code': { en: 'Code', ru: 'Код', cs: 'Kód', pl: 'Kod', de: 'Code' },
  'promoCodes.kind': { en: 'Kind', ru: 'Вид', cs: 'Druh', pl: 'Rodzaj', de: 'Art' },
  'promoCodes.kindPercent': { en: 'Percent of the price', ru: 'Процент от цены', cs: 'Procento z ceny', pl: 'Procent ceny', de: 'Prozent vom Preis' },
  'promoCodes.kindAmount': { en: 'Amount in the salon currency', ru: 'Сумма в валюте салона', cs: 'Částka v měně salonu', pl: 'Kwota w walucie salonu', de: 'Betrag in Salonwährung' },
  'promoCodes.value': { en: 'Discount', ru: 'Скидка', cs: 'Sleva', pl: 'Rabat', de: 'Rabatt' },
  'promoCodes.endsOn': { en: 'Valid until', ru: 'Действует до', cs: 'Platí do', pl: 'Ważny do', de: 'Gültig bis' },
  'promoCodes.maxUses': { en: 'Uses in total', ru: 'Всего применений', cs: 'Použití celkem', pl: 'Użyć łącznie', de: 'Einlösungen insgesamt' },
  'promoCodes.oncePerClient': { en: 'Once per client', ru: 'Один раз на клиента', cs: 'Jednou na klienta', pl: 'Raz na klienta', de: 'Einmal pro Kunde' },
  'promoCodes.add': { en: 'Add code', ru: 'Добавить код', cs: 'Přidat kód', pl: 'Dodaj kod', de: 'Code hinzufügen' },
  'loyalty.promoCodes': { en: 'Promo codes', ru: 'Промокоды', cs: 'Promo kódy', pl: 'Kody rabatowe', de: 'Aktionscodes' },
  'referrals.title': { en: 'Referral', ru: 'Приглашение', cs: 'Doporučení', pl: 'Polecenie', de: 'Empfehlung' },
  'referrals.whoBrought': { en: 'Who brought them', ru: 'Кто привёл', cs: 'Kdo přivedl', pl: 'Kto polecił', de: 'Wer hat geworben' },
  'referrals.broughtBy': { en: 'Brought by', ru: 'Привёл(а)', cs: 'Přivedl(a)', pl: 'Polecił(a)', de: 'Geworben von' },
  'referrals.clear': { en: 'Clear', ru: 'Убрать', cs: 'Odebrat', pl: 'Usuń', de: 'Entfernen' },
  'referrals.brought': { en: 'Brought to the salon', ru: 'Привёл(а) в салон', cs: 'Přivedl(a) do salonu', pl: 'Polecił(a) do salonu', de: 'In den Salon gebracht' },
  'referrals.rewarded': { en: 'reward paid', ru: 'награда начислена', cs: 'odměna připsána', pl: 'nagroda przyznana', de: 'Prämie gutgeschrieben' },
  'referrals.waiting': { en: 'waiting for the first visit', ru: 'ждём первого визита', cs: 'čeká se na první návštěvu', pl: 'czekamy na pierwszą wizytę', de: 'wartet auf den ersten Termin' },
  'referrals.failed': { en: 'The referral was not saved', ru: 'Приглашение не сохранилось', cs: 'Doporučení se neuložilo', pl: 'Polecenie nie zostało zapisane', de: 'Die Empfehlung wurde nicht gespeichert' },
  'loyalty.referral_cashback': { en: 'Cashback for bringing a friend', ru: 'Кешбэк за приглашённого друга', cs: 'Cashback za přivedeného přítele', pl: 'Cashback za poleconego znajomego', de: 'Cashback für geworbene Freunde' },
  'loyalty.referral_cashback_hint': { en: 'In the salon currency, paid to whoever brought a client after that client’s first completed visit. Cashback and hybrid programs only.', ru: 'В валюте салона; начисляется пригласившему после первого пришедшего визита друга. Только для программ с кешбэком.', cs: 'V měně salonu; připíše se doporučiteli po první dokončené návštěvě přítele. Jen pro programy s cashbackem.', pl: 'W walucie salonu; przyznawany polecającemu po pierwszej odbytej wizycie znajomego. Tylko programy z cashbackiem.', de: 'In Salonwährung; wird dem Werber nach dem ersten abgeschlossenen Termin gutgeschrieben. Nur Programme mit Cashback.' },
  'visits.promoCode': { en: 'Promo code', ru: 'Промокод', cs: 'Promo kód', pl: 'Kod rabatowy', de: 'Aktionscode' },
  'visits.promoCodeHint': { en: 'Applied when the visit is saved, before bonuses; both together stay under the loyalty limit', ru: 'Применится при сохранении, до бонусов; вместе они не больше лимита лояльности', cs: 'Uplatní se při uložení, před bonusy; dohromady nepřesáhnou limit věrnostního programu', pl: 'Zostanie zastosowany przy zapisie, przed bonusami; razem nie przekroczą limitu lojalności', de: 'Wird beim Speichern vor den Boni angewendet; zusammen bleiben sie im Treue-Limit' },
  'visits.selectPaymentMethod': { en: 'Select payment method', ru: 'Выберите способ оплаты', cs: 'Vyberte způsob platby', pl: 'Wybierz metodę płatności', de: 'Zahlungsart auswählen' },
  'visits.paymentOther': { en: 'Other', ru: 'Другое', cs: 'Jiné', pl: 'Inna', de: 'Andere' },
  
  'calendar.view': { en: 'Calendar view', ru: 'Вид календаря', cs: 'Zobrazení kalendáře', pl: 'Widok kalendarza', de: 'Kalenderansicht' },
  'calendar.timeGrid': { en: 'Day schedule, all 24 hours', ru: 'Расписание дня, все 24 часа', cs: 'Denní rozvrh, všech 24 hodin', pl: 'Plan dnia, wszystkie 24 godziny', de: 'Tagesplan, alle 24 Stunden' },
  'calendar.title': { en: 'Calendar', ru: 'Календарь', cs: 'Kalendář', pl: 'Kalendarz', de: 'Kalender' },
  'calendar.simpleViewDescription': { en: 'Click on a date to create a visit, or click on an existing visit to edit it.', ru: 'Нажмите на дату, чтобы создать визит, или нажмите на существующий визит, чтобы отредактировать его.', cs: 'Klikněte na datum pro vytvoření návštěvy nebo klikněte na existující návštěvu pro úpravu.', pl: 'Kliknij datę, aby utworzyć wizytę, lub kliknij istniejącą wizytę, aby ją edytować.', de: 'Klicken Sie auf ein Datum, um einen Termin zu erstellen, oder auf einen bestehenden Termin, um ihn zu bearbeiten.' },
  'calendar.advancedViewDescription': { en: 'Click on a time slot to create a visit, or click on an existing visit to edit it.', ru: 'Нажмите на временной слот, чтобы создать визит, или нажмите на существующий визит, чтобы отредактировать его.', cs: 'Klikněte na časový slot pro vytvoření návštěvy nebo klikněte na existující návštěvu pro úpravu.', pl: 'Kliknij przedział czasowy, aby utworzyć wizytę, lub kliknij istniejącą wizytę, aby ją edytować.', de: 'Klicken Sie auf einen Zeitslot, um einen Termin zu erstellen, oder auf einen bestehenden Termin, um ihn zu bearbeiten.' },
  'calendar.simpleView': { en: 'Month · day list', ru: 'Месяц · список дня', cs: 'Měsíc · seznam dne', pl: 'Miesiąc · lista dnia', de: 'Monat · Tagesliste' },
  'calendar.advancedView': { en: 'Month · grid', ru: 'Месяц · сетка', cs: 'Měsíc · mřížka', pl: 'Miesiąc · siatka', de: 'Monat · Raster' },
  'calendar.noVisits': { en: 'No visits on this date', ru: 'Нет визитов на эту дату', cs: 'Na tento den žádné návštěvy', pl: 'Brak wizyt w tym dniu', de: 'Keine Termine an diesem Tag' },
  'calendar.visit': { en: 'visit', ru: 'визит', cs: 'návštěva', pl: 'wizyta', de: 'Termin' },
  'calendar.visits': { en: 'visits', ru: 'визитов', cs: 'návštěv', pl: 'wizyt', de: 'Termine' },
  'calendar.backToCalendar': { en: 'Back to Calendar', ru: 'Назад к календарю', cs: 'Zpět do kalendáře', pl: 'Wróć do kalendarza', de: 'Zurück zum Kalender' },
  'calendar.previous': { en: 'Previous', ru: 'Назад', cs: 'Předchozí', pl: 'Poprzedni', de: 'Zurück' },
  'calendar.next': { en: 'Next', ru: 'Вперёд', cs: 'Další', pl: 'Następny', de: 'Weiter' },
  'calendar.more': { en: 'more', ru: 'еще', cs: 'více', pl: 'więcej', de: 'weitere' },
  'calendar.monthView': { en: 'Month view', ru: 'Вид месяца', cs: 'Měsíční zobrazení', pl: 'Widok miesiąca', de: 'Monatsansicht' },
  'calendar.monthCounts': { en: 'Month · visits per day', ru: 'Месяц · визиты по дням', cs: 'Měsíc · návštěvy po dnech', pl: 'Miesiąc · wizyty według dni', de: 'Monat · Besuche pro Tag' },
  'calendar.monthCountsDescription': { en: 'Visits per day; open a day to see it in full', ru: 'Число визитов по дням; день открывается целиком', cs: 'Počet návštěv po dnech; kliknutím otevřete celý den', pl: 'Liczba wizyt w poszczególnych dniach; kliknij dzień, aby zobaczyć całość', de: 'Termine pro Tag; ein Klick öffnet den ganzen Tag' },
  'calendar.allSpecialists': { en: 'All specialists', ru: 'Все специалисты', cs: 'Všichni specialisté', pl: 'Wszyscy specjaliści', de: 'Alle Spezialisten' },
  'calendar.eventsThisMonth': { en: 'events this month', ru: 'событий в этом месяце', cs: 'událostí tento měsíc', pl: 'wydarzeń w tym miesiącu', de: 'Ereignisse in diesem Monat' },
  'calendar.selectedDay': { en: 'Selected day', ru: 'Выбранный день', cs: 'Vybraný den', pl: 'Wybrany dzień', de: 'Ausgewählter Tag' },
  'calendar.insights': { en: 'Insights', ru: 'Аналитика', cs: 'Přehledy', pl: 'Przeglądy', de: 'Übersichten' },
  'calendar.insightsTitle': { en: 'This month breakdown', ru: 'Разбивка этого месяца', cs: 'Rozpis tohoto měsíce', pl: 'Zestawienie tego miesiąca', de: 'Aufschlüsselung dieses Monats' },
  'calendar.searchEvents': { en: 'Search events...', ru: 'Поиск событий...', cs: 'Hledat události...', pl: 'Szukaj wydarzeń...', de: 'Ereignisse suchen...' },
  'calendar.dayView': { en: 'Day', ru: 'День', cs: 'Den', pl: 'Dzień', de: 'Tag' },
  'calendar.dayViewDescription': { en: 'One day at a glance: time, client, price and status of every visit.', ru: 'Один день целиком: время, клиент, цена и статус каждого визита.', cs: 'Jeden den přehledně: čas, klient, cena a stav každé návštěvy.', pl: 'Jeden dzień w skrócie: godzina, klient, cena i status każdej wizyty.', de: 'Ein Tag auf einen Blick: Uhrzeit, Kunde, Preis und Status jedes Termins.' },
  'calendar.daySchedule': { en: 'Daily schedule', ru: 'Расписание на день', cs: 'Denní rozvrh', pl: 'Plan dnia', de: 'Tagesplan' },
  'calendar.today': { en: 'Today', ru: 'Сегодня', cs: 'Dnes', pl: 'Dziś', de: 'Heute' },
  'calendar.staffColumns': { en: 'By specialist', ru: 'По мастерам', cs: 'Podle specialistů', pl: 'Według specjalistów', de: 'Nach Spezialisten' },
  'calendar.noStaff': { en: 'No specialists to show', ru: 'Нет мастеров для отображения', cs: 'Žádní specialisté k zobrazení', pl: 'Brak specjalistów do wyświetlenia', de: 'Keine Spezialisten zum Anzeigen' },
  'calendar.weekView': { en: 'Week', ru: 'Неделя', cs: 'Týden', pl: 'Tydzień', de: 'Woche' },
  'calendar.weekViewDescription': { en: 'Seven days side by side, every visit at its own time.', ru: 'Семь дней рядом, каждый визит на своём времени.', cs: 'Sedm dní vedle sebe, každá návštěva ve svém čase.', pl: 'Siedem dni obok siebie, każda wizyta o swojej godzinie.', de: 'Sieben Tage nebeneinander, jeder Termin zu seiner Uhrzeit.' },
  'calendar.chain': { en: 'Chain of services', ru: 'Цепочка услуг', cs: 'Řetěz služeb', pl: 'Łańcuch usług', de: 'Leistungskette' },
  'calendar.chainPosition': { en: '{position} of {total}', ru: '{position} из {total}', cs: '{position} z {total}', pl: '{position} z {total}', de: '{position} von {total}' },
  'calendar.chainServices': { en: 'Services in this visit', ru: 'Услуги в этом визите', cs: 'Služby v této návštěvě', pl: 'Usługi w tej wizycie', de: 'Leistungen in diesem Termin' },
  'calendar.free': { en: 'Free', ru: 'Свободно', cs: 'Volno', pl: 'Wolne', de: 'Frei' },
  'calendar.blocked': { en: 'Blocked', ru: 'Заблокировано', cs: 'Blokováno', pl: 'Zablokowane', de: 'Blockiert' },
  'calendar.nonWorking': { en: 'Non-working hours', ru: 'Нерабочие часы', cs: 'Nepracovní hodiny', pl: 'Godziny niepracujące', de: 'Arbeitsfreie Zeiten' },
  'calendar.detailsTitle': { en: 'Visit details', ru: 'Детали визита', cs: 'Detail návštěvy', pl: 'Szczegóły wizyty', de: 'Termindetails' },
  'calendar.confirmation': { en: 'Confirmation', ru: 'Подтверждение', cs: 'Potvrzení', pl: 'Potwierdzenie', de: 'Bestätigung' },
  'calendar.clientConfirmed': { en: 'Confirmed by the client', ru: 'Клиент подтвердил', cs: 'Klient potvrdil', pl: 'Klient potwierdził', de: 'Vom Kunden bestätigt' },
  'calendar.clientNotConfirmed': { en: 'Not confirmed by the client yet', ru: 'Клиент ещё не подтвердил', cs: 'Klient zatím nepotvrdil', pl: 'Klient jeszcze nie potwierdził', de: 'Vom Kunden noch nicht bestätigt' },
  'calendar.callTask': { en: 'Task: call', ru: 'Задача: позвонить', cs: 'Úkol: zavolat', pl: 'Zadanie: zadzwonić', de: 'Aufgabe: anrufen' },
  'calendar.callTaskTitle': { en: 'Call: {name}', ru: 'Позвонить: {name}', cs: 'Zavolat: {name}', pl: 'Zadzwonić: {name}', de: 'Anrufen: {name}' },
  'calendar.callTaskAdded': { en: 'Task added to Tasks', ru: 'Задача добавлена в «Задачи»', cs: 'Úkol přidán do Úkolů', pl: 'Zadanie dodane do Zadań', de: 'Aufgabe zu Aufgaben hinzugefügt' },
  'calendar.callTaskError': { en: 'Could not add the task', ru: 'Не удалось добавить задачу', cs: 'Úkol se nepodařilo přidat', pl: 'Nie udało się dodać zadania', de: 'Aufgabe konnte nicht hinzugefügt werden' },
  'calendar.detailsServices': { en: 'Services', ru: 'Услуги', cs: 'Služby', pl: 'Usługi', de: 'Leistungen' },
  'calendar.editVisit': { en: 'Edit visit', ru: 'Изменить визит', cs: 'Upravit návštěvu', pl: 'Edytuj wizytę', de: 'Termin bearbeiten' },
  'calendar.moveFromTo': { en: 'Move: {from} → {to}', ru: 'Перенос: {from} → {to}', cs: 'Přesun: {from} → {to}', pl: 'Przeniesienie: {from} → {to}', de: 'Verschieben: {from} → {to}' },
  'calendar.earlierVisits': { en: 'Earlier: {count}', ru: 'Раньше: {count}', cs: 'Dříve: {count}', pl: 'Wcześniej: {count}', de: 'Früher: {count}' },
  'calendar.laterVisits': { en: 'Later: {count}', ru: 'Позже: {count}', cs: 'Později: {count}', pl: 'Później: {count}', de: 'Später: {count}' },
  'calendar.moveTitle': { en: 'Move visit', ru: 'Перенести визит', cs: 'Přesunout návštěvu', pl: 'Przenieś wizytę', de: 'Termin verschieben' },
  'calendar.moveDate': { en: 'Date', ru: 'Дата', cs: 'Datum', pl: 'Data', de: 'Datum' },
  'calendar.moveTime': { en: 'Time', ru: 'Время', cs: 'Čas', pl: 'Godzina', de: 'Uhrzeit' },
  'calendar.moveSubmit': { en: 'Move', ru: 'Перенести', cs: 'Přesunout', pl: 'Przenieś', de: 'Verschieben' },
  'calendar.moving': { en: 'Moving...', ru: 'Переносим...', cs: 'Přesouvám...', pl: 'Przenoszenie...', de: 'Wird verschoben...' },
  'calendar.moveConflict': { en: 'This time is already taken. The visit stayed where it was.', ru: 'Это время уже занято. Визит остался на прежнем месте.', cs: 'Tento čas je již obsazen. Návštěva zůstala na původním místě.', pl: 'Ten termin jest już zajęty. Wizyta pozostała na dotychczasowym miejscu.', de: 'Dieser Zeitpunkt ist bereits belegt. Der Termin blieb an seiner ursprünglichen Stelle.' },
  'calendar.moveError': { en: 'Could not move the visit', ru: 'Не удалось перенести визит', cs: 'Návštěvu se nepodařilo přesunout', pl: 'Nie udało się przenieść wizyty', de: 'Der Termin konnte nicht verschoben werden' },
  'calendar.moveInvalidTime': { en: 'Choose a valid date and time', ru: 'Укажите корректные дату и время', cs: 'Zadejte platné datum a čas', pl: 'Podaj prawidłową datę i godzinę', de: 'Geben Sie ein gültiges Datum und eine gültige Uhrzeit an' },
  'calendar.resizeTitle': { en: 'Change the duration', ru: 'Изменить длительность', cs: 'Změnit délku', pl: 'Zmień czas trwania', de: 'Dauer ändern' },
  'calendar.resizeHint': { en: 'Drag the edge, or use the arrow keys and Enter', ru: 'Потяните за край или нажимайте стрелки и Enter', cs: 'Táhněte za okraj nebo použijte šipky a Enter', pl: 'Przeciągnij krawędź albo użyj strzałek i Enter', de: 'Am Rand ziehen oder Pfeiltasten und Enter verwenden' },
  'calendar.resizeOverlap': { en: 'This time is already taken. The visit kept its length.', ru: 'Это время уже занято. Длительность визита не изменилась.', cs: 'Tento čas je již obsazen. Délka návštěvy se nezměnila.', pl: 'Ten czas jest już zajęty. Długość wizyty się nie zmieniła.', de: 'Diese Zeit ist bereits belegt. Die Dauer des Termins blieb unverändert.' },
  'calendar.resizeAfterHours': { en: 'The visit would end after working hours. It kept its length.', ru: 'Визит закончился бы после конца рабочего времени. Длительность не изменилась.', cs: 'Návštěva by skončila po pracovní době. Délka se nezměnila.', pl: 'Wizyta kończyłaby się po godzinach pracy. Długość się nie zmieniła.', de: 'Der Termin würde nach der Arbeitszeit enden. Die Dauer blieb unverändert.' },
  'calendar.resizeError': { en: 'Could not change the duration', ru: 'Не удалось изменить длительность', cs: 'Délku se nepodařilo změnit', pl: 'Nie udało się zmienić czasu trwania', de: 'Die Dauer konnte nicht geändert werden' },
  
  'employees.title': { en: 'Employees', ru: 'Сотрудники', cs: 'Zaměstnanci', pl: 'Pracownicy', de: 'Mitarbeiter' },
  'employees.add_employee': { en: 'Add Employee', ru: 'Добавить сотрудника', cs: 'Přidat zaměstnance', pl: 'Dodaj pracownika', de: 'Mitarbeiter hinzufügen' },
  'employees.search_placeholder': { en: 'Search employees...', ru: 'Поиск сотрудников...', cs: 'Hledat zaměstnance...', pl: 'Szukaj pracowników...', de: 'Mitarbeiter suchen...' },
  'employees.active_only': { en: 'Active only', ru: 'Только активные', cs: 'Pouze aktivní', pl: 'Tylko aktywni', de: 'Nur aktive' },
  'employees.employee': { en: 'Employee', ru: 'Сотрудник', cs: 'Zaměstnanec', pl: 'Pracownik', de: 'Mitarbeiter' },
  'employees.position': { en: 'Position', ru: 'Должность', cs: 'Pozice', pl: 'Stanowisko', de: 'Position' },
  'employees.commission': { en: 'Commission', ru: 'Комиссия', cs: 'Provize', pl: 'Prowizja', de: 'Provision' },
  'employees.base_salary': { en: 'Base Salary', ru: 'Базовая зарплата', cs: 'Základní plat', pl: 'Pensja podstawowa', de: 'Grundgehalt' },
  'employees.status': { en: 'Status', ru: 'Статус', cs: 'Stav', pl: 'Status', de: 'Status' },
  'employees.hired_at': { en: 'Hired At', ru: 'Дата найма', cs: 'Nástup', pl: 'Data zatrudnienia', de: 'Eintrittsdatum' },
  'employees.actions': { en: 'Actions', ru: 'Действия', cs: 'Akce', pl: 'Akcje', de: 'Aktionen' },
  'employees.no_employees': { en: 'No employees found', ru: 'Сотрудники не найдены', cs: 'Žádní zaměstnanci nenalezeni', pl: 'Nie znaleziono pracowników', de: 'Keine Mitarbeiter gefunden' },
  'employees.unknown': { en: 'Unknown', ru: 'Неизвестно', cs: 'Neznámý', pl: 'Nieznany', de: 'Unbekannt' },
  'employees.active': { en: 'Active', ru: 'Активен', cs: 'Aktivní', pl: 'Aktywny', de: 'Aktiv' },
  'employees.inactive': { en: 'Inactive', ru: 'Неактивен', cs: 'Neaktivní', pl: 'Nieaktywny', de: 'Inaktiv' },
  'employees.edit_employee': { en: 'Edit Employee', ru: 'Редактировать сотрудника', cs: 'Upravit zaměstnance', pl: 'Edytuj pracownika', de: 'Mitarbeiter bearbeiten' },
  'employees.fire': { en: 'Fire', ru: 'Уволить', cs: 'Propustit', pl: 'Zwolnij', de: 'Entlassen' },
  'employees.confirm_fire': { en: 'Are you sure you want to fire {name}?', ru: 'Вы уверены, что хотите уволить {name}?', cs: 'Opravdu chcete propustit {name}?', pl: 'Na pewno chcesz zwolnić {name}?', de: 'Möchten Sie {name} wirklich entlassen?' },
  'employees.salary': { en: 'Salary', ru: 'Зарплата', cs: 'Plat', pl: 'Pensja', de: 'Gehalt' },
  'employees.form_coming_soon': { en: 'Employee management form is coming soon', ru: 'Форма управления сотрудниками скоро появится', cs: 'Formulář pro správu zaměstnanců brzy přijde', pl: 'Formularz zarządzania pracownikami będzie wkrótce dostępny', de: 'Das Formular zur Mitarbeiterverwaltung folgt in Kürze' },
  'employees.access_denied': { en: 'You do not have permission to view this page', ru: 'У вас нет доступа к этой странице', cs: 'Nemáte oprávnění k zobrazení této stránky', pl: 'Nie masz uprawnień do wyświetlenia tej strony', de: 'Sie haben keine Berechtigung, diese Seite anzuzeigen' },
  'employees.select_user': { en: 'Select User', ru: 'Выберите пользователя', cs: 'Vyberte uživatele', pl: 'Wybierz użytkownika', de: 'Benutzer auswählen' },
  'employees.select_user_placeholder': { en: 'Select a user...', ru: 'Выберите пользователя...', cs: 'Vyberte uživatele...', pl: 'Wybierz użytkownika...', de: 'Benutzer auswählen...' },
  'employees.select_user_required': { en: 'Please select a user', ru: 'Пожалуйста, выберите пользователя', cs: 'Prosím vyberte uživatele', pl: 'Wybierz użytkownika', de: 'Bitte wählen Sie einen Benutzer aus' },
  'employees.no_available_users': { en: 'No available users found', ru: 'Доступные пользователи не найдены', cs: 'Nebyli nalezeni dostupní uživatelé', pl: 'Nie znaleziono dostępnych użytkowników', de: 'Keine verfügbaren Benutzer gefunden' },
  'employees.position_placeholder': { en: 'e.g., Massage Therapist, Administrator', ru: 'например, Массажист, Администратор', cs: 'např. Masér, Administrátor', pl: 'np. masażysta, administrator', de: 'z. B. Masseur, Administrator' },
  'employees.permissions': { en: 'Permissions', ru: 'Права доступа', cs: 'Oprávnění', pl: 'Uprawnienia', de: 'Berechtigungen' },
  'employees.permission_create_visits': { en: 'Can create visits', ru: 'Может создавать визиты', cs: 'Může vytvářet návštěvy', pl: 'Może tworzyć wizyty', de: 'Darf Termine erstellen' },
  'employees.permission_edit_clients': { en: 'Can edit clients', ru: 'Может редактировать клиентов', cs: 'Může upravovat klienty', pl: 'Może edytować klientów', de: 'Darf Kunden bearbeiten' },
  'employees.permission_view_financials': { en: 'Can view financial information', ru: 'Может просматривать финансовую информацию', cs: 'Může zobrazovat finanční informace', pl: 'Może przeglądać informacje finansowe', de: 'Darf Finanzinformationen einsehen' },
  'employees.permission_manage_services': { en: 'Can manage services', ru: 'Может управлять услугами', cs: 'Může spravovat služby', pl: 'Może zarządzać usługami', de: 'Darf Leistungen verwalten' },
  'employees.edit_salary': { en: 'Edit Salary', ru: 'Редактировать зарплату', cs: 'Upravit plat', pl: 'Edytuj pensję', de: 'Gehalt bearbeiten' },
  'employees.search_user': { en: 'Search by name, email or phone...', ru: 'Поиск по имени, email или телефону...', cs: 'Vyhledat podle jména, emailu nebo telefonu...', pl: 'Szukaj według imienia, e-maila lub telefonu...', de: 'Nach Name, E-Mail oder Telefon suchen...' },
  'employees.no_users_found': { en: 'No users found', ru: 'Пользователи не найдены', cs: 'Uživatelé nenalezeni', pl: 'Nie znaleziono użytkowników', de: 'Keine Benutzer gefunden' },
  'employees.commission_invalid_range': { en: 'Commission must be between 0 and 100%', ru: 'Комиссия должна быть от 0 до 100%', cs: 'Provize musí být mezi 0 a 100%', pl: 'Prowizja musi mieścić się w przedziale od 0 do 100%', de: 'Die Provision muss zwischen 0 und 100 % liegen' },
  'employees.base_salary_invalid': { en: 'Base salary cannot be negative', ru: 'Базовая зарплата не может быть отрицательной', cs: 'Základní plat nemůže být záporný', pl: 'Pensja podstawowa nie może być ujemna', de: 'Das Grundgehalt darf nicht negativ sein' },
  
  'salary.my_salary': { en: 'My Salary', ru: 'Моя зарплата', cs: 'Můj plat', pl: 'Moja pensja', de: 'Mein Gehalt' },
  'salary.current_unpaid': { en: 'Current Unpaid Salary', ru: 'Текущая невыплаченная зарплата', cs: 'Aktuální nevyplacený plat', pl: 'Bieżąca niewypłacona pensja', de: 'Aktuelles unbezahltes Gehalt' },
  'salary.unpaid': { en: 'Unpaid', ru: 'Не выплачено', cs: 'Nevyplaceno', pl: 'Niewypłacone', de: 'Unbezahlt' },
  'salary.period': { en: 'Period', ru: 'Период', cs: 'Období', pl: 'Okres', de: 'Zeitraum' },
  'salary.total_visits': { en: 'Total Visits', ru: 'Всего визитов', cs: 'Celkem návštěv', pl: 'Wizyty łącznie', de: 'Termine gesamt' },
  'salary.completed': { en: 'Completed', ru: 'Завершено', cs: 'Dokončeno', pl: 'Zakończone', de: 'Abgeschlossen' },
  'salary.total': { en: 'Total', ru: 'Всего', cs: 'Celkem', pl: 'Razem', de: 'Gesamt' },
  'salary.total_revenue': { en: 'Total Revenue', ru: 'Общий доход', cs: 'Celkový příjem', pl: 'Przychód łącznie', de: 'Gesamtumsatz' },
  'salary.total_salary': { en: 'Total Salary', ru: 'Итоговая зарплата', cs: 'Celkový plat', pl: 'Pensja łącznie', de: 'Gehalt gesamt' },
  'salary.base': { en: 'Base', ru: 'Базовая', cs: 'Základ', pl: 'Podstawa', de: 'Grundbetrag' },
  'salary.commission': { en: 'Commission', ru: 'Комиссия', cs: 'Provize', pl: 'Prowizja', de: 'Provision' },
  'salary.notes': { en: 'Notes', ru: 'Заметки', cs: 'Poznámky', pl: 'Notatki', de: 'Notizen' },
  'salary.calculated_at': { en: 'Calculated at', ru: 'Рассчитано', cs: 'Vypočítáno', pl: 'Obliczono', de: 'Berechnet am' },
  'salary.no_unpaid_salary': { en: 'You have no unpaid salary at the moment', ru: 'У вас нет невыплаченной зарплаты', cs: 'Momentálně nemáte nevyplacený plat', pl: 'Obecnie nie masz niewypłaconej pensji', de: 'Sie haben derzeit kein unbezahltes Gehalt' },
  'salary.history': { en: 'Salary History', ru: 'История зарплат', cs: 'Historie platů', pl: 'Historia pensji', de: 'Gehaltsverlauf' },
  'salary.visits': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy', pl: 'Wizyty', de: 'Termine' },
  'salary.revenue': { en: 'Revenue', ru: 'Доход', cs: 'Příjem', pl: 'Przychód', de: 'Umsatz' },
  'salary.salary': { en: 'Salary', ru: 'Зарплата', cs: 'Plat', pl: 'Pensja', de: 'Gehalt' },
  'salary.status': { en: 'Status', ru: 'Статус', cs: 'Stav', pl: 'Status', de: 'Status' },
  'salary.paid_at': { en: 'Paid At', ru: 'Выплачено', cs: 'Vyplaceno', pl: 'Wypłacono', de: 'Bezahlt am' },
  'salary.cancelled': { en: 'cancelled', ru: 'отменено', cs: 'zrušeno', pl: 'anulowano', de: 'storniert' },
  'salary.paid': { en: 'Paid', ru: 'Выплачено', cs: 'Vyplaceno', pl: 'Wypłacone', de: 'Bezahlt' },
  'salary.access_denied': { en: 'You do not have permission to view this page', ru: 'У вас нет доступа к этой странице', cs: 'Nemáte oprávnění k zobrazení této stránky', pl: 'Nie masz uprawnień do wyświetlenia tej strony', de: 'Sie haben keine Berechtigung, diese Seite anzuzeigen' },
  'salary.no_history': { en: 'No salary history available', ru: 'История зарплат отсутствует', cs: 'Historie platů není k dispozici', pl: 'Brak historii pensji', de: 'Kein Gehaltsverlauf vorhanden' },
  'salary.mark_paid': { en: 'Mark as Paid', ru: 'Отметить как выплаченную', cs: 'Označit jako vyplacenou', pl: 'Oznacz jako wypłaconą', de: 'Als bezahlt markieren' },
  'salary.mark_paid_confirm': { en: 'Are you sure you want to mark this salary as paid?', ru: 'Вы уверены, что хотите отметить эту зарплату как выплаченную?', cs: 'Opravdu chcete označit tento plat jako vyplacený?', pl: 'Na pewno chcesz oznaczyć tę pensję jako wypłaconą?', de: 'Möchten Sie dieses Gehalt wirklich als bezahlt markieren?' },
  'salary.calculate_salary': { en: 'Calculate Salary', ru: 'Рассчитать зарплату', cs: 'Vypočítat plat', pl: 'Oblicz pensję', de: 'Gehalt berechnen' },
  'salary.calculate_success': { en: 'Salary calculated successfully', ru: 'Зарплата успешно рассчитана', cs: 'Plat byl úspěšně vypočítán', pl: 'Pensja została obliczona', de: 'Das Gehalt wurde erfolgreich berechnet' },
  'salary.calculate_error': { en: 'Failed to calculate salary', ru: 'Не удалось рассчитать зарплату', cs: 'Nepodařilo se vypočítat plat', pl: 'Nie udało się obliczyć pensji', de: 'Das Gehalt konnte nicht berechnet werden' },
  'salary.mark_paid_success': { en: 'Salary marked as paid', ru: 'Зарплата отмечена как выплаченная', cs: 'Plat byl označen jako vyplacený', pl: 'Pensja została oznaczona jako wypłacona', de: 'Das Gehalt wurde als bezahlt markiert' },
  'salary.mark_paid_error': { en: 'Failed to mark salary as paid', ru: 'Не удалось отметить зарплату как выплаченную', cs: 'Nepodařilo se označit plat jako vyplacený', pl: 'Nie udało się oznaczyć pensji jako wypłaconej', de: 'Das Gehalt konnte nicht als bezahlt markiert werden' },
  'salary.view_details': { en: 'View Details', ru: 'Просмотреть детали', cs: 'Zobrazit detaily', pl: 'Pokaż szczegóły', de: 'Details anzeigen' },
  'salary.calculated_by': { en: 'Calculated by', ru: 'Рассчитано', cs: 'Vypočítáno', pl: 'Obliczył(a)', de: 'Berechnet von' },
  'salary.adjustments': { en: 'Adjustments', ru: 'Начисления/удержания', cs: 'Příplatky a srážky', pl: 'Dodatki i potrącenia', de: 'Zu- und Abschläge' },
  'salary.adjustments_total': { en: 'Adjustments Total', ru: 'Итого начислений', cs: 'Celkem příplatků', pl: 'Dodatki i potrącenia łącznie', de: 'Zu- und Abschläge gesamt' },
  'salary.total_with_adjustments': { en: 'Total with Adjustments', ru: 'Итого с начислениями', cs: 'Celkem s příplatky', pl: 'Razem z dodatkami i potrąceniami', de: 'Gesamt inkl. Zu- und Abschlägen' },
  'salary.paid_amount': { en: 'Paid Amount', ru: 'Выплачено', cs: 'Vyplaceno', pl: 'Wypłacono', de: 'Bezahlt' },
  'salary.remaining': { en: 'Remaining', ru: 'Остаток', cs: 'Zbývá', pl: 'Pozostało', de: 'Verbleibend' },
  'salary.payment_status': { en: 'Payment Status', ru: 'Статус выплаты', cs: 'Stav platby', pl: 'Status płatności', de: 'Zahlungsstatus' },
  'salary.status.unpaid': { en: 'Unpaid', ru: 'Не выплачено', cs: 'Nevyplaceno', pl: 'Niewypłacone', de: 'Unbezahlt' },
  'salary.status.partial': { en: 'Partially Paid', ru: 'Частично выплачено', cs: 'Částečně vyplaceno', pl: 'Częściowo wypłacone', de: 'Teilweise bezahlt' },
  'salary.status.paid': { en: 'Paid', ru: 'Выплачено', cs: 'Vyplaceno', pl: 'Wypłacone', de: 'Bezahlt' },
  'salary.status.completed': { en: 'Completed', ru: 'Завершено', cs: 'Dokončeno', pl: 'Zakończone', de: 'Abgeschlossen' },
  'salary.status.pending': { en: 'Pending', ru: 'Ожидается', cs: 'Čeká se', pl: 'Oczekuje', de: 'Ausstehend' },
  'salary.status.failed': { en: 'Failed', ru: 'Не удалось', cs: 'Selhalo', pl: 'Nieudane', de: 'Fehlgeschlagen' },
  'salary.status.reversed': { en: 'Reversed', ru: 'Отменена', cs: 'Stornováno', pl: 'Wycofana', de: 'Storniert' },
  'salary.reversePayment': { en: 'Reverse payment', ru: 'Отменить выплату', cs: 'Stornovat výplatu', pl: 'Wycofaj wypłatę', de: 'Auszahlung stornieren' },
  'salary.reverseReason': { en: 'Reason for the reversal', ru: 'Причина отмены', cs: 'Důvod storna', pl: 'Powód wycofania', de: 'Grund für das Storno' },
  'salary.reverseConfirm': { en: 'Confirm reversal', ru: 'Подтвердить отмену', cs: 'Potvrdit storno', pl: 'Potwierdź wycofanie', de: 'Storno bestätigen' },
  'salary.reverseHint': { en: 'The payment stays in the history as reversed and its expense is removed. Then record the right payment.', ru: 'Выплата останется в истории как отменённая, её расход уберётся. Потом запишите правильную выплату.', cs: 'Výplata zůstane v historii jako stornovaná a její výdaj se odebere. Pak zapište správnou výplatu.', pl: 'Wypłata zostanie w historii jako wycofana, a jej wydatek zostanie usunięty. Potem zapisz właściwą wypłatę.', de: 'Die Auszahlung bleibt als storniert im Verlauf, ihre Ausgabe wird entfernt. Erfassen Sie danach die richtige Auszahlung.' },
  'salary.addAdjustment': { en: 'Add Adjustment', ru: 'Добавить начисление/удержание', cs: 'Přidat příplatek / srážku', pl: 'Dodaj dodatek / potrącenie', de: 'Zu-/Abschlag hinzufügen' },
  'salary.adjustmentType': { en: 'Type', ru: 'Тип', cs: 'Typ', pl: 'Typ', de: 'Typ' },
  'salary.amount': { en: 'Amount', ru: 'Сумма', cs: 'Částka', pl: 'Kwota', de: 'Betrag' },
  'salary.description': { en: 'Description', ru: 'Описание', cs: 'Popis', pl: 'Opis', de: 'Beschreibung' },
  'salary.bonus': { en: 'Bonus', ru: 'Бонус', cs: 'Bonus', pl: 'Premia', de: 'Bonus' },
  'salary.penalty': { en: 'Penalty', ru: 'Штраф', cs: 'Pokuta', pl: 'Kara', de: 'Strafe' },
  'salary.overtime': { en: 'Overtime', ru: 'Переработка', cs: 'Přesčasy', pl: 'Nadgodziny', de: 'Überstunden' },
  'salary.allowance': { en: 'Allowance', ru: 'Надбавка', cs: 'Příplatek', pl: 'Dodatek', de: 'Zuschlag' },
  'salary.deduction': { en: 'Deduction', ru: 'Удержание', cs: 'Srážka', pl: 'Potrącenie', de: 'Abzug' },
  'salary.willBeAdded': { en: 'Will be added to salary', ru: 'Будет добавлено к зарплате', cs: 'Bude přidáno k platu', pl: 'Zostanie dodane do pensji', de: 'Wird zum Gehalt addiert' },
  'salary.willBeDeducted': { en: 'Will be deducted from salary', ru: 'Будет вычтено из зарплаты', cs: 'Bude odečteno z platu', pl: 'Zostanie odjęte od pensji', de: 'Wird vom Gehalt abgezogen' },
  'salary.adjustmentDescription': { en: 'Adjustment description', ru: 'Описание начисления/удержания', cs: 'Popis příplatku nebo srážky', pl: 'Opis dodatku lub potrącenia', de: 'Beschreibung des Zu- oder Abschlags' },
  'salary.invalidAmount': { en: 'Invalid amount', ru: 'Неверная сумма', cs: 'Neplatná částka', pl: 'Nieprawidłowa kwota', de: 'Ungültiger Betrag' },
  'salary.pending': { en: 'Pending', ru: 'Ожидается', cs: 'Čeká se', pl: 'Oczekuje', de: 'Ausstehend' },
  'salary.failed': { en: 'Failed', ru: 'Не удалось', cs: 'Selhalo', pl: 'Nieudane', de: 'Fehlgeschlagen' },
  'salary.payments': { en: 'Payments', ru: 'Выплаты', cs: 'Platby', pl: 'Płatności', de: 'Zahlungen' },
  'salary.recordPayment': { en: 'Record Payment', ru: 'Зарегистрировать выплату', cs: 'Zaznamenat platbu', pl: 'Zapisz płatność', de: 'Zahlung erfassen' },
  'salary.paymentDate': { en: 'Payment Date', ru: 'Дата выплаты', cs: 'Datum platby', pl: 'Data płatności', de: 'Zahlungsdatum' },
  'salary.paymentMethod': { en: 'Payment Method', ru: 'Способ оплаты', cs: 'Způsob platby', pl: 'Metoda płatności', de: 'Zahlungsart' },
  'salary.paymentMethod.cash': { en: 'Cash', ru: 'Наличные', cs: 'Hotovost', pl: 'Gotówka', de: 'Bargeld' },
  'salary.paymentMethod.card': { en: 'Card', ru: 'Карта', cs: 'Karta', pl: 'Karta', de: 'Karte' },
  'salary.paymentMethod.transfer': { en: 'Transfer', ru: 'Перевод', cs: 'Převod', pl: 'Przelew', de: 'Überweisung' },
  'salary.paymentMethod.other': { en: 'Other', ru: 'Другое', cs: 'Jiné', pl: 'Inne', de: 'Sonstige' },
  'salary.allMethods': { en: 'All Methods', ru: 'Все методы', cs: 'Všechny způsoby platby', pl: 'Wszystkie metody płatności', de: 'Alle Zahlungsarten' },
  'salary.transfer': { en: 'Transfer', ru: 'Перевод', cs: 'Převod', pl: 'Przelew', de: 'Überweisung' },
  "salary.markPaid": {"en": "Mark as paid", "ru": "Отметить выплаченной", "cs": "Označit jako vyplacené", "pl": "Oznacz jako wypłacone", "de": "Als ausgezahlt markieren"},
  "salary.deletePaymentConfirm": {"en": "Delete this pending payout? The employee's balance goes back up by its amount.", "ru": "Удалить эту ожидающую выплату? Остаток к выплате сотруднику вырастет на её сумму.", "cs": "Smazat tuto čekající výplatu? Zůstatek k výplatě se zvýší o její částku.", "pl": "Usunąć tę oczekującą wypłatę? Kwota do wypłaty wzrośnie o jej wartość.", "de": "Diese ausstehende Auszahlung löschen? Der offene Betrag steigt um ihren Betrag."},
  'salary.remainingAmount': { en: 'Remaining Amount', ru: 'Остаток к выплате', cs: 'Zbývající částka', pl: 'Pozostała kwota', de: 'Restbetrag' },
  'salary.exceedsRemaining': { en: 'Amount exceeds remaining amount', ru: 'Сумма превышает остаток', cs: 'Částka překračuje zbývající částku', pl: 'Kwota przekracza pozostałą kwotę', de: 'Der Betrag übersteigt den Restbetrag' },
  'salary.paymentNotes': { en: 'Payment notes', ru: 'Дополнительная информация о выплате', cs: 'Poznámky k platbě', pl: 'Notatki do płatności', de: 'Notizen zur Zahlung' },
  'salary.deleteAdjustmentConfirm': { en: 'Delete this adjustment?', ru: 'Удалить начисление?', cs: 'Smazat tento příplatek?', pl: 'Usunąć ten dodatek lub potrącenie?', de: 'Diesen Zu- oder Abschlag löschen?' },
  'salary.noAdjustments': { en: 'No adjustments', ru: 'Нет начислений/удержаний', cs: 'Žádné příplatky ani srážky', pl: 'Brak dodatków i potrąceń', de: 'Keine Zu- oder Abschläge' },
  'salary.noPayments': { en: 'No payments', ru: 'Нет выплат', cs: 'Žádné platby', pl: 'Brak płatności', de: 'Keine Zahlungen' },
  'salary.tabs.current': { en: 'Current', ru: 'Текущая', cs: 'Aktuální', pl: 'Bieżące', de: 'Aktuell' },
  'salary.tabs.adjustments': { en: 'Adjustments', ru: 'Начисления', cs: 'Příplatky', pl: 'Dodatki', de: 'Zuschläge' },
  'salary.tabs.payments': { en: 'Payments', ru: 'Выплаты', cs: 'Platby', pl: 'Płatności', de: 'Zahlungen' },
  'salary.tabs.history': { en: 'History', ru: 'История', cs: 'Historie', pl: 'Historia', de: 'Verlauf' },
  'salary.tabs.details': { en: 'Details', ru: 'Детализация', cs: 'Detaily', pl: 'Szczegóły', de: 'Details' },
  'salary.tabs.export': { en: 'Export', ru: 'Экспорт', cs: 'Export', pl: 'Eksport', de: 'Export' },
  'salary.currentCalculation': { en: 'Current Calculation', ru: 'Текущий расчет', cs: 'Aktuální výpočet', pl: 'Bieżące obliczenie', de: 'Aktuelle Berechnung' },
  'salary.currentSalary': { en: 'Current Salary', ru: 'Текущая зарплата', cs: 'Aktuální plat', pl: 'Bieżąca pensja', de: 'Aktuelles Gehalt' },
  'salary.viewSalaryDetails': { en: 'View salary details', ru: 'Просмотр начислений и выплат', cs: 'Přehled výpočtu a výplat', pl: 'Przegląd obliczeń i wypłat', de: 'Übersicht über Berechnung und Auszahlungen' },
  'salary.breakdown': { en: 'Breakdown', ru: 'Детализация', cs: 'Rozpis', pl: 'Zestawienie', de: 'Aufschlüsselung' },
  'salary.bonuses': { en: 'Bonuses', ru: 'Бонусы', cs: 'Bonusy', pl: 'Premie', de: 'Boni' },
  'salary.totalVisits': { en: 'Total Visits', ru: 'Всего визитов', cs: 'Celkem návštěv', pl: 'Wizyty łącznie', de: 'Termine gesamt' },
  'salary.totalRevenue': { en: 'Total Revenue', ru: 'Общий доход', cs: 'Celkový příjem', pl: 'Przychód łącznie', de: 'Gesamtumsatz' },
  'salary.periodStart': { en: 'Period Start', ru: 'Начало периода', cs: 'Začátek období', pl: 'Początek okresu', de: 'Zeitraumbeginn' },
  'salary.periodEnd': { en: 'Period End', ru: 'Конец периода', cs: 'Konec období', pl: 'Koniec okresu', de: 'Zeitraumende' },
  'salary.calculatedAt': { en: 'Calculated at', ru: 'Рассчитано', cs: 'Vypočítáno', pl: 'Obliczono', de: 'Berechnet am' },
  'salary.noUnpaidSalary': { en: 'No unpaid salary', ru: 'Нет невыплаченной зарплаты', cs: 'Žádný nevyplacený plat', pl: 'Brak niewypłaconej pensji', de: 'Kein unbezahltes Gehalt' },
  'salary.noHistory': { en: 'No history', ru: 'Нет истории зарплат', cs: 'Žádná historie', pl: 'Brak historii', de: 'Kein Verlauf' },
  'salary.export': { en: 'Export', ru: 'Экспорт отчета', cs: 'Export reportu', pl: 'Eksport raportu', de: 'Berichtsexport' },
  'salary.exportDescription': { en: 'Export detailed salary report', ru: 'Экспортируйте детализированный отчет о зарплате', cs: 'Exportujte podrobný report o platu', pl: 'Wyeksportuj szczegółowy raport o pensji', de: 'Detaillierten Gehaltsbericht exportieren' },
  'salary.mySalaryReport': { en: 'My Salary Report', ru: 'Отчет по зарплате', cs: 'Report o platu', pl: 'Raport o pensji', de: 'Gehaltsbericht' },
  'salary.personalReport': { en: 'Personal Report', ru: 'Персональный отчет', cs: 'Osobní report', pl: 'Raport osobisty', de: 'Persönlicher Bericht' },
  'salary.deleteAdjustment': { en: 'Delete Adjustment', ru: 'Удалить начисление', cs: 'Smazat příplatek', pl: 'Usuń dodatek lub potrącenie', de: 'Zu-/Abschlag löschen' },
  'salary.mySalary': { en: 'My Salary', ru: 'Моя зарплата', cs: 'Můj plat', pl: 'Moja pensja', de: 'Mein Gehalt' },
  'salary.fillPeriod': { en: 'Please fill in the period', ru: 'Заполните период', cs: 'Vyplňte období', pl: 'Uzupełnij okres', de: 'Bitte geben Sie den Zeitraum an' },
  'salary.selectSalary': { en: 'Select salary from history', ru: 'Выберите зарплату из истории', cs: 'Vyberte plat z historie', pl: 'Wybierz pensję z historii', de: 'Gehalt aus dem Verlauf auswählen' },
  
  'nav.business': { en: 'Business', ru: 'Бизнес', cs: 'Podnikání', pl: 'Biznes', de: 'Geschäft' },
  'nav.employees': { en: 'Employees', ru: 'Сотрудники', cs: 'Zaměstnanci', pl: 'Pracownicy', de: 'Mitarbeiter' },
  'nav.my_salary': { en: 'My Salary', ru: 'Моя зарплата', cs: 'Můj plat', pl: 'Moja pensja', de: 'Mein Gehalt' },
  'nav.subscription': { en: 'Billing', ru: 'Биллинг', cs: 'Fakturace', pl: 'Rozliczenia', de: 'Abrechnung' },
  'nav.inventory': { en: 'Products', ru: 'Продукты', cs: 'Produkty', pl: 'Produkty', de: 'Produkte' },
  'nav.finance': { en: 'Payments', ru: 'Платежи', cs: 'Platby', pl: 'Płatności', de: 'Zahlungen' },
  'nav.analytics': { en: 'Analytics', ru: 'Аналитика', cs: 'Analytika', pl: 'Analityka', de: 'Analysen' },
  'nav.loyalty': { en: 'Loyalty', ru: 'Лояльность', cs: 'Věrnost', pl: 'Lojalność', de: 'Treueprogramm' },
  'nav.settings': { en: 'Settings', ru: 'Настройки', cs: 'Nastavení', pl: 'Ustawienia', de: 'Einstellungen' },
  'nav.notifications': { en: 'Notifications', ru: 'Уведомления', cs: 'Oznámení', pl: 'Powiadomienia', de: 'Benachrichtigungen' },
  'nav.collapse_menu': { en: 'Collapse menu', ru: 'Свернуть меню', cs: 'Sbalit nabídku', pl: 'Zwiń menu', de: 'Menü einklappen' },
  'nav.expand_menu': { en: 'Expand menu', ru: 'Развернуть меню', cs: 'Rozbalit nabídku', pl: 'Rozwiń menu', de: 'Menü ausklappen' },
  'nav.quick': { en: 'Quick navigation', ru: 'Быстрая навигация', cs: 'Rychlá navigace', pl: 'Szybka nawigacja', de: 'Schnellnavigation' },
  'nav.more': { en: 'More', ru: 'Ещё', cs: 'Nabídka', pl: 'Więcej', de: 'Mehr' },
  'nav.primary': { en: 'PRIMARY', ru: 'ОСНОВНОЕ', cs: 'ZÁKLADNÍ', pl: 'GŁÓWNE', de: 'HAUPTMENÜ' },
  'nav.menu': { en: 'Menu', ru: 'Меню', cs: 'Menu', pl: 'Menu', de: 'Menü' },
  'nav.manage': { en: 'MANAGE', ru: 'УПРАВЛЕНИЕ', cs: 'SPRÁVA', pl: 'ZARZĄDZANIE', de: 'VERWALTUNG' },
  'nav.system': { en: 'SYSTEM', ru: 'СИСТЕМА', cs: 'SYSTÉM', pl: 'SYSTEM', de: 'SYSTEM' },
  'nav.reports': { en: 'REPORTS', ru: 'ОТЧЁТЫ', cs: 'REPORTY', pl: 'RAPORTY', de: 'BERICHTE' },
  
  'settings.title': { en: 'Settings', ru: 'Настройки', cs: 'Nastavení', pl: 'Ustawienia', de: 'Einstellungen' },
  "settings.telegram.title": {"en": "Telegram", "ru": "Telegram", "cs": "Telegram", "pl": "Telegram", "de": "Telegram"},
  "settings.telegram.hint": {"en": "Service messages from Xtrix in Telegram. The link works once, for 15 minutes.", "ru": "Служебные сообщения Xtrix в Telegram. Ссылка одноразовая и действует 15 минут.", "cs": "Servisní zprávy Xtrix v Telegramu. Odkaz funguje jednou, 15 minut.", "pl": "Wiadomości serwisowe z Xtrix w Telegramie. Link działa jednorazowo przez 15 minut.", "de": "Servicemeldungen von Xtrix in Telegram. Der Link funktioniert einmal und 15 Minuten lang."},
  "settings.telegram.link": {"en": "Link Telegram", "ru": "Привязать Telegram", "cs": "Propojit Telegram", "pl": "Połącz z Telegramem", "de": "Telegram verknüpfen"},
  "settings.telegram.open": {"en": "Open the bot in Telegram", "ru": "Открыть бота в Telegram", "cs": "Otevřít bota v Telegramu", "pl": "Otwórz bota w Telegramie", "de": "Bot in Telegram öffnen"},
  "settings.telegram.pressStart": {"en": "Press Start in the bot, then come back here.", "ru": "Нажмите в боте «Start» и вернитесь сюда.", "cs": "V botovi stiskněte Start a vraťte se sem.", "pl": "Naciśnij Start w bocie, a potem wróć tutaj.", "de": "Drücken Sie im Bot auf Start und kehren Sie dann hierher zurück."},
  "settings.telegram.check": {"en": "I pressed Start", "ru": "Я нажал «Start»", "cs": "Stiskl jsem Start", "pl": "Nacisnąłem Start", "de": "Ich habe Start gedrückt"},
  "settings.telegram.linkedAs": {"en": "Linked: @{username}", "ru": "Привязан: @{username}", "cs": "Propojeno: @{username}", "pl": "Połączono: @{username}", "de": "Verknüpft: @{username}"},
  "settings.telegram.linked": {"en": "Linked", "ru": "Привязан", "cs": "Propojeno", "pl": "Połączono", "de": "Verknüpft"},
  "settings.telegram.unlink": {"en": "Unlink", "ru": "Отвязать", "cs": "Odpojit", "pl": "Odłącz", "de": "Trennen"},
  "settings.telegram.failed": {"en": "Could not reach Telegram linking. Try again.", "ru": "Не удалось привязать Telegram. Попробуйте ещё раз.", "cs": "Propojení s Telegramem se nepodařilo. Zkuste to znovu.", "pl": "Nie udało się połączyć z Telegramem. Spróbuj ponownie.", "de": "Die Verknüpfung mit Telegram ist fehlgeschlagen. Bitte versuchen Sie es erneut."},
  "settings.telegram.codesHint": {"en": "Login codes: after the password, Xtrix asks for a code the bot sends to this chat.", "ru": "Коды входа: после пароля Xtrix спросит код, который бот пришлёт в этот чат.", "cs": "Přihlašovací kódy: po hesle Xtrix požádá o kód, který bot pošle do tohoto chatu.", "pl": "Kody logowania: po wpisaniu hasła Xtrix poprosi o kod, który bot wyśle na ten czat.", "de": "Anmeldecodes: Nach dem Passwort fragt Xtrix einen Code ab, den der Bot an diesen Chat sendet."},
  "settings.telegram.codesOn": {"en": "Login codes are on: signing in needs the code from this chat.", "ru": "Коды входа включены: для входа нужен код из этого чата.", "cs": "Přihlašovací kódy jsou zapnuté: přihlášení vyžaduje kód z tohoto chatu.", "pl": "Kody logowania są włączone: logowanie wymaga kodu z tego czatu.", "de": "Anmeldecodes sind aktiviert: Für die Anmeldung wird der Code aus diesem Chat benötigt."},
  "settings.telegram.turnOn": {"en": "Turn on login codes", "ru": "Включить коды входа", "cs": "Zapnout přihlašovací kódy", "pl": "Włącz kody logowania", "de": "Anmeldecodes aktivieren"},
  "settings.telegram.turnOff": {"en": "Turn off login codes", "ru": "Выключить коды входа", "cs": "Vypnout přihlašovací kódy", "pl": "Wyłącz kody logowania", "de": "Anmeldecodes deaktivieren"},
  "settings.telegram.codeLabel": {"en": "Code from the bot", "ru": "Код от бота", "cs": "Kód od bota", "pl": "Kod od bota", "de": "Code vom Bot"},
  "settings.telegram.codeSent": {"en": "The bot has sent a 6-digit code to this chat. It works for 5 minutes.", "ru": "Бот прислал в этот чат 6-значный код. Он действует 5 минут.", "cs": "Bot poslal do tohoto chatu 6místný kód. Platí 5 minut.", "pl": "Bot wysłał na ten czat 6-cyfrowy kod. Jest ważny 5 minut.", "de": "Der Bot hat einen 6-stelligen Code an diesen Chat gesendet. Er ist 5 Minuten gültig."},
  "settings.telegram.confirm": {"en": "Confirm", "ru": "Подтвердить", "cs": "Potvrdit", "pl": "Potwierdź", "de": "Bestätigen"},
  "settings.telegram.cancel": {"en": "Cancel", "ru": "Отмена", "cs": "Zrušit", "pl": "Anuluj", "de": "Abbrechen"},
  "settings.authenticator.title": {"en": "Authenticator app", "ru": "Приложение-аутентификатор", "cs": "Ověřovací aplikace", "pl": "Aplikacja uwierzytelniająca", "de": "Authenticator-App"},
  "settings.authenticator.hint": {"en": "Second factor without Telegram: after the password, Xtrix asks for a 6-digit code from Google Authenticator, Microsoft Authenticator, 1Password or a similar app.", "ru": "Второй фактор без Telegram: после пароля Xtrix спросит 6-значный код из Google Authenticator, Microsoft Authenticator, 1Password или похожего приложения.", "cs": "Druhý faktor bez Telegramu: po hesle Xtrix požádá o 6místný kód z Google Authenticator, Microsoft Authenticator, 1Password nebo podobné aplikace.", "pl": "Drugi składnik bez Telegrama: po haśle Xtrix poprosi o 6-cyfrowy kod z Google Authenticator, Microsoft Authenticator, 1Password lub podobnej aplikacji.", "de": "Zweiter Faktor ohne Telegram: Nach dem Passwort fragt Xtrix einen 6-stelligen Code aus Google Authenticator, Microsoft Authenticator, 1Password oder einer ähnlichen App ab."},
  "settings.authenticator.on": {"en": "Authenticator app is on: signing in needs the code from the app.", "ru": "Приложение-аутентификатор включено: для входа нужен код из приложения.", "cs": "Ověřovací aplikace je zapnutá: přihlášení vyžaduje kód z aplikace.", "pl": "Aplikacja uwierzytelniająca jest włączona: logowanie wymaga kodu z aplikacji.", "de": "Die Authenticator-App ist aktiviert: Für die Anmeldung wird der Code aus der App benötigt."},
  "settings.authenticator.setUp": {"en": "Set up an authenticator app", "ru": "Подключить приложение-аутентификатор", "cs": "Nastavit ověřovací aplikaci", "pl": "Skonfiguruj aplikację uwierzytelniającą", "de": "Authenticator-App einrichten"},
  "settings.authenticator.scan": {"en": "Scan the QR code in the app, then enter the code it shows.", "ru": "Отсканируйте QR-код в приложении и введите код, который оно покажет.", "cs": "Naskenujte QR kód v aplikaci a zadejte kód, který zobrazí.", "pl": "Zeskanuj kod QR w aplikacji i wpisz kod, który pokaże.", "de": "Scannen Sie den QR-Code in der App und geben Sie den angezeigten Code ein."},
  "settings.authenticator.qrAlt": {"en": "QR code for the authenticator app", "ru": "QR-код для приложения-аутентификатора", "cs": "QR kód pro ověřovací aplikaci", "pl": "Kod QR dla aplikacji uwierzytelniającej", "de": "QR-Code für die Authenticator-App"},
  "settings.authenticator.keyLabel": {"en": "Or enter the key by hand:", "ru": "Или введите ключ вручную:", "cs": "Nebo zadejte klíč ručně:", "pl": "Albo wpisz klucz ręcznie:", "de": "Oder geben Sie den Schlüssel von Hand ein:"},
  "settings.authenticator.keepKey": {"en": "Keep this key in a safe place: with it you can add the account to a new phone. Lost phone and no key — sign-in only through Xtrix support.", "ru": "Сохраните ключ в надёжном месте: с ним аккаунт можно добавить на новый телефон. Без телефона и без ключа войти можно только через поддержку Xtrix.", "cs": "Uložte si klíč na bezpečné místo: s ním přidáte účet do nového telefonu. Bez telefonu a bez klíče se přihlásíte jen přes podporu Xtrix.", "pl": "Zachowaj ten klucz w bezpiecznym miejscu: dzięki niemu dodasz konto na nowym telefonie. Bez telefonu i bez klucza zalogujesz się tylko przez wsparcie Xtrix.", "de": "Bewahren Sie den Schlüssel sicher auf: Damit fügen Sie das Konto auf einem neuen Telefon hinzu. Ohne Telefon und Schlüssel ist die Anmeldung nur über den Xtrix-Support möglich."},
  "settings.authenticator.codeLabel": {"en": "Code from the app", "ru": "Код из приложения", "cs": "Kód z aplikace", "pl": "Kod z aplikacji", "de": "Code aus der App"},
  "settings.authenticator.confirmOn": {"en": "Turn on", "ru": "Включить", "cs": "Zapnout", "pl": "Włącz", "de": "Aktivieren"},
  "settings.authenticator.confirmOff": {"en": "Turn off", "ru": "Выключить", "cs": "Vypnout", "pl": "Wyłącz", "de": "Deaktivieren"},
  "settings.authenticator.cancel": {"en": "Cancel", "ru": "Отмена", "cs": "Zrušit", "pl": "Anuluj", "de": "Abbrechen"},
  "settings.authenticator.turnOff": {"en": "Turn off the authenticator app", "ru": "Выключить приложение-аутентификатор", "cs": "Vypnout ověřovací aplikaci", "pl": "Wyłącz aplikację uwierzytelniającą", "de": "Authenticator-App deaktivieren"},
  "settings.authenticator.failed": {"en": "Could not change two-factor sign-in. Try again.", "ru": "Не удалось изменить двухфакторный вход. Попробуйте ещё раз.", "cs": "Dvoufázové přihlášení se nepodařilo změnit. Zkuste to znovu.", "pl": "Nie udało się zmienić logowania dwuskładnikowego. Spróbuj ponownie.", "de": "Die Zwei-Faktor-Anmeldung konnte nicht geändert werden. Bitte versuchen Sie es erneut."},
  "settings.legacyCurrency.title": {"en": "Currency of old visits", "ru": "Валюта старых визитов", "cs": "Měna starých návštěv", "pl": "Waluta starych wizyt", "de": "Währung alter Termine"},
  "settings.legacyCurrency.count": {"en": "{count} old visits have no currency ({from} – {to}).", "ru": "У {count} старых визитов нет валюты ({from} – {to}).", "cs": "{count} starých návštěv nemá měnu ({from} – {to}).", "pl": "{count} starych wizyt nie ma waluty ({from} – {to}).", "de": "{count} alte Termine haben keine Währung ({from} – {to})."},
  "settings.legacyCurrency.hint": {"en": "They were saved before visits kept their own currency, so reports by currency leave their money out and no exact payment can be recorded on them. Say which currency they were in — only these visits get it, once.", "ru": "Они сохранены до того, как визиты стали хранить свою валюту, поэтому отчёты по валютам не учитывают их суммы и оплату суммой на них не записать. Укажите, в какой валюте они были — валюта проставится только этим визитам, один раз.", "cs": "Byly uloženy dřív, než si návštěvy začaly pamatovat vlastní měnu, proto je přehledy podle měn nezapočítávají a nelze k nim zapsat platbu částkou. Uveďte, v jaké měně byly — dostanou ji jen tyto návštěvy, jednou.", "pl": "Zapisano je, zanim wizyty zaczęły przechowywać własną walutę, dlatego raporty według walut pomijają ich kwoty i nie da się zapisać do nich płatności kwotą. Wskaż, w jakiej walucie były — otrzymają ją tylko te wizyty, jednorazowo.", "de": "Sie wurden gespeichert, bevor Termine ihre eigene Währung speicherten. Daher lassen Berichte nach Währung ihre Beträge aus, und es lässt sich keine Zahlung mit Betrag erfassen. Geben Sie an, in welcher Währung sie waren — nur diese Termine erhalten sie, einmalig."},
  "settings.legacyCurrency.label": {"en": "Currency of these visits", "ru": "Валюта этих визитов", "cs": "Měna těchto návštěv", "pl": "Waluta tych wizyt", "de": "Währung dieser Termine"},
  "settings.legacyCurrency.confirm": {"en": "Confirm the currency", "ru": "Подтвердить валюту", "cs": "Potvrdit měnu", "pl": "Potwierdź walutę", "de": "Währung bestätigen"},
  "settings.legacyCurrency.done": {"en": "{count} visits now have the currency {currency}.", "ru": "Теперь у {count} визитов валюта {currency}.", "cs": "{count} návštěv má nyní měnu {currency}.", "pl": "{count} wizyt ma teraz walutę {currency}.", "de": "{count} Termine haben jetzt die Währung {currency}."},
  "settings.legacyCurrency.failed": {"en": "Could not save the currency of old visits.", "ru": "Не удалось сохранить валюту старых визитов.", "cs": "Měnu starých návštěv se nepodařilo uložit.", "pl": "Nie udało się zapisać waluty starych wizyt.", "de": "Die Währung alter Termine konnte nicht gespeichert werden."},
  "settings.password.title": {"en": "Password", "ru": "Пароль", "cs": "Heslo", "pl": "Hasło", "de": "Passwort"},
  "settings.password.googleOnly": {"en": "You sign in with Google. Add a password to sign in with your email as well.", "ru": "Вы входите через Google. Добавьте пароль, чтобы входить и по email.", "cs": "Přihlašujete se přes Google. Přidejte heslo, abyste se mohli přihlásit i e-mailem.", "pl": "Logujesz się przez Google. Dodaj hasło, aby móc logować się także e-mailem.", "de": "Sie melden sich über Google an. Legen Sie ein Passwort fest, um sich auch per E-Mail anmelden zu können."},
  "settings.password.set": {"en": "Set password", "ru": "Установить пароль", "cs": "Nastavit heslo", "pl": "Ustaw hasło", "de": "Passwort festlegen"},
  "settings.password.sending": {"en": "Sending…", "ru": "Отправляем…", "cs": "Odesíláme…", "pl": "Wysyłanie…", "de": "Wird gesendet…"},
  "settings.password.linkSent": {"en": "We sent a link to {email}. Open it within 30 minutes to choose your password.", "ru": "Мы отправили ссылку на {email}. Откройте её в течение 30 минут и задайте пароль.", "cs": "Poslali jsme odkaz na {email}. Otevřete ho do 30 minut a zvolte si heslo.", "pl": "Wysłaliśmy link na adres {email}. Otwórz go w ciągu 30 minut, aby wybrać hasło.", "de": "Wir haben einen Link an {email} gesendet. Öffnen Sie ihn innerhalb von 30 Minuten, um Ihr Passwort festzulegen."},
  "settings.password.linkFailed": {"en": "Could not send the link. Try again later.", "ru": "Не удалось отправить ссылку. Попробуйте позже.", "cs": "Odkaz se nepodařilo odeslat. Zkuste to později.", "pl": "Nie udało się wysłać linku. Spróbuj później.", "de": "Der Link konnte nicht gesendet werden. Bitte versuchen Sie es später erneut."},
  "settings.password.change": {"en": "Change password", "ru": "Сменить пароль", "cs": "Změnit heslo", "pl": "Zmień hasło", "de": "Passwort ändern"},
  "settings.password.changeHint": {"en": "Other devices will be signed out after the change.", "ru": "После смены пароля другие устройства выйдут из аккаунта.", "cs": "Po změně budou ostatní zařízení odhlášena.", "pl": "Po zmianie pozostałe urządzenia zostaną wylogowane.", "de": "Nach der Änderung werden die anderen Geräte abgemeldet."},
  "settings.password.current": {"en": "Current password", "ru": "Текущий пароль", "cs": "Současné heslo", "pl": "Obecne hasło", "de": "Aktuelles Passwort"},
  "settings.password.new": {"en": "New password", "ru": "Новый пароль", "cs": "Nové heslo", "pl": "Nowe hasło", "de": "Neues Passwort"},
  "settings.password.confirm": {"en": "Repeat new password", "ru": "Повторите новый пароль", "cs": "Zopakujte nové heslo", "pl": "Powtórz nowe hasło", "de": "Neues Passwort wiederholen"},
  "settings.password.saving": {"en": "Saving…", "ru": "Сохраняем…", "cs": "Ukládáme…", "pl": "Zapisywanie…", "de": "Wird gespeichert…"},
  "settings.password.changed": {"en": "Password changed.", "ru": "Пароль изменён.", "cs": "Heslo bylo změněno.", "pl": "Hasło zostało zmienione.", "de": "Das Passwort wurde geändert."},
  "settings.password.failed": {"en": "Could not change the password.", "ru": "Не удалось сменить пароль.", "cs": "Heslo se nepodařilo změnit.", "pl": "Nie udało się zmienić hasła.", "de": "Das Passwort konnte nicht geändert werden."},
  "booking.otherCategory": {"en": "Other", "ru": "Другое", "cs": "Ostatní", "pl": "Inne", "de": "Sonstige"},
  "booking.categorySelected": {"en": "{n} selected", "ru": "выбрано: {n}", "cs": "vybráno: {n}", "pl": "Wybrano: {n}", "de": "{n} ausgewählt"},
  'settings.subtitle': { en: 'Manage your account preferences', ru: 'Управляйте настройками аккаунта', cs: 'Spravujte nastavení účtu', pl: 'Zarządzaj ustawieniami konta', de: 'Verwalten Sie Ihre Kontoeinstellungen' },
  'settings.language': { en: 'Language', ru: 'Язык', cs: 'Jazyk', pl: 'Język', de: 'Sprache' },
  'settings.language_description': { en: 'Select your preferred language for the interface', ru: 'Выберите предпочитаемый язык интерфейса', cs: 'Vyberte preferovaný jazyk rozhraní', pl: 'Wybierz preferowany język interfejsu', de: 'Wählen Sie Ihre bevorzugte Oberflächensprache' },
  'settings.currency': { en: 'Currency', ru: 'Валюта', cs: 'Měna', pl: 'Waluta', de: 'Währung' },
  'settings.currency_description': { en: 'Select the currency for displaying amounts throughout the application', ru: 'Выберите валюту для отображения сумм во всем приложении', cs: 'Vyberte měnu pro zobrazení částek v celé aplikaci', pl: 'Wybierz walutę, w której będą wyświetlane kwoty w całej aplikacji', de: 'Wählen Sie die Währung für die Anzeige von Beträgen in der gesamten Anwendung' },
  'settings.currency_eur': { en: 'Euro', ru: 'Евро', cs: 'Euro', pl: 'Euro', de: 'Euro' },
  'settings.currency_usd': { en: 'US Dollar', ru: 'Доллар США', cs: 'Americký dolar', pl: 'Dolar amerykański', de: 'US-Dollar' },
  'settings.currency_czk': { en: 'Czech Koruna', ru: 'Чешская крона', cs: 'Česká koruna', pl: 'Korona czeska', de: 'Tschechische Krone' },
  'settings.currency_rub': { en: 'Russian Ruble', ru: 'Российский рубль', cs: 'Ruský rubl', pl: 'Rubel rosyjski', de: 'Russischer Rubel' },
  'settings.currency_uah': { en: 'Ukrainian Hryvnia', ru: 'Украинская гривна', cs: 'Ukrajinská hřivna', pl: 'Hrywna ukraińska', de: 'Ukrainische Hrywnja' },
  'settings.saving': { en: 'Saving...', ru: 'Сохранение...', cs: 'Ukládání...', pl: 'Zapisywanie...', de: 'Wird gespeichert...' },
  'settings.saved': { en: 'Settings saved successfully', ru: 'Настройки успешно сохранены', cs: 'Nastavení úspěšně uloženo', pl: 'Ustawienia zostały zapisane', de: 'Einstellungen erfolgreich gespeichert' },
  'settings.error_saving': { en: 'Error saving settings', ru: 'Ошибка при сохранении настроек', cs: 'Chyba při ukládání nastavení', pl: 'Błąd podczas zapisywania ustawień', de: 'Fehler beim Speichern der Einstellungen' },
  'settings.theme': { en: 'Theme', ru: 'Тема оформления', cs: 'Téma', pl: 'Motyw', de: 'Design' },
  'settings.theme_description': { en: 'Select the appearance theme', ru: 'Выберите тему оформления', cs: 'Vyberte téma vzhledu', pl: 'Wybierz motyw wyglądu', de: 'Wählen Sie das Erscheinungsbild' },
  'settings.theme_light': { en: 'Light', ru: 'Светлая', cs: 'Světlá', pl: 'Jasny', de: 'Hell' },
  'settings.theme_dark': { en: 'Dark', ru: 'Тёмная', cs: 'Tmavá', pl: 'Ciemny', de: 'Dunkel' },
  'settings.theme_system': { en: 'System', ru: 'Системная', cs: 'Systémová', pl: 'Systemowy', de: 'System' },
  'settings.timezone': { en: 'Timezone', ru: 'Часовой пояс', cs: 'Časové pásmo', pl: 'Strefa czasowa', de: 'Zeitzone' },
  'settings.timezone_description': { en: 'Select your timezone for displaying dates and times', ru: 'Выберите часовой пояс для отображения дат и времени', cs: 'Vyberte časové pásmo pro zobrazení dat a času', pl: 'Wybierz strefę czasową do wyświetlania dat i godzin', de: 'Wählen Sie Ihre Zeitzone für die Anzeige von Datum und Uhrzeit' },
  'settings.date_time_format': { en: 'Date and Time Format', ru: 'Формат даты и времени', cs: 'Formát data a času', pl: 'Format daty i godziny', de: 'Datums- und Uhrzeitformat' },
  'settings.date_format': { en: 'Date Format', ru: 'Формат даты', cs: 'Formát data', pl: 'Format daty', de: 'Datumsformat' },
  'settings.time_format': { en: 'Time Format', ru: 'Формат времени', cs: 'Formát času', pl: 'Format godziny', de: 'Zeitformat' },
  'settings.notifications': { en: 'Notifications', ru: 'Уведомления', cs: 'Oznámení', pl: 'Powiadomienia', de: 'Benachrichtigungen' },
  'settings.email_notifications': { en: 'Email Notifications', ru: 'Email-уведомления', cs: 'E-mailová oznámení', pl: 'Powiadomienia e-mail', de: 'E-Mail-Benachrichtigungen' },
  'settings.email_notifications_description': { en: 'Receive notifications via email', ru: 'Получать уведомления по электронной почте', cs: 'Přijímat oznámení e-mailem', pl: 'Otrzymuj powiadomienia e-mailem', de: 'Benachrichtigungen per E-Mail erhalten' },
  'settings.push_notifications': { en: 'Push Notifications', ru: 'Push-уведомления', cs: 'Push oznámení', pl: 'Powiadomienia push', de: 'Push-Benachrichtigungen' },
  'settings.push_notifications_description': { en: 'Receive push notifications in browser', ru: 'Получать push-уведомления в браузере', cs: 'Přijímat push oznámení v prohlížeči', pl: 'Otrzymuj powiadomienia push w przeglądarce', de: 'Push-Benachrichtigungen im Browser erhalten' },
  'settings.auto_save': { en: 'Auto-save', ru: 'Автосохранение', cs: 'Automatické ukládání', pl: 'Autozapis', de: 'Automatisches Speichern' },
  'settings.auto_save_enabled': { en: 'Enable Auto-save', ru: 'Включить автосохранение', cs: 'Povolit automatické ukládání', pl: 'Włącz autozapis', de: 'Automatisches Speichern aktivieren' },
  'settings.auto_save_description': { en: 'Automatically save form data while editing', ru: 'Автоматически сохранять данные форм при редактировании', cs: 'Automaticky ukládat data formulářů při úpravách', pl: 'Automatycznie zapisuj dane formularzy podczas edycji', de: 'Formulardaten während der Bearbeitung automatisch speichern' },
  'settings.auto_save_interval': { en: 'Auto-save Interval', ru: 'Интервал автосохранения', cs: 'Interval automatického ukládání', pl: 'Interwał autozapisu', de: 'Intervall des automatischen Speicherns' },
  'settings.seconds': { en: 'seconds', ru: 'в секундах', cs: 'v sekundách', pl: 'sekundy', de: 'Sekunden' },
  'settings.export_format': { en: 'Export Format', ru: 'Формат экспорта', cs: 'Formát exportu', pl: 'Format eksportu', de: 'Exportformat' },
  'settings.export_format_description': { en: 'Default format for exporting data', ru: 'Формат по умолчанию для экспорта данных', cs: 'Výchozí formát pro export dat', pl: 'Domyślny format eksportu danych', de: 'Standardformat für den Datenexport' },
  
  'inventory.title': { en: 'Inventory Management', ru: 'Управление складом', cs: 'Správa skladu', pl: 'Zarządzanie magazynem', de: 'Lagerverwaltung' },
  'inventory.add_product': { en: 'Add Product', ru: 'Добавить товар', cs: 'Přidat produkt', pl: 'Dodaj produkt', de: 'Produkt hinzufügen' },
  'inventory.edit_product': { en: 'Edit Product', ru: 'Редактировать товар', cs: 'Upravit produkt', pl: 'Edytuj produkt', de: 'Produkt bearbeiten' },
  'inventory.name': { en: 'Name', ru: 'Название', cs: 'Název', pl: 'Nazwa', de: 'Name' },
  'inventory.description': { en: 'Description', ru: 'Описание', cs: 'Popis', pl: 'Opis', de: 'Beschreibung' },
  'inventory.category': { en: 'Category', ru: 'Категория', cs: 'Kategorie', pl: 'Kategoria', de: 'Kategorie' },
  'inventory.quantity': { en: 'Quantity', ru: 'Количество', cs: 'Množství', pl: 'Ilość', de: 'Menge' },
  'inventory.min_quantity': { en: 'Min Quantity', ru: 'Мин. количество', cs: 'Min. množství', pl: 'Min. ilość', de: 'Mindestmenge' },
  'inventory.unit': { en: 'Unit', ru: 'Единица', cs: 'Jednotka', pl: 'Jednostka', de: 'Einheit' },
  'inventory.price': { en: 'Sale price', ru: 'Цена продажи', cs: 'Prodejní cena', pl: 'Cena sprzedaży', de: 'Verkaufspreis' },
  'inventory.purchasePrice': { en: 'Purchase price', ru: 'Закупочная цена', cs: 'Nákupní cena', pl: 'Cena zakupu', de: 'Einkaufspreis' },
  'inventory.purchasePriceHint': {
    en: 'What the salon pays for a unit. Materials used on visits are counted at this price; without it, at the sale price. A purchase with a unit cost updates it.',
    ru: 'Сколько салон платит за единицу. Материалы, потраченные на визитах, считаются по этой цене; без неё — по цене продажи. Приход с ценой за единицу обновляет её.',
    cs: 'Kolik salon platí za jednotku. Materiál spotřebovaný při návštěvách se počítá podle této ceny, bez ní podle prodejní ceny. Příjem s cenou za jednotku ji aktualizuje.',
    pl: 'Ile salon płaci za jednostkę. Materiały zużyte na wizytach liczone są po tej cenie, bez niej po cenie sprzedaży. Przyjęcie z ceną jednostkową ją aktualizuje.',
    de: 'Was der Salon für eine Einheit zahlt. Bei Terminen verbrauchtes Material wird zu diesem Preis gerechnet, ohne ihn zum Verkaufspreis. Ein Wareneingang mit Stückpreis aktualisiert ihn.',
  },
  'inventory.barcode': { en: 'Barcode', ru: 'Штрихкод', cs: 'Čárový kód', pl: 'Kod kreskowy', de: 'Barcode' },
  'inventory.supplier': { en: 'Supplier', ru: 'Поставщик', cs: 'Dodavatel', pl: 'Dostawca', de: 'Lieferant' },
  'inventory.location': { en: 'Location', ru: 'Место хранения', cs: 'Umístění', pl: 'Lokalizacja', de: 'Standort' },
  'inventory.actions': { en: 'Actions', ru: 'Действия', cs: 'Akce', pl: 'Akcje', de: 'Aktionen' },
  'inventory.edit': { en: 'Edit', ru: 'Редактировать', cs: 'Upravit', pl: 'Edytuj', de: 'Bearbeiten' },
  'inventory.confirm_delete': { en: 'Are you sure you want to delete this product?', ru: 'Вы уверены, что хотите удалить этот товар?', cs: 'Opravdu chcete smazat tento produkt?', pl: 'Na pewno chcesz usunąć ten produkt?', de: 'Möchten Sie dieses Produkt wirklich löschen?' },
  'inventory.delete': { en: 'Delete', ru: 'Удалить', cs: 'Smazat', pl: 'Usuń', de: 'Löschen' },
  'inventory.add_quantity': { en: 'Add Quantity', ru: 'Добавить количество', cs: 'Přidat množství', pl: 'Dodaj ilość', de: 'Menge hinzufügen' },
  'inventory.add_quantity_to': { en: 'Add Quantity to', ru: 'Добавить количество в', cs: 'Přidat množství do', pl: 'Dodaj ilość do', de: 'Menge hinzufügen zu' },
  'inventory.low_stock': { en: 'Low Stock', ru: 'Низкий остаток', cs: 'Nízký stav', pl: 'Niski stan', de: 'Niedriger Bestand' },
  'inventory.low_stock_warning': { en: 'Low Stock Warning: {count} product(s) need restocking', ru: 'Предупреждение: {count} товар(ов) нуждается в пополнении', cs: 'Varování: {count} produktů potřebuje doplnění', pl: 'Uwaga: {count} produktów wymaga uzupełnienia', de: 'Warnung: {count} Produkte müssen aufgefüllt werden' },
  'inventory.low_stock_description': { en: 'Some products are running low. Please restock to avoid shortages.', ru: 'Некоторые товары заканчиваются. Пожалуйста, пополните склад.', cs: 'Některé produkty docházejí. Prosím doplňte sklad.', pl: 'Niektórym produktom kończy się zapas. Uzupełnij magazyn.', de: 'Bei einigen Produkten wird der Bestand knapp. Bitte füllen Sie das Lager auf.' },
  'inventory.low_stock_only': { en: 'Low Stock Only', ru: 'Только низкий остаток', cs: 'Jen nízká zásoba', pl: 'Tylko niski stan', de: 'Nur niedriger Bestand' },
  'inventory.search_placeholder': { en: 'Search products...', ru: 'Поиск товаров...', cs: 'Hledat produkty...', pl: 'Szukaj produktów...', de: 'Produkte suchen...' },
  'inventory.no_products': { en: 'No products found', ru: 'Товары не найдены', cs: 'Produkty nenalezeny', pl: 'Nie znaleziono produktów', de: 'Keine Produkte gefunden' },
  
  'analytics.title': { en: 'Analytics', ru: 'Аналитика', cs: 'Analytika', pl: 'Analityka', de: 'Analysen' },
  'analytics.subtitle': { en: 'Advanced analytics and insights for your business', ru: 'Расширенная аналитика и выводы для вашего бизнеса', cs: 'Pokročilá analytika a poznatky pro váš podnik', pl: 'Zaawansowana analityka i wnioski dla Twojego biznesu', de: 'Erweiterte Analysen und Erkenntnisse für Ihr Unternehmen' },
  'analytics.retention': { en: 'Retention', ru: 'Удержание', cs: 'Retence', pl: 'Retencja', de: 'Kundenbindung' },
  'analytics.cohorts': { en: 'Cohorts', ru: 'Когорты', cs: 'Kohorty', pl: 'Kohorty', de: 'Kohorten' },
  'analytics.trends': { en: 'Trends', ru: 'Тренды', cs: 'Trendy', pl: 'Trendy', de: 'Trends' },
  'analytics.forecast': { en: 'Forecast', ru: 'Прогноз', cs: 'Předpověď', pl: 'Prognoza', de: 'Prognose' },
  'analytics.services_specialists': { en: 'Services & Specialists', ru: 'Услуги и мастера', cs: 'Služby a specialisté', pl: 'Usługi i specjaliści', de: 'Leistungen und Spezialisten' },
  'analytics.insights': { en: 'Insights', ru: 'Выводы', cs: 'Poznatky', pl: 'Wnioski', de: 'Erkenntnisse' },
  'analytics.benchmarks': { en: 'Benchmarks', ru: 'Сравнение с рынком', cs: 'Srovnávací hodnoty', pl: 'Wartości referencyjne', de: 'Benchmarks' },
  'analytics.byService': { en: 'By service', ru: 'По услугам', cs: 'Podle služeb', pl: 'Według usług', de: 'Nach Leistung' },
  'analytics.bySpecialist': { en: 'By specialist', ru: 'По мастерам', cs: 'Podle specialistů', pl: 'Według specjalistów', de: 'Nach Spezialist' },
  'analytics.forecastPeriod': { en: 'Period', ru: 'Период', cs: 'Období', pl: 'Okres', de: 'Zeitraum' },
  'analytics.forecastValue': { en: 'Forecast', ru: 'Прогноз', cs: 'Předpověď', pl: 'Prognoza', de: 'Prognose' },
  'analytics.retention_7_days': { en: '7-Day Retention', ru: 'Удержание за 7 дней', cs: '7denní retence', pl: 'Retencja 7-dniowa', de: '7-Tage-Kundenbindung' },
  'analytics.retention_30_days': { en: '30-Day Retention', ru: 'Удержание за 30 дней', cs: '30denní retence', pl: 'Retencja 30-dniowa', de: '30-Tage-Kundenbindung' },
  'analytics.retention_90_days': { en: '90-Day Retention', ru: 'Удержание за 90 дней', cs: '90denní retence', pl: 'Retencja 90-dniowa', de: '90-Tage-Kundenbindung' },
  'analytics.repeat_rate': { en: 'Repeat Rate', ru: 'Процент повторных клиентов', cs: 'Míra opakování', pl: 'Wskaźnik powrotów', de: 'Wiederkehrrate' },
  'analytics.avg_days_between_visits': { en: 'Avg Days Between Visits', ru: 'Среднее дней между визитами', cs: 'Průměr dní mezi návštěvami', pl: 'Średnia liczba dni między wizytami', de: 'Ø Tage zwischen Terminen' },
  'analytics.total_clients': { en: 'Total Clients', ru: 'Всего клиентов', cs: 'Celkem klientů', pl: 'Klienci łącznie', de: 'Kunden gesamt' },
  'analytics.repeat_clients': { en: 'Repeat Clients', ru: 'Повторные клиенты', cs: 'Opakující se klienti', pl: 'Klienci powracający', de: 'Wiederkehrende Kunden' },
  'analytics.cohort_month': { en: 'Cohort Month', ru: 'Месяц когорты', cs: 'Měsíc kohorty', pl: 'Miesiąc kohorty', de: 'Kohortenmonat' },
  'analytics.trend_metric': { en: 'Metric', ru: 'Метрика', cs: 'Metrika', pl: 'Wskaźnik', de: 'Kennzahl' },
  'analytics.trend_comparison': { en: 'Comparison', ru: 'Сравнение', cs: 'Porovnání', pl: 'Porównanie', de: 'Vergleich' },
  'analytics.current_value': { en: 'Current', ru: 'Текущее', cs: 'Aktuální', pl: 'Obecna', de: 'Aktuell' },
  'analytics.previous_value': { en: 'Previous', ru: 'Предыдущее', cs: 'Předchozí', pl: 'Poprzednia', de: 'Vorherig' },
  'analytics.change': { en: 'Change', ru: 'Изменение', cs: 'Změna', pl: 'Zmiana', de: 'Änderung' },
  'analytics.change_percent': { en: 'Change %', ru: 'Изменение %', cs: 'Změna %', pl: 'Zmiana %', de: 'Änderung %' },
  'analytics.trend_up': { en: 'Up', ru: 'Вверх', cs: 'Nahoru', pl: 'W górę', de: 'Aufwärts' },
  'analytics.trend_down': { en: 'Down', ru: 'Вниз', cs: 'Dolů', pl: 'W dół', de: 'Abwärts' },
  'analytics.trend_stable': { en: 'Stable', ru: 'Стабильно', cs: 'Stabilní', pl: 'Stabilny', de: 'Stabil' },
  'analytics.forecast_type': { en: 'Forecast Type', ru: 'Тип прогноза', cs: 'Typ předpovědi', pl: 'Typ prognozy', de: 'Prognosetyp' },
  'analytics.forecast_periods': { en: 'Periods', ru: 'Периоды', cs: 'Období', pl: 'Okresy', de: 'Zeiträume' },
  'analytics.historical_average': { en: 'Historical Average', ru: 'Историческое среднее', cs: 'Historický průměr', pl: 'Średnia historyczna', de: 'Historischer Durchschnitt' },
  'analytics.last_value': { en: 'Last Value', ru: 'Последнее значение', cs: 'Poslední hodnota', pl: 'Ostatnia wartość', de: 'Letzter Wert' },
  'analytics.service_name': { en: 'Service', ru: 'Услуга', cs: 'Služba', pl: 'Usługa', de: 'Leistung' },
  'analytics.visit_count': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy', pl: 'Wizyty', de: 'Termine' },
  'analytics.total_revenue': { en: 'Total Revenue', ru: 'Общая выручка', cs: 'Celkový příjem', pl: 'Przychód łącznie', de: 'Gesamtumsatz' },
  'analytics.avg_price': { en: 'Avg Price', ru: 'Средняя цена', cs: 'Průměrná cena', pl: 'Średnia cena', de: 'Ø Preis' },
  'analytics.unique_clients': { en: 'Unique Clients', ru: 'Уникальные клиенты', cs: 'Unikátní klienti', pl: 'Unikalni klienci', de: 'Eindeutige Kunden' },
  'analytics.ltv_per_client': { en: 'LTV per Client', ru: 'LTV на клиента', cs: 'LTV na klienta', pl: 'LTV na klienta', de: 'LTV pro Kunde' },
  'analytics.visits_per_client': { en: 'Visits per Client', ru: 'Визиты на клиента', cs: 'Návštěvy na klienta', pl: 'Wizyty na klienta', de: 'Termine pro Kunde' },
  'analytics.specialist_name': { en: 'Specialist', ru: 'Мастер', cs: 'Specialista', pl: 'Specjalista', de: 'Spezialist' },
  'analytics.avg_check': { en: 'Avg Check', ru: 'Средний чек', cs: 'Průměrná útrata', pl: 'Średni rachunek', de: 'Ø Rechnungsbetrag' },
  'analytics.revenue_per_client': { en: 'Revenue per Client', ru: 'Выручка на клиента', cs: 'Příjem na klienta', pl: 'Przychód na klienta', de: 'Umsatz pro Kunde' },
  'analytics.insight_type_info': { en: 'Info', ru: 'Информация', cs: 'Informace', pl: 'Informacja', de: 'Information' },
  'analytics.insight_type_warning': { en: 'Warning', ru: 'Предупреждение', cs: 'Varování', pl: 'Ostrzeżenie', de: 'Warnung' },
  'analytics.insight_type_success': { en: 'Success', ru: 'Успех', cs: 'Úspěch', pl: 'Sukces', de: 'Erfolg' },
  'analytics.insight_priority_low': { en: 'Low', ru: 'Низкий', cs: 'Nízký', pl: 'Niski', de: 'Niedrig' },
  'analytics.insight_priority_medium': { en: 'Medium', ru: 'Средний', cs: 'Střední', pl: 'Średni', de: 'Mittel' },
  'analytics.insight_priority_high': { en: 'High', ru: 'Высокий', cs: 'Vysoký', pl: 'Wysoki', de: 'Hoch' },
  'analytics.benchmarks_available': { en: 'Benchmarks Available', ru: 'Сравнение с рынком доступно', cs: 'Srovnávací hodnoty dostupné', pl: 'Wartości referencyjne dostępne', de: 'Benchmarks verfügbar' },
  'analytics.benchmarks_not_available': { en: 'Not enough data for benchmarks', ru: 'Недостаточно данных для сравнения с рынком', cs: 'Nedostatek dat pro srovnávací hodnoty', pl: 'Za mało danych do wartości referencyjnych', de: 'Nicht genug Daten für Benchmarks' },
  'analytics.business_count': { en: 'Businesses Analyzed', ru: 'Бизнесов проанализировано', cs: 'Analyzovaných podniků', pl: 'Przeanalizowane firmy', de: 'Analysierte Unternehmen' },
  'analytics.avg_check_benchmark': { en: 'Avg Check', ru: 'Средний чек', cs: 'Průměrná útrata', pl: 'Średni rachunek', de: 'Ø Rechnungsbetrag' },
  'analytics.avg_visits_per_client': { en: 'Avg Visits per Client', ru: 'Среднее визитов на клиента', cs: 'Průměr návštěv na klienta', pl: 'Średnia liczba wizyt na klienta', de: 'Ø Termine pro Kunde' },
  'analytics.avg_retention_rate': { en: 'Avg Retention Rate', ru: 'Средняя удерживаемость', cs: 'Průměrná retence', pl: 'Średnia retencja', de: 'Ø Kundenbindungsrate' },
  'analytics.avg_daily_load': { en: 'Avg Daily Load', ru: 'Средняя дневная загрузка', cs: 'Průměrné denní zatížení', pl: 'Średnie dzienne obłożenie', de: 'Ø Tagesauslastung' },
  'analytics.no_data': { en: 'No data available', ru: 'Нет данных', cs: 'Žádná data', pl: 'Brak danych', de: 'Keine Daten verfügbar' },
  'analytics.loading': { en: 'Loading...', ru: 'Загрузка...', cs: 'Načítání...', pl: 'Ładowanie...', de: 'Wird geladen...' },
  'analytics.date_from': { en: 'Date From', ru: 'Дата от', cs: 'Datum od', pl: 'Data od', de: 'Datum von' },
  'analytics.date_to': { en: 'Date To', ru: 'Дата до', cs: 'Datum do', pl: 'Data do', de: 'Datum bis' },
  'analytics.metric_revenue': { en: 'Revenue', ru: 'Выручка', cs: 'Příjem', pl: 'Przychód', de: 'Umsatz' },
  'analytics.metric_clients': { en: 'Clients', ru: 'Клиенты', cs: 'Klienti', pl: 'Klienci', de: 'Kunden' },
  'analytics.metric_visits': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy', pl: 'Wizyty', de: 'Termine' },
  'analytics.metric_average_check': { en: 'Average Check', ru: 'Средний чек', cs: 'Průměrná útrata', pl: 'Średni rachunek', de: 'Ø Rechnungsbetrag' },
  'analytics.metric_load': { en: 'Load', ru: 'Загрузка', cs: 'Zatížení', pl: 'Obłożenie', de: 'Auslastung' },
  'analytics.comparison_mom': { en: 'Month over Month', ru: 'Месяц к месяцу', cs: 'Měsíc k měsíci', pl: 'Miesiąc do miesiąca', de: 'Monat zu Monat' },
  'analytics.comparison_wow': { en: 'Week over Week', ru: 'Неделя к неделе', cs: 'Týden k týdnu', pl: 'Tydzień do tygodnia', de: 'Woche zu Woche' },
  'analytics.comparison_yoy': { en: 'Year over Year', ru: 'Год к году', cs: 'Rok k roku', pl: 'Rok do roku', de: 'Jahr zu Jahr' },
  'analytics.forecast_revenue': { en: 'Revenue', ru: 'Выручка', cs: 'Příjem', pl: 'Przychód', de: 'Umsatz' },
  'analytics.forecast_visits': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy', pl: 'Wizyty', de: 'Termine' },
  
  'finance.title': { en: 'Financial Reports', ru: 'Финансовые отчёты', cs: 'Finanční zprávy', pl: 'Raporty finansowe', de: 'Finanzberichte' },
  'finance.subtitle': { en: 'Revenue, expenses, and profit analysis', ru: 'Анализ доходов, расходов и прибыли', cs: 'Analýza příjmů, výdajů a zisku', pl: 'Analiza przychodów, wydatków i zysku', de: 'Analyse von Einnahmen, Ausgaben und Gewinn' },
  'finance.revenue': { en: 'Revenue', ru: 'Доходы', cs: 'Příjmy', pl: 'Przychody', de: 'Einnahmen' },
  'finance.product_sales': { en: 'Product sales', ru: 'Продажи товаров', cs: 'Prodej zboží', pl: 'Sprzedaż produktów', de: 'Produktverkäufe' },
  'inbox.translationTitle': { en: 'Translate chats', ru: 'Переводить переписку', cs: 'Překládat konverzace', pl: 'Tłumacz rozmowy', de: 'Chats übersetzen' },
  'inbox.translationHint': { en: 'Everyone writes in their own language; the client gets only the translation, the original stays with the message. Numbers, times, prices and links are checked against the original.', ru: 'Каждый пишет на своём языке; клиент получает только перевод, оригинал остаётся при сообщении. Числа, время, цены и ссылки сверяются с оригиналом.', cs: 'Každý píše svým jazykem; klient dostane jen překlad, originál zůstává u zprávy. Čísla, časy, ceny a odkazy se porovnávají s originálem.', pl: 'Każdy pisze w swoim języku; klient dostaje tylko tłumaczenie, oryginał zostaje przy wiadomości. Liczby, godziny, ceny i linki są porównywane z oryginałem.', de: 'Jeder schreibt in seiner Sprache; der Kunde erhält nur die Übersetzung, das Original bleibt bei der Nachricht. Zahlen, Uhrzeiten, Preise und Links werden mit dem Original verglichen.' },
  'inbox.myLanguage': { en: 'I write in', ru: 'Я пишу на', cs: 'Píšu v jazyce', pl: 'Piszę po', de: 'Ich schreibe auf' },
  'inbox.myLanguageNone': { en: 'No translation', ru: 'Без перевода', cs: 'Bez překladu', pl: 'Bez tłumaczenia', de: 'Ohne Übersetzung' },
  'inbox.translationSaveFailed': { en: 'Could not save the translation settings', ru: 'Не удалось сохранить настройки перевода', cs: 'Nastavení překladu se nepodařilo uložit', pl: 'Nie udało się zapisać ustawień tłumaczenia', de: 'Übersetzungseinstellungen konnten nicht gespeichert werden' },
  'inbox.translate': { en: 'Translate', ru: 'Перевести', cs: 'Přeložit', pl: 'Przetłumacz', de: 'Übersetzen' },
  'inbox.translateFailed': { en: 'Could not translate the answer', ru: 'Не удалось перевести ответ', cs: 'Odpověď se nepodařilo přeložit', pl: 'Nie udało się przetłumaczyć odpowiedzi', de: 'Die Antwort konnte nicht übersetzt werden' },
  'inbox.translateUnknownLanguage': { en: 'The client\'s language is not known yet, the answer goes out as written.', ru: 'Язык клиента пока неизвестен, ответ уйдёт как написан.', cs: 'Jazyk klienta zatím neznáme, odpověď odejde tak, jak je napsaná.', pl: 'Język klienta nie jest jeszcze znany, odpowiedź zostanie wysłana tak, jak napisana.', de: 'Die Sprache des Kunden ist noch unbekannt, die Antwort geht so hinaus, wie sie geschrieben ist.' },
  'inbox.translationPreview': { en: 'The client will get', ru: 'Клиент получит', cs: 'Klient dostane', pl: 'Klient otrzyma', de: 'Der Kunde erhält' },
  'inbox.translationMismatch': { en: 'The translation lost or changed:', ru: 'В переводе пропало или изменилось:', cs: 'V překladu chybí nebo se změnilo:', pl: 'W tłumaczeniu zniknęło lub zmieniło się:', de: 'In der Übersetzung fehlt oder änderte sich:' },
  'inbox.sendTranslation': { en: 'Send translation', ru: 'Отправить перевод', cs: 'Odeslat překlad', pl: 'Wyślij tłumaczenie', de: 'Übersetzung senden' },
  'inbox.sendAnyway': { en: 'Send anyway', ru: 'Всё равно отправить', cs: 'Přesto odeslat', pl: 'Wyślij mimo to', de: 'Trotzdem senden' },
  'inbox.original': { en: 'Original', ru: 'Оригинал', cs: 'Originál', pl: 'Oryginał', de: 'Original' },
  'inbox.translated': { en: 'Translation', ru: 'Перевод', cs: 'Překlad', pl: 'Tłumaczenie', de: 'Übersetzung' },
  'inbox.clientGot': { en: 'What the client got', ru: 'Что получил клиент', cs: 'Co dostal klient', pl: 'Co otrzymał klient', de: 'Was der Kunde erhielt' },
  'clientPrivacy.title': { en: 'Client data (GDPR)', ru: 'Данные клиента (GDPR)', cs: 'Údaje klienta (GDPR)', pl: 'Dane klienta (RODO)', de: 'Kundendaten (DSGVO)' },
  'clientPrivacy.description': { en: 'When the client asks: download everything the salon keeps about them, or erase them. Visits and payments stay in the books without a name.', ru: 'По запросу клиента: скачать всё, что салон о нём хранит, или стереть его. Визиты и оплаты остаются в учёте без имени.', cs: 'Na žádost klienta: stáhněte vše, co o něm salon uchovává, nebo ho smažte. Návštěvy a platby zůstanou v evidenci bez jména.', pl: 'Na prośbę klienta: pobierz wszystko, co salon o nim przechowuje, albo go usuń. Wizyty i płatności zostają w ewidencji bez imienia.', de: 'Auf Wunsch des Kunden: alles herunterladen, was der Salon über ihn speichert, oder ihn löschen. Termine und Zahlungen bleiben ohne Namen in der Buchhaltung.' },
  'clientPrivacy.export': { en: 'Download client data', ru: 'Скачать данные клиента', cs: 'Stáhnout údaje klienta', pl: 'Pobierz dane klienta', de: 'Kundendaten herunterladen' },
  'clientPrivacy.erase': { en: 'Erase client', ru: 'Стереть клиента', cs: 'Smazat klienta', pl: 'Usuń klienta', de: 'Kunden löschen' },
  'clientPrivacy.confirmText': { en: 'Notes, fields, chats, formulas, photos, consents and reviews of this client are deleted for good; the card stays as “Deleted client”.', ru: 'Заметки, поля, переписка, формулы, фото, согласия и отзывы клиента удаляются навсегда; карточка остаётся как «Deleted client».', cs: 'Poznámky, pole, konverzace, receptury, fotky, souhlasy a recenze klienta se smažou natrvalo; karta zůstane jako „Deleted client“.', pl: 'Notatki, pola, rozmowy, receptury, zdjęcia, zgody i opinie klienta zostaną usunięte na zawsze; karta zostanie jako „Deleted client”.', de: 'Notizen, Felder, Chats, Rezepturen, Fotos, Einwilligungen und Bewertungen des Kunden werden endgültig gelöscht; die Karte bleibt als „Deleted client“.' },
  'clientPrivacy.typeName': { en: 'Type the client’s name', ru: 'Введите имя клиента', cs: 'Napište jméno klienta', pl: 'Wpisz imię klienta', de: 'Namen des Kunden eingeben' },
  'clientPrivacy.confirm': { en: 'Erase for good', ru: 'Стереть навсегда', cs: 'Smazat natrvalo', pl: 'Usuń na zawsze', de: 'Endgültig löschen' },
  'clientPrivacy.cancel': { en: 'Cancel', ru: 'Отмена', cs: 'Zrušit', pl: 'Anuluj', de: 'Abbrechen' },
  'clientPrivacy.exportFailed': { en: 'Could not download the client data', ru: 'Не удалось скачать данные клиента', cs: 'Údaje klienta se nepodařilo stáhnout', pl: 'Nie udało się pobrać danych klienta', de: 'Kundendaten konnten nicht heruntergeladen werden' },
  'clientPrivacy.eraseFailed': { en: 'Could not erase the client', ru: 'Не удалось стереть клиента', cs: 'Klienta se nepodařilo smazat', pl: 'Nie udało się usunąć klienta', de: 'Kunde konnte nicht gelöscht werden' },
  'notifications.reminderOffsets': { en: 'Reminders, hours before the visit', ru: 'Напоминания, за сколько часов до визита', cs: 'Připomínky, kolik hodin před návštěvou', pl: 'Przypomnienia, ile godzin przed wizytą', de: 'Erinnerungen, Stunden vor dem Termin' },
  'notifications.reminderOffsetsHint': { en: 'For example 24, 2 - up to three. Empty: one reminder the day before at the time above.', ru: 'Например 24, 2 — до трёх. Пусто: одно напоминание накануне во время выше.', cs: 'Například 24, 2 – nejvýš tři. Prázdné: jedna připomínka den předem v čase výše.', pl: 'Na przykład 24, 2 – maksymalnie trzy. Puste: jedno przypomnienie dzień wcześniej o godzinie powyżej.', de: 'Zum Beispiel 24, 2 – höchstens drei. Leer: eine Erinnerung am Vortag zur Uhrzeit oben.' },
  'notifications.reminderOffsetsInvalid': { en: 'Up to three different numbers from 1 to 168', ru: 'До трёх разных чисел от 1 до 168', cs: 'Nejvýš tři různá čísla od 1 do 168', pl: 'Maksymalnie trzy różne liczby od 1 do 168', de: 'Höchstens drei verschiedene Zahlen von 1 bis 168' },
  'settings.sessions.title': { en: 'Signed-in devices', ru: 'Устройства со входом', cs: 'Přihlášená zařízení', pl: 'Zalogowane urządzenia', de: 'Angemeldete Geräte' },
  'settings.sessions.hint': { en: 'When a new device signs in, we email you. End any session you do not recognise and change your password.', ru: 'При входе с нового устройства мы присылаем письмо. Незнакомый сеанс завершите и смените пароль.', cs: 'Při přihlášení z nového zařízení vám pošleme e-mail. Neznámou relaci ukončete a změňte heslo.', pl: 'Gdy zaloguje się nowe urządzenie, wyślemy e-mail. Nieznaną sesję zakończ i zmień hasło.', de: 'Meldet sich ein neues Gerät an, schicken wir eine E-Mail. Beenden Sie unbekannte Sitzungen und ändern Sie Ihr Passwort.' },
  'settings.sessions.unknownDevice': { en: 'Unknown device', ru: 'Неизвестное устройство', cs: 'Neznámé zařízení', pl: 'Nieznane urządzenie', de: 'Unbekanntes Gerät' },
  'settings.sessions.thisDevice': { en: 'This device', ru: 'Это устройство', cs: 'Toto zařízení', pl: 'To urządzenie', de: 'Dieses Gerät' },
  'settings.sessions.signedIn': { en: 'Signed in {date}', ru: 'Вход {date}', cs: 'Přihlášení {date}', pl: 'Zalogowano {date}', de: 'Angemeldet {date}' },
  'settings.sessions.lastActive': { en: 'last active {date}', ru: 'активность {date}', cs: 'naposledy aktivní {date}', pl: 'ostatnia aktywność {date}', de: 'zuletzt aktiv {date}' },
  'settings.sessions.end': { en: 'End session', ru: 'Завершить сеанс', cs: 'Ukončit relaci', pl: 'Zakończ sesję', de: 'Sitzung beenden' },
  'settings.sessions.ending': { en: 'Ending…', ru: 'Завершаем…', cs: 'Ukončuji…', pl: 'Kończenie…', de: 'Wird beendet…' },
  'settings.sessions.endFailed': { en: 'Could not end the session', ru: 'Не удалось завершить сеанс', cs: 'Relaci se nepodařilo ukončit', pl: 'Nie udało się zakończyć sesji', de: 'Sitzung konnte nicht beendet werden' },
  'settings.sessions.endOthers': { en: 'End all other sessions', ru: 'Завершить все остальные сеансы', cs: 'Ukončit všechny ostatní relace', pl: 'Zakończ wszystkie pozostałe sesje', de: 'Alle anderen Sitzungen beenden' },
  'settings.sessions.endOthersConfirm': { en: 'End the session on {count} other devices? This device stays signed in.', ru: 'Завершить сеансы на других устройствах ({count})? На этом устройстве вход останется.', cs: 'Ukončit relace na ostatních zařízeních ({count})? Na tomto zařízení zůstanete přihlášeni.', pl: 'Zakończyć sesje na pozostałych urządzeniach ({count})? Na tym urządzeniu pozostaniesz zalogowany.', de: 'Sitzungen auf anderen Geräten ({count}) beenden? Auf diesem Gerät bleiben Sie angemeldet.' },
  'schedule.tab.leave': { en: 'Days off', ru: 'Отпуска', cs: 'Volno', pl: 'Urlopy', de: 'Urlaub' },
  'leave.askTitle': { en: 'Ask for days off', ru: 'Попросить выходные', cs: 'Požádat o volno', pl: 'Poproś o wolne', de: 'Freie Tage beantragen' },
  'leave.kind': { en: 'Kind', ru: 'Вид', cs: 'Druh', pl: 'Rodzaj', de: 'Art' },
  'leave.kind.vacation': { en: 'Vacation', ru: 'Отпуск', cs: 'Dovolená', pl: 'Urlop', de: 'Urlaub' },
  'leave.kind.day_off': { en: 'Day off', ru: 'Отгул', cs: 'Volno', pl: 'Dzień wolny', de: 'Freier Tag' },
  'leave.kind.sick': { en: 'Sick leave', ru: 'Больничный', cs: 'Nemoc', pl: 'Zwolnienie lekarskie', de: 'Krankheit' },
  'leave.from': { en: 'From', ru: 'С', cs: 'Od', pl: 'Od', de: 'Von' },
  'leave.to': { en: 'To', ru: 'По', cs: 'Do', pl: 'Do', de: 'Bis' },
  'leave.note': { en: 'Comment', ru: 'Комментарий', cs: 'Poznámka', pl: 'Komentarz', de: 'Kommentar' },
  'leave.ask': { en: 'Ask for days off', ru: 'Отправить заявку', cs: 'Odeslat žádost', pl: 'Wyślij wniosek', de: 'Antrag senden' },
  'leave.salonTitle': { en: 'Requests in the salon', ru: 'Заявки салона', cs: 'Žádosti v salonu', pl: 'Wnioski w salonie', de: 'Anträge im Salon' },
  'leave.mineTitle': { en: 'My requests', ru: 'Мои заявки', cs: 'Moje žádosti', pl: 'Moje wnioski', de: 'Meine Anträge' },
  'leave.empty': { en: 'No requests yet', ru: 'Заявок пока нет', cs: 'Zatím žádné žádosti', pl: 'Brak wniosków', de: 'Noch keine Anträge' },
  'leave.status.pending': { en: 'Waiting', ru: 'Ждёт решения', cs: 'Čeká', pl: 'Oczekuje', de: 'Wartet' },
  'leave.status.approved': { en: 'Approved', ru: 'Одобрена', cs: 'Schváleno', pl: 'Zatwierdzony', de: 'Genehmigt' },
  'leave.status.rejected': { en: 'Rejected', ru: 'Отклонена', cs: 'Zamítnuto', pl: 'Odrzucony', de: 'Abgelehnt' },
  'leave.status.cancelled': { en: 'Cancelled', ru: 'Отменена', cs: 'Zrušeno', pl: 'Anulowany', de: 'Storniert' },
  'leave.visits': { en: '{count} visit(s) on these days', ru: 'Визитов в эти дни: {count}', cs: 'Návštěv v těchto dnech: {count}', pl: 'Wizyt w te dni: {count}', de: 'Termine an diesen Tagen: {count}' },
  'leave.visitsWarning': { en: 'These visits are still standing. Move them or tell the clients before approving.', ru: 'Эти визиты ещё стоят. Перенесите их или предупредите клиентов до одобрения.', cs: 'Tyto návštěvy stále platí. Před schválením je přesuňte nebo informujte klienty.', pl: 'Te wizyty nadal są zaplanowane. Przenieś je lub uprzedź klientów przed zatwierdzeniem.', de: 'Diese Termine stehen noch. Verschieben Sie sie oder informieren Sie die Kunden vor der Genehmigung.' },
  'leave.approve': { en: 'Approve', ru: 'Одобрить', cs: 'Schválit', pl: 'Zatwierdź', de: 'Genehmigen' },
  'leave.approveAnyway': { en: 'Approve anyway', ru: 'Всё равно одобрить', cs: 'Přesto schválit', pl: 'Zatwierdź mimo to', de: 'Trotzdem genehmigen' },
  'leave.reject': { en: 'Reject', ru: 'Отклонить', cs: 'Zamítnout', pl: 'Odrzuć', de: 'Ablehnen' },
  'leave.cancel': { en: 'Take back', ru: 'Отозвать', cs: 'Stáhnout', pl: 'Wycofaj', de: 'Zurückziehen' },
  'leave.saveFailed': { en: 'Could not save the request', ru: 'Не удалось сохранить заявку', cs: 'Žádost se nepodařilo uložit', pl: 'Nie udało się zapisać wniosku', de: 'Antrag konnte nicht gespeichert werden' },
  'salonExit.title': { en: 'Leave Xtrix', ru: 'Уйти из Xtrix', cs: 'Odejít z Xtrix', pl: 'Odejdź z Xtrix', de: 'Xtrix verlassen' },
  'salonExit.description': { en: 'Download everything the salon has, or close the salon. Your plan can be cancelled on its own page:', ru: 'Скачайте все данные салона или закройте салон. Подписку можно отменить на её странице:', cs: 'Stáhněte všechna data salonu nebo salon zavřete. Předplatné zrušíte na jeho stránce:', pl: 'Pobierz wszystkie dane salonu lub zamknij salon. Subskrypcję anulujesz na jej stronie:', de: 'Laden Sie alle Daten des Salons herunter oder schließen Sie den Salon. Das Abo kündigen Sie auf seiner Seite:' },
  'salonExit.subscriptionLink': { en: 'Subscription', ru: 'Подписка', cs: 'Předplatné', pl: 'Subskrypcja', de: 'Abo' },
  'salonExit.export': { en: 'Download all data', ru: 'Скачать все данные', cs: 'Stáhnout všechna data', pl: 'Pobierz wszystkie dane', de: 'Alle Daten herunterladen' },
  'salonExit.exportFailed': { en: 'Could not prepare the download', ru: 'Не удалось подготовить выгрузку', cs: 'Export se nepodařilo připravit', pl: 'Nie udało się przygotować eksportu', de: 'Export konnte nicht erstellt werden' },
  'salonExit.delete': { en: 'Close the salon…', ru: 'Закрыть салон…', cs: 'Zavřít salon…', pl: 'Zamknij salon…', de: 'Salon schließen…' },
  'salonExit.confirmText': { en: 'The online booking link and the gift shop close at once, and the plan stops renewing. In 90 days the salon closes and its data moves to the archive; until then you can change your mind. You can download everything while the plan is active and for 3 days after it ends. To have the data erased for good, write to {email}.', ru: 'Ссылка на онлайн-запись и магазин сертификатов закроются сразу, подписка больше не продлится. Через 90 дней салон закроется, а его данные уйдут в архив; до этого можно передумать. Скачать всё можно, пока действует подписка, и ещё 3 дня после её конца. Чтобы удалить данные насовсем, напишите на {email}.', cs: 'Odkaz na online rezervace a obchod s poukazy se hned zavřou a předplatné se už neprodlouží. Za 90 dní se salon zavře a jeho data se přesunou do archivu; do té doby si to můžete rozmyslet. Vše si můžete stáhnout, dokud předplatné platí, a ještě 3 dny po jeho konci. Chcete-li data smazat natrvalo, napište na {email}.', pl: 'Link do rezerwacji online i sklep z bonami zamkną się od razu, a subskrypcja nie zostanie przedłużona. Za 90 dni salon zostanie zamknięty, a jego dane trafią do archiwum; do tego czasu możesz zmienić zdanie. Wszystko możesz pobrać, dopóki subskrypcja działa, i jeszcze 3 dni po jej końcu. Aby trwale usunąć dane, napisz na {email}.', de: 'Der Online-Buchungslink und der Gutscheinshop schließen sofort, das Abo verlängert sich nicht mehr. In 90 Tagen wird der Salon geschlossen und seine Daten kommen ins Archiv; bis dahin können Sie es sich anders überlegen. Herunterladen können Sie alles, solange das Abo läuft, und noch 3 Tage danach. Um die Daten endgültig löschen zu lassen, schreiben Sie an {email}.' },
  'salonExit.typeName': { en: 'Type the salon name to confirm', ru: 'Введите название салона для подтверждения', cs: 'Pro potvrzení napište název salonu', pl: 'Wpisz nazwę salonu, aby potwierdzić', de: 'Salonnamen zur Bestätigung eingeben' },
  'salonExit.confirm': { en: 'Close in 90 days', ru: 'Закрыть через 90 дней', cs: 'Zavřít za 90 dní', pl: 'Zamknij za 90 dni', de: 'In 90 Tagen schließen' },
  'salonExit.cancel': { en: 'Cancel', ru: 'Отмена', cs: 'Zrušit', pl: 'Anuluj', de: 'Abbrechen' },
  'salonExit.deleteFailed': { en: 'Could not save the request', ru: 'Не удалось сохранить запрос', cs: 'Žádost se nepodařilo uložit', pl: 'Nie udało się zapisać prośby', de: 'Anfrage konnte nicht gespeichert werden' },
  'salonExit.scheduled': { en: 'The salon will be closed on {date}. The booking link is closed already.', ru: 'Салон закроется {date}. Ссылка на запись уже закрыта.', cs: 'Salon se zavře {date}. Odkaz na rezervace je už zavřený.', pl: 'Salon zostanie zamknięty {date}. Link do rezerwacji jest już zamknięty.', de: 'Der Salon wird am {date} geschlossen. Der Buchungslink ist bereits geschlossen.' },
  'salonExit.keep': { en: 'Keep the salon', ru: 'Оставить салон', cs: 'Ponechat salon', pl: 'Zachowaj salon', de: 'Salon behalten' },
  'salonExit.notRenewing': { en: 'The salon stays, but the plan will not renew after {date}: closing the salon stopped the renewal.', ru: 'Салон остаётся, но тариф не продлится после {date}: при закрытии салона продление было отключено.', cs: 'Salon zůstává, ale tarif se po {date} neprodlouží: zavřením salonu se prodlužování vypnulo.', pl: 'Salon zostaje, ale plan nie odnowi się po {date}: zamknięcie salonu wyłączyło odnawianie.', de: 'Der Salon bleibt, aber der Tarif verlängert sich nach dem {date} nicht: Mit dem Schließen des Salons wurde die Verlängerung beendet.' },
  'salonExit.keepRenewing': { en: 'Keep renewing', ru: 'Продлевать дальше', cs: 'Dál prodlužovat', pl: 'Odnawiaj dalej', de: 'Weiter verlängern' },
  'salonExit.renewing': { en: 'The plan renews again as before.', ru: 'Тариф снова продлевается, как раньше.', cs: 'Tarif se opět prodlužuje jako dřív.', pl: 'Plan znowu odnawia się jak wcześniej.', de: 'Der Tarif verlängert sich wieder wie zuvor.' },
  'digest.title': { en: 'Morning digest', ru: 'Утренняя сводка', cs: 'Ranní přehled', pl: 'Poranne podsumowanie', de: 'Morgenübersicht' },
  'digest.description': { en: 'One message a morning: today\'s visits and the unconfirmed ones, yesterday\'s no-shows and revenue, products below minimum and messages that did not go out.', ru: 'Одно сообщение утром: визиты на сегодня и неподтверждённые, неявки и выручка за вчера, товары ниже минимума и недоставленные сообщения.', cs: 'Jedna zpráva ráno: dnešní návštěvy a nepotvrzené, včerejší nedostavení a tržby, zboží pod minimem a nedoručené zprávy.', pl: 'Jedna wiadomość rano: dzisiejsze wizyty i niepotwierdzone, wczorajsze nieobecności i przychód, produkty poniżej minimum i niedostarczone wiadomości.', de: 'Eine Nachricht am Morgen: heutige Termine und unbestätigte, gestrige Nichterscheinen und Umsatz, Produkte unter Minimum und nicht zugestellte Nachrichten.' },
  'digest.enable': { en: 'Send me a morning digest', ru: 'Присылать утреннюю сводку', cs: 'Posílat ranní přehled', pl: 'Wysyłaj poranne podsumowanie', de: 'Morgenübersicht senden' },
  'digest.hour': { en: 'At', ru: 'Во сколько', cs: 'V kolik', pl: 'O której', de: 'Um' },
  'digest.channel': { en: 'Send by', ru: 'Куда', cs: 'Kam', pl: 'Gdzie', de: 'Senden per' },
  'digest.channel_email': { en: 'E-mail', ru: 'Почта', cs: 'E-mail', pl: 'E-mail', de: 'E-Mail' },
  'digest.channel_telegram': { en: 'Telegram', ru: 'Telegram', cs: 'Telegram', pl: 'Telegram', de: 'Telegram' },
  'digest.save': { en: 'Save digest', ru: 'Сохранить сводку', cs: 'Uložit přehled', pl: 'Zapisz podsumowanie', de: 'Übersicht speichern' },
  'digest.saved': { en: 'Saved', ru: 'Сохранено', cs: 'Uloženo', pl: 'Zapisano', de: 'Gespeichert' },
  'digest.saveFailed': { en: 'Could not save', ru: 'Не удалось сохранить', cs: 'Nepodařilo se uložit', pl: 'Nie udało się zapisać', de: 'Speichern fehlgeschlagen' },
  'digest.timezone': { en: 'Time of the salon: {zone}.', ru: 'Время салона: {zone}.', cs: 'Čas salonu: {zone}.', pl: 'Czas salonu: {zone}.', de: 'Zeit des Salons: {zone}.' },
  'autoExport.title': { en: 'Scheduled data export', ru: 'Автовыгрузка данных', cs: 'Pravidelný export dat', pl: 'Eksport danych według harmonogramu', de: 'Geplanter Datenexport' },
  'autoExport.description': { en: 'A copy of the salon data comes to the owners as a zip with CSV tables, so you always have it outside Xtrix.', ru: 'Копия данных салона приходит владельцам архивом zip с таблицами CSV — чтобы она всегда была у вас и вне Xtrix.', cs: 'Kopie dat salonu přichází majitelům jako zip s tabulkami CSV, abyste ji měli vždy i mimo Xtrix.', pl: 'Kopia danych salonu trafia do właścicieli jako zip z tabelami CSV, aby zawsze była dostępna także poza Xtrix.', de: 'Eine Kopie der Salondaten kommt als Zip mit CSV-Tabellen an die Inhaber, damit Sie sie immer auch außerhalb von Xtrix haben.' },
  'autoExport.enable': { en: 'Send me the salon data on a schedule', ru: 'Присылать мне данные салона по расписанию', cs: 'Posílat mi data salonu pravidelně', pl: 'Wysyłaj mi dane salonu według harmonogramu', de: 'Salondaten regelmäßig an mich senden' },
  'autoExport.interval': { en: 'Every', ru: 'Каждые', cs: 'Každých', pl: 'Co', de: 'Alle' },
  'autoExport.every24h': { en: '24 hours', ru: '24 часа', cs: '24 hodin', pl: '24 godziny', de: '24 Stunden' },
  'autoExport.every12h': { en: '12 hours', ru: '12 часов', cs: '12 hodin', pl: '12 godzin', de: '12 Stunden' },
  'autoExport.every6h': { en: '6 hours', ru: '6 часов', cs: '6 hodin', pl: '6 godzin', de: '6 Stunden' },
  'autoExport.every4h': { en: '4 hours', ru: '4 часа', cs: '4 hodiny', pl: '4 godziny', de: '4 Stunden' },
  'autoExport.every15m': { en: '15 minutes', ru: '15 минут', cs: '15 minut', pl: '15 minut', de: '15 Minuten' },
  'autoExport.paid': { en: 'paid', ru: 'платно', cs: 'placené', pl: 'płatne', de: 'kostenpflichtig' },
  'autoExport.paidRefused': { en: 'Attention, you have chosen a paid service. Sorry, this is not possible at the moment. Choose any other interval among the free ones.', ru: 'Внимание Вами была выбрана платная услуга. Извините, в актуальный момент это не возможно. Выберите любой другой интервал среди бесплатных.', cs: 'Pozor, zvolili jste placenou službu. Omlouváme se, v tuto chvíli to není možné. Vyberte jakýkoli jiný z bezplatných intervalů.', pl: 'Uwaga, wybrano płatną usługę. Przepraszamy, w tej chwili nie jest to możliwe. Wybierz dowolny inny z bezpłatnych interwałów.', de: 'Achtung, Sie haben einen kostenpflichtigen Dienst gewählt. Leider ist das derzeit nicht möglich. Wählen Sie ein anderes der kostenlosen Intervalle.' },
  'autoExport.channel': { en: 'Send export by', ru: 'Способ отправки', cs: 'Způsob odeslání', pl: 'Sposób wysyłki', de: 'Senden per' },
  'autoExport.save': { en: 'Save export schedule', ru: 'Сохранить расписание выгрузки', cs: 'Uložit plán exportu', pl: 'Zapisz harmonogram eksportu', de: 'Exportplan speichern' },
  'autoExport.saved': { en: 'Export schedule saved', ru: 'Расписание выгрузки сохранено', cs: 'Plán exportu uložen', pl: 'Harmonogram eksportu zapisany', de: 'Exportplan gespeichert' },
  'autoExport.saveFailed': { en: 'Could not save the export schedule', ru: 'Не удалось сохранить расписание выгрузки', cs: 'Plán exportu se nepodařilo uložit', pl: 'Nie udało się zapisać harmonogramu eksportu', de: 'Exportplan konnte nicht gespeichert werden' },
  'autoExport.contents': { en: 'Questionnaire answers, medical data and files are not included: download them with “Download all data”.', ru: 'Ответов анкет, медданных и файлов в выгрузке нет: их можно скачать кнопкой «Скачать все данные».', cs: 'Odpovědi z dotazníků, zdravotní údaje a soubory v exportu nejsou: stáhnete je tlačítkem „Stáhnout všechna data“.', pl: 'Odpowiedzi z ankiet, dane medyczne i pliki nie są zawarte: pobierzesz je przyciskiem „Pobierz wszystkie dane”.', de: 'Antworten aus Fragebögen, Gesundheitsdaten und Dateien sind nicht enthalten: Sie erhalten sie über „Alle Daten herunterladen“.' },
  'autoExport.telegramHint': { en: 'Without a linked Telegram chat the export comes by e-mail.', ru: 'Если Telegram не привязан, выгрузка придёт на почту.', cs: 'Bez propojeného Telegramu přijde export e-mailem.', pl: 'Bez połączonego Telegrama eksport przyjdzie e-mailem.', de: 'Ohne verknüpften Telegram-Chat kommt der Export per E-Mail.' },
  'autoExport.notYet': { en: 'Sending is not switched on in Xtrix yet: your choice is saved and exports start once it is.', ru: 'Отправка в Xtrix пока не включена: выбор сохранится, выгрузки начнут приходить, когда её включат.', cs: 'Odesílání v Xtrix zatím není zapnuté: volba se uloží a exporty začnou chodit, až se zapne.', pl: 'Wysyłka w Xtrix nie jest jeszcze włączona: wybór zostanie zapisany, a eksporty zaczną przychodzić po jej włączeniu.', de: 'Der Versand ist in Xtrix noch nicht eingeschaltet: Ihre Auswahl wird gespeichert, die Exporte kommen, sobald er aktiv ist.' },
  'autoExport.lastSent': { en: 'Last sent:', ru: 'Последняя отправка:', cs: 'Naposledy odesláno:', pl: 'Ostatnio wysłano:', de: 'Zuletzt gesendet:' },
  'features.auto_export': { en: 'Scheduled data export', ru: 'Автовыгрузка данных', cs: 'Pravidelný export dat', pl: 'Eksport danych według harmonogramu', de: 'Geplanter Datenexport' },
  'audit.action.autoExportSent': { en: 'Scheduled export sent', ru: 'Автовыгрузка отправлена', cs: 'Pravidelný export odeslán', pl: 'Wysłano eksport według harmonogramu', de: 'Geplanter Export gesendet' },
  'webAnalytics.title': { en: 'Google Analytics and Meta Pixel', ru: 'Google Analytics и Meta Pixel', cs: 'Google Analytics a Meta Pixel', pl: 'Google Analytics i Meta Pixel', de: 'Google Analytics und Meta Pixel' },
  'webAnalytics.description': { en: 'Your own GA4 and Meta Pixel on the online booking page: visits and finished bookings go to your accounts.', ru: 'Ваши GA4 и Meta Pixel на странице онлайн-записи: посещения и завершённые записи попадут в ваши аккаунты.', cs: 'Vaše GA4 a Meta Pixel na stránce online rezervace: návštěvy a dokončené rezervace se dostanou do vašich účtů.', pl: 'Twoje GA4 i Meta Pixel na stronie rezerwacji online: wizyty i ukończone rezerwacje trafią na Twoje konta.', de: 'Ihr eigenes GA4 und Meta Pixel auf der Online-Buchungsseite: Besuche und abgeschlossene Buchungen landen in Ihren Konten.' },
  'webAnalytics.enable': { en: 'Use Google Analytics and Meta Pixel on my booking page', ru: 'Подключить Google Analytics и Meta Pixel к странице записи', cs: 'Použít Google Analytics a Meta Pixel na stránce rezervace', pl: 'Używaj Google Analytics i Meta Pixel na stronie rezerwacji', de: 'Google Analytics und Meta Pixel auf meiner Buchungsseite verwenden' },
  'webAnalytics.ga4': { en: 'GA4 measurement ID', ru: 'Идентификатор GA4', cs: 'ID měření GA4', pl: 'Identyfikator GA4', de: 'GA4-Mess-ID' },
  'webAnalytics.pixel': { en: 'Meta Pixel ID', ru: 'Идентификатор Meta Pixel', cs: 'ID Meta Pixel', pl: 'Identyfikator Meta Pixel', de: 'Meta-Pixel-ID' },
  'webAnalytics.save': { en: 'Save analytics', ru: 'Сохранить аналитику', cs: 'Uložit analytiku', pl: 'Zapisz analitykę', de: 'Analyse speichern' },
  'webAnalytics.saved': { en: 'Analytics saved', ru: 'Аналитика сохранена', cs: 'Analytika uložena', pl: 'Analityka zapisana', de: 'Analyse gespeichert' },
  'webAnalytics.saveFailed': { en: 'Could not save analytics', ru: 'Не удалось сохранить аналитику', cs: 'Analytiku se nepodařilo uložit', pl: 'Nie udało się zapisać analityki', de: 'Analyse konnte nicht gespeichert werden' },
  'webAnalytics.consentNote': { en: 'Visitors are asked first: the trackers load only after they agree. You are responsible for these accounts and their data.', ru: 'Посетителя сначала спросят: счётчики загрузятся только после его согласия. За эти аккаунты и их данные отвечает салон.', cs: 'Návštěvníka se nejdřív zeptáme: měřicí kódy se načtou až po jeho souhlasu. Za tyto účty a jejich data odpovídá salon.', pl: 'Odwiedzający zostanie najpierw zapytany: liczniki załadują się dopiero po jego zgodzie. Za te konta i ich dane odpowiada salon.', de: 'Besucher werden zuerst gefragt: Die Tracker laden erst nach ihrer Zustimmung. Für diese Konten und ihre Daten ist der Salon verantwortlich.' },
  'tracking.title': { en: 'Cookies', ru: 'Cookies', cs: 'Cookies', pl: 'Pliki cookie', de: 'Cookies' },
  'tracking.text': { en: 'The salon would like to measure visits to this page with Google Analytics and Meta Pixel. They store cookies and send data about your visit to Google and Meta.', ru: 'Салон хотел бы измерять посещения этой страницы с помощью Google Analytics и Meta Pixel. Они сохраняют cookies и передают данные о посещении в Google и Meta.', cs: 'Salon by rád měřil návštěvy této stránky pomocí Google Analytics a Meta Pixel. Ukládají cookies a posílají údaje o vaší návštěvě společnostem Google a Meta.', pl: 'Salon chciałby mierzyć wizyty na tej stronie za pomocą Google Analytics i Meta Pixel. Zapisują one pliki cookie i przesyłają dane o wizycie do Google i Meta.', de: 'Der Salon möchte Besuche dieser Seite mit Google Analytics und Meta Pixel messen. Sie speichern Cookies und senden Daten über Ihren Besuch an Google und Meta.' },
  'tracking.allow': { en: 'Allow', ru: 'Разрешить', cs: 'Povolit', pl: 'Zezwól', de: 'Erlauben' },
  'tracking.decline': { en: 'Decline', ru: 'Отказаться', cs: 'Odmítnout', pl: 'Odrzuć', de: 'Ablehnen' },
  'features.web_analytics': { en: 'Google Analytics and Meta Pixel', ru: 'Google Analytics и Meta Pixel', cs: 'Google Analytics a Meta Pixel', pl: 'Google Analytics i Meta Pixel', de: 'Google Analytics und Meta Pixel' },
  'digest.telegram_hint': { en: 'Without a linked Telegram chat the digest comes by e-mail.', ru: 'Если Telegram не привязан, сводка придёт на почту.', cs: 'Bez propojeného Telegramu přijde přehled e-mailem.', pl: 'Bez połączonego Telegrama podsumowanie przyjdzie e-mailem.', de: 'Ohne verknüpften Telegram-Chat kommt die Übersicht per E-Mail.' },
  'visitWork.title': { en: 'Formula and photos', ru: 'Формула и фото', cs: 'Receptura a fotky', pl: 'Receptura i zdjęcia', de: 'Rezeptur und Fotos' },
  'visitWork.formula': { en: 'Formula / mix', ru: 'Формула / состав', cs: 'Receptura / směs', pl: 'Receptura / mieszanka', de: 'Rezeptur / Mischung' },
  'visitWork.saveFormula': { en: 'Save formula', ru: 'Сохранить формулу', cs: 'Uložit recepturu', pl: 'Zapisz recepturę', de: 'Rezeptur speichern' },
  'visitWork.saved': { en: 'Saved', ru: 'Сохранено', cs: 'Uloženo', pl: 'Zapisano', de: 'Gespeichert' },
  'visitWork.before': { en: 'Before', ru: 'До', cs: 'Před', pl: 'Przed', de: 'Vorher' },
  'visitWork.after': { en: 'After', ru: 'После', cs: 'Po', pl: 'Po', de: 'Nachher' },
  'visitWork.addBefore': { en: 'Add a before photo', ru: 'Добавить фото «до»', cs: 'Přidat fotku „před“', pl: 'Dodaj zdjęcie „przed”', de: 'Vorher-Foto hinzufügen' },
  'visitWork.addAfter': { en: 'Add an after photo', ru: 'Добавить фото «после»', cs: 'Přidat fotku „po“', pl: 'Dodaj zdjęcie „po”', de: 'Nachher-Foto hinzufügen' },
  'visitWork.deletePhoto': { en: 'Delete photo', ru: 'Удалить фото', cs: 'Smazat fotku', pl: 'Usuń zdjęcie', de: 'Foto löschen' },
  'visitWork.failed': { en: 'Could not save', ru: 'Не удалось сохранить', cs: 'Nepodařilo se uložit', pl: 'Nie udało się zapisać', de: 'Speichern fehlgeschlagen' },
  'visitWork.none': { en: 'No formulas or photos yet', ru: 'Формул и фото пока нет', cs: 'Zatím žádné receptury ani fotky', pl: 'Brak receptur i zdjęć', de: 'Noch keine Rezepturen oder Fotos' },
  'nav.tasks': { en: 'Tasks', ru: 'Задачи', cs: 'Úkoly', pl: 'Zadania', de: 'Aufgaben' },
  'tasks.title': { en: 'Tasks', ru: 'Задачи', cs: 'Úkoly', pl: 'Zadania', de: 'Aufgaben' },
  'tasks.subtitle': { en: 'Calls, orders and chores for the salon\'s people', ru: 'Звонки, заказы и поручения сотрудникам салона', cs: 'Hovory, objednávky a úkoly pro lidi salonu', pl: 'Telefony, zamówienia i sprawy dla zespołu salonu', de: 'Anrufe, Bestellungen und Aufgaben für das Salonteam' },
  'tasks.task': { en: 'Task', ru: 'Задача', cs: 'Úkol', pl: 'Zadanie', de: 'Aufgabe' },
  'tasks.assignee': { en: 'Assignee', ru: 'Исполнитель', cs: 'Řešitel', pl: 'Wykonawca', de: 'Zuständig' },
  'tasks.chooseAssignee': { en: 'Choose who', ru: 'Выберите, кому', cs: 'Vyberte komu', pl: 'Wybierz osobę', de: 'Person wählen' },
  'tasks.due': { en: 'Due', ru: 'Срок', cs: 'Termín', pl: 'Termin', de: 'Fällig' },
  'tasks.dueShort': { en: 'due', ru: 'до', cs: 'do', pl: 'do', de: 'bis' },
  'tasks.overdue': { en: 'overdue since', ru: 'просрочено с', cs: 'po termínu od', pl: 'po terminie od', de: 'überfällig seit' },
  'tasks.add': { en: 'Add task', ru: 'Добавить задачу', cs: 'Přidat úkol', pl: 'Dodaj zadanie', de: 'Aufgabe hinzufügen' },
  'tasks.mine': { en: 'My tasks', ru: 'Мои задачи', cs: 'Moje úkoly', pl: 'Moje zadania', de: 'Meine Aufgaben' },
  'tasks.all': { en: 'All tasks', ru: 'Все задачи', cs: 'Všechny úkoly', pl: 'Wszystkie zadania', de: 'Alle Aufgaben' },
  'tasks.showDone': { en: 'Show done', ru: 'Показать выполненные', cs: 'Zobrazit hotové', pl: 'Pokaż wykonane', de: 'Erledigte zeigen' },
  'tasks.empty': { en: 'No tasks', ru: 'Задач нет', cs: 'Žádné úkoly', pl: 'Brak zadań', de: 'Keine Aufgaben' },
  'tasks.done': { en: 'Done', ru: 'Выполнено', cs: 'Hotovo', pl: 'Wykonane', de: 'Erledigt' },
  'tasks.unassigned': { en: 'Nobody', ru: 'Никто', cs: 'Nikdo', pl: 'Nikt', de: 'Niemand' },
  'tasks.delete': { en: 'Delete task', ru: 'Удалить задачу', cs: 'Smazat úkol', pl: 'Usuń zadanie', de: 'Aufgabe löschen' },
  'tasks.deleteConfirm': { en: 'Delete this task?', ru: 'Удалить задачу?', cs: 'Smazat tento úkol?', pl: 'Usunąć to zadanie?', de: 'Diese Aufgabe löschen?' },
  'tasks.saveFailed': { en: 'Could not save the task', ru: 'Не удалось сохранить задачу', cs: 'Úkol se nepodařilo uložit', pl: 'Nie udało się zapisać zadania', de: 'Aufgabe konnte nicht gespeichert werden' },
  'tasks.bulkTitle': { en: 'Task for these clients', ru: 'Задача по этим клиентам', cs: 'Úkol k těmto klientům', pl: 'Zadanie dla tych klientów', de: 'Aufgabe zu diesen Kunden' },
  'tasks.bulkCreate': { en: 'Create tasks', ru: 'Создать задачи', cs: 'Vytvořit úkoly', pl: 'Utwórz zadania', de: 'Aufgaben erstellen' },
  'tasks.bulkDone': { en: 'Tasks created: {count}', ru: 'Создано задач: {count}', cs: 'Vytvořeno úkolů: {count}', pl: 'Utworzono zadań: {count}', de: 'Erstellte Aufgaben: {count}' },
  'serviceMaterials.title': { en: 'Materials per service', ru: 'Расход материалов на услугу', cs: 'Spotřeba materiálu na službu', pl: 'Zużycie materiałów na usługę', de: 'Materialverbrauch pro Leistung' },
  'serviceMaterials.hint': { en: 'Completing a visit writes these off the stock once; taking the completion back returns them.', ru: 'При завершении визита это спишется со склада один раз; если снять завершение — вернётся.', cs: 'Dokončení návštěvy to jednou odepíše ze skladu; zrušení dokončení to vrátí.', pl: 'Zakończenie wizyty raz zdejmie to ze stanu; cofnięcie zakończenia zwróci.', de: 'Beim Abschluss eines Termins wird das einmal vom Lager abgebucht; wird der Abschluss zurückgenommen, kommt es zurück.' },
  'serviceMaterials.none': { en: 'No materials yet.', ru: 'Материалы не указаны.', cs: 'Zatím žádný materiál.', pl: 'Brak materiałów.', de: 'Noch keine Materialien.' },
  'serviceMaterials.material': { en: 'Material', ru: 'Материал', cs: 'Materiál', pl: 'Materiał', de: 'Material' },
  'serviceMaterials.choose': { en: 'Choose a product', ru: 'Выберите товар', cs: 'Vyberte zboží', pl: 'Wybierz produkt', de: 'Produkt wählen' },
  'serviceMaterials.quantity': { en: 'Quantity per service', ru: 'Количество на услугу', cs: 'Množství na službu', pl: 'Ilość na usługę', de: 'Menge pro Leistung' },
  'serviceMaterials.add': { en: 'Add material', ru: 'Добавить материал', cs: 'Přidat materiál', pl: 'Dodaj materiał', de: 'Material hinzufügen' },
  'serviceMaterials.remove': { en: 'Remove material', ru: 'Убрать материал', cs: 'Odebrat materiál', pl: 'Usuń materiał', de: 'Material entfernen' },
  'serviceMaterials.save': { en: 'Save materials', ru: 'Сохранить материалы', cs: 'Uložit materiál', pl: 'Zapisz materiały', de: 'Materialien speichern' },
  'serviceMaterials.saved': { en: 'Materials saved', ru: 'Материалы сохранены', cs: 'Materiál uložen', pl: 'Materiały zapisane', de: 'Materialien gespeichert' },
  'serviceMaterials.saveFailed': { en: 'Could not save the materials', ru: 'Не удалось сохранить материалы', cs: 'Materiál se nepodařilo uložit', pl: 'Nie udało się zapisać materiałów', de: 'Materialien konnten nicht gespeichert werden' },
  'finance.materials_cost': { en: 'Materials used', ru: 'Израсходовано материалов', cs: 'Spotřebovaný materiál', pl: 'Zużyte materiały', de: 'Verbrauchtes Material' },
  'catalogImport.title': { en: 'Catalogues', ru: 'Каталоги', cs: 'Katalogy', pl: 'Katalogi', de: 'Kataloge' },
  'catalogImport.description': { en: 'Services, products, staff and loyalty balances from a CSV or Excel file. Check the file first: nothing is written until you import. The same file again changes nothing.', ru: 'Услуги, товары, сотрудники и остатки бонусов из файла CSV или Excel. Сначала проверьте файл: до импорта ничего не записывается. Повторная загрузка того же файла ничего не меняет.', cs: 'Služby, zboží, zaměstnanci a věrnostní zůstatky ze souboru CSV nebo Excel. Nejdřív soubor zkontrolujte: nic se nezapíše, dokud neimportujete. Stejný soubor znovu nic nezmění.', pl: 'Usługi, produkty, pracownicy i salda lojalnościowe z pliku CSV lub Excel. Najpierw sprawdź plik: nic nie zostanie zapisane przed importem. Ten sam plik ponownie niczego nie zmieni.', de: 'Leistungen, Produkte, Mitarbeitende und Treueguthaben aus einer CSV- oder Excel-Datei. Prüfen Sie die Datei zuerst: Vor dem Import wird nichts gespeichert. Dieselbe Datei erneut ändert nichts.' },
  'catalogImport.kind': { en: 'What to import', ru: 'Что загружаем', cs: 'Co importovat', pl: 'Co importować', de: 'Was importieren' },
  'catalogImport.kind.services': { en: 'Services', ru: 'Услуги', cs: 'Služby', pl: 'Usługi', de: 'Leistungen' },
  'catalogImport.kind.products': { en: 'Products', ru: 'Товары', cs: 'Zboží', pl: 'Produkty', de: 'Produkte' },
  'catalogImport.kind.employees': { en: 'Staff', ru: 'Сотрудники', cs: 'Zaměstnanci', pl: 'Pracownicy', de: 'Mitarbeitende' },
  'catalogImport.kind.balances': { en: 'Loyalty balances', ru: 'Остатки бонусов', cs: 'Věrnostní zůstatky', pl: 'Salda lojalnościowe', de: 'Treueguthaben' },
  'catalogImport.hint.services': { en: 'Columns: name, price, duration (minutes), category, description. A service with the same name is updated.', ru: 'Столбцы: название, цена, длительность (минуты), категория, описание. Услуга с тем же названием обновляется.', cs: 'Sloupce: název, cena, délka (minuty), kategorie, popis. Služba se stejným názvem se aktualizuje.', pl: 'Kolumny: nazwa, cena, czas (minuty), kategoria, opis. Usługa o tej samej nazwie zostanie zaktualizowana.', de: 'Spalten: Name, Preis, Dauer (Minuten), Kategorie, Beschreibung. Eine Leistung mit gleichem Namen wird aktualisiert.' },
  'catalogImport.hint.products': { en: 'Columns: name, unit, price, quantity, minimum, barcode, supplier, category. The quantity is only taken for new products; stock then moves by receipts and sales.', ru: 'Столбцы: название, единица, цена, количество, минимум, штрихкод, поставщик, категория. Количество берётся только для новых товаров, дальше остаток меняют приходы и продажи.', cs: 'Sloupce: název, jednotka, cena, množství, minimum, čárový kód, dodavatel, kategorie. Množství se bere jen u nového zboží, dál zásobu mění příjmy a prodeje.', pl: 'Kolumny: nazwa, jednostka, cena, ilość, minimum, kod kreskowy, dostawca, kategoria. Ilość jest brana tylko dla nowych produktów; potem stan zmieniają przyjęcia i sprzedaż.', de: 'Spalten: Name, Einheit, Preis, Menge, Minimum, Strichcode, Lieferant, Kategorie. Die Menge gilt nur für neue Produkte; danach ändern Eingänge und Verkäufe den Bestand.' },
  'catalogImport.hint.employees': { en: 'Columns: name, e-mail, phone, position, commission %. New people get an account; they set their password with "Forgot password". People already in the salon are left as they are.', ru: 'Столбцы: имя, почта, телефон, должность, процент. Новым сотрудникам создаётся вход; пароль они задают через «Забыли пароль». Те, кто уже в салоне, не меняются.', cs: 'Sloupce: jméno, e-mail, telefon, pozice, provize %. Noví lidé dostanou účet; heslo si nastaví přes „Zapomenuté heslo“. Lidé, kteří už v salonu jsou, se nemění.', pl: 'Kolumny: imię, e-mail, telefon, stanowisko, prowizja %. Nowe osoby dostają konto; hasło ustawiają przez „Nie pamiętam hasła”. Osoby już w salonie pozostają bez zmian.', de: 'Spalten: Name, E-Mail, Telefon, Funktion, Provision %. Neue Personen erhalten ein Konto und setzen ihr Passwort über „Passwort vergessen“. Personen, die schon im Salon sind, bleiben unverändert.' },
  'catalogImport.hint.balances': { en: 'Columns: client, phone or e-mail, points, cashback, currency. The client is found by phone or e-mail; the balance is set to the file\'s value.', ru: 'Столбцы: клиент, телефон или почта, баллы, кешбэк, валюта. Клиент ищется по телефону или почте; остаток ставится равным значению из файла.', cs: 'Sloupce: klient, telefon nebo e-mail, body, cashback, měna. Klient se hledá podle telefonu nebo e-mailu; zůstatek se nastaví na hodnotu ze souboru.', pl: 'Kolumny: klient, telefon lub e-mail, punkty, cashback, waluta. Klient jest wyszukiwany po telefonie lub e-mailu; saldo zostaje ustawione na wartość z pliku.', de: 'Spalten: Kunde, Telefon oder E-Mail, Punkte, Cashback, Währung. Der Kunde wird über Telefon oder E-Mail gefunden; das Guthaben wird auf den Wert aus der Datei gesetzt.' },
  'catalogImport.file': { en: 'Catalogue file', ru: 'Файл каталога', cs: 'Soubor katalogu', pl: 'Plik katalogu', de: 'Katalogdatei' },
  'catalogImport.check': { en: 'Check file', ru: 'Проверить файл', cs: 'Zkontrolovat soubor', pl: 'Sprawdź plik', de: 'Datei prüfen' },
  'catalogImport.failed': { en: 'Could not read the file', ru: 'Не удалось прочитать файл', cs: 'Soubor se nepodařilo přečíst', pl: 'Nie udało się odczytać pliku', de: 'Datei konnte nicht gelesen werden' },
  'catalogImport.summary': { en: 'New: {create}, changes: {update}, unchanged: {unchanged}, with errors: {error}', ru: 'Новых: {create}, изменений: {update}, без изменений: {unchanged}, с ошибками: {error}', cs: 'Nové: {create}, změny: {update}, beze změny: {unchanged}, s chybou: {error}', pl: 'Nowe: {create}, zmiany: {update}, bez zmian: {unchanged}, z błędami: {error}', de: 'Neu: {create}, Änderungen: {update}, unverändert: {unchanged}, mit Fehlern: {error}' },
  'catalogImport.done': { en: 'Imported: {create} added, {update} updated, {unchanged} unchanged, {error} not taken', ru: 'Загружено: добавлено {create}, обновлено {update}, без изменений {unchanged}, не взято {error}', cs: 'Importováno: přidáno {create}, upraveno {update}, beze změny {unchanged}, nepřevzato {error}', pl: 'Zaimportowano: dodano {create}, zaktualizowano {update}, bez zmian {unchanged}, pominięto {error}', de: 'Importiert: {create} hinzugefügt, {update} aktualisiert, {unchanged} unverändert, {error} nicht übernommen' },
  'catalogImport.rows': { en: 'Catalogue rows', ru: 'Строки каталога', cs: 'Řádky katalogu', pl: 'Wiersze katalogu', de: 'Katalogzeilen' },
  'catalogImport.row': { en: 'Row', ru: 'Строка', cs: 'Řádek', pl: 'Wiersz', de: 'Zeile' },
  'catalogImport.name': { en: 'Name', ru: 'Название', cs: 'Název', pl: 'Nazwa', de: 'Name' },
  'catalogImport.result': { en: 'Result', ru: 'Результат', cs: 'Výsledek', pl: 'Wynik', de: 'Ergebnis' },
  'catalogImport.problem': { en: 'Problem', ru: 'Проблема', cs: 'Problém', pl: 'Problem', de: 'Problem' },
  'catalogImport.apply': { en: 'Import {n} rows', ru: 'Загрузить строк: {n}', cs: 'Importovat řádky: {n}', pl: 'Importuj wiersze: {n}', de: '{n} Zeilen importieren' },
  'catalogImport.downloadErrors': { en: 'Download errors', ru: 'Скачать ошибки', cs: 'Stáhnout chyby', pl: 'Pobierz błędy', de: 'Fehler herunterladen' },
  'catalogImport.action.create': { en: 'Will be added', ru: 'Будет добавлено', cs: 'Bude přidáno', pl: 'Zostanie dodane', de: 'Wird hinzugefügt' },
  'catalogImport.action.update': { en: 'Will be updated', ru: 'Будет обновлено', cs: 'Bude upraveno', pl: 'Zostanie zaktualizowane', de: 'Wird aktualisiert' },
  'catalogImport.action.unchanged': { en: 'Already as in the file', ru: 'Уже как в файле', cs: 'Už odpovídá souboru', pl: 'Już jak w pliku', de: 'Bereits wie in der Datei' },
  'catalogImport.action.error': { en: 'Not taken', ru: 'Не взято', cs: 'Nepřevzato', pl: 'Pominięte', de: 'Nicht übernommen' },
  'catalogImport.error.name_required': { en: 'No name', ru: 'Нет названия', cs: 'Chybí název', pl: 'Brak nazwy', de: 'Kein Name' },
  'catalogImport.error.price_invalid': { en: 'The price is not a number', ru: 'Цена — не число', cs: 'Cena není číslo', pl: 'Cena nie jest liczbą', de: 'Der Preis ist keine Zahl' },
  'catalogImport.error.duration_invalid': { en: 'The duration is not a whole number of minutes', ru: 'Длительность — не целое число минут', cs: 'Délka není celý počet minut', pl: 'Czas nie jest całkowitą liczbą minut', de: 'Die Dauer ist keine ganze Minutenzahl' },
  'catalogImport.error.quantity_invalid': { en: 'The quantity is not a number', ru: 'Количество — не число', cs: 'Množství není číslo', pl: 'Ilość nie jest liczbą', de: 'Die Menge ist keine Zahl' },
  'catalogImport.error.duplicate_in_file': { en: 'Repeats an earlier row', ru: 'Повторяет строку выше', cs: 'Opakuje předchozí řádek', pl: 'Powtarza wcześniejszy wiersz', de: 'Wiederholt eine frühere Zeile' },
  'catalogImport.error.text_too_long': { en: 'Text too long', ru: 'Слишком длинный текст', cs: 'Příliš dlouhý text', pl: 'Za długi tekst', de: 'Text zu lang' },
  'catalogImport.error.email_invalid': { en: 'Not an e-mail address', ru: 'Не адрес почты', cs: 'Není e-mailová adresa', pl: 'To nie jest adres e-mail', de: 'Keine E-Mail-Adresse' },
  'catalogImport.error.phone_invalid': { en: 'Not a phone number', ru: 'Не номер телефона', cs: 'Není telefonní číslo', pl: 'To nie jest numer telefonu', de: 'Keine Telefonnummer' },
  'catalogImport.error.commission_invalid': { en: 'Commission must be 0–100', ru: 'Процент должен быть от 0 до 100', cs: 'Provize musí být 0–100', pl: 'Prowizja musi wynosić 0–100', de: 'Provision muss 0–100 sein' },
  'catalogImport.error.currency_invalid': { en: 'Unknown currency code', ru: 'Неизвестный код валюты', cs: 'Neznámý kód měny', pl: 'Nieznany kod waluty', de: 'Unbekannter Währungscode' },
  'catalogImport.error.email_or_phone_required': { en: 'Needs an e-mail or phone', ru: 'Нужна почта или телефон', cs: 'Chybí e-mail nebo telefon', pl: 'Potrzebny e-mail lub telefon', de: 'E-Mail oder Telefon fehlt' },
  'catalogImport.error.user_exists': { en: 'This person has an account elsewhere', ru: 'У этого человека есть вход в другом месте', cs: 'Tento člověk má účet jinde', pl: 'Ta osoba ma konto gdzie indziej', de: 'Diese Person hat anderswo ein Konto' },
  'catalogImport.error.points_invalid': { en: 'Points are not a number', ru: 'Баллы — не число', cs: 'Body nejsou číslo', pl: 'Punkty nie są liczbą', de: 'Punkte sind keine Zahl' },
  'catalogImport.error.cashback_invalid': { en: 'Cashback is not a number', ru: 'Кешбэк — не число', cs: 'Cashback není číslo', pl: 'Cashback nie jest liczbą', de: 'Cashback ist keine Zahl' },
  'catalogImport.error.balance_required': { en: 'No points or cashback', ru: 'Нет баллов и кешбэка', cs: 'Chybí body i cashback', pl: 'Brak punktów i cashbacku', de: 'Weder Punkte noch Cashback' },
  'catalogImport.error.client_not_found': { en: 'No such client in the salon', ru: 'Такого клиента в салоне нет', cs: 'Takový klient v salonu není', pl: 'Brak takiego klienta w salonie', de: 'Kein solcher Kunde im Salon' },
  'catalogImport.error.client_ambiguous': { en: 'Several clients match', ru: 'Подходит несколько клиентов', cs: 'Odpovídá více klientů', pl: 'Pasuje kilku klientów', de: 'Mehrere Kunden passen' },
  'catalogImport.error.create_failed': { en: 'Could not add', ru: 'Не удалось добавить', cs: 'Nepodařilo se přidat', pl: 'Nie udało się dodać', de: 'Konnte nicht hinzugefügt werden' },
  'catalogImport.error.balance_failed': { en: 'Could not set the balance', ru: 'Не удалось записать остаток', cs: 'Zůstatek se nepodařilo nastavit', pl: 'Nie udało się ustawić salda', de: 'Guthaben konnte nicht gesetzt werden' },
  'catalogImport.error.extra_columns': { en: 'More cells than columns', ru: 'Ячеек больше, чем столбцов', cs: 'Více buněk než sloupců', pl: 'Więcej komórek niż kolumn', de: 'Mehr Zellen als Spalten' },
  'catalogImport.error.cell_too_long': { en: 'A cell is too long', ru: 'Слишком длинная ячейка', cs: 'Příliš dlouhá buňka', pl: 'Za długa komórka', de: 'Eine Zelle ist zu lang' },
  'salonsSummary.tab': { en: 'All salons', ru: 'Все салоны', cs: 'Všechny salony', pl: 'Wszystkie salony', de: 'Alle Salons' },
  'salonsSummary.hint': { en: 'Each salon for the same days, counted in its own time zone. Revenue = completed visits, per currency.', ru: 'Каждый салон за одни и те же дни, в своём часовом поясе. Выручка — завершённые визиты, по валютам.', cs: 'Každý salon za stejné dny, v jeho časovém pásmu. Tržby = dokončené návštěvy, podle měn.', pl: 'Każdy salon za te same dni, w swojej strefie czasowej. Przychód = zakończone wizyty, według walut.', de: 'Jeder Salon für dieselben Tage, in seiner Zeitzone. Umsatz = abgeschlossene Termine, je Währung.' },
  'salonsSummary.cut': { en: 'Shown for the last 366 days of the period.', ru: 'Показаны последние 366 дней периода.', cs: 'Zobrazeno za posledních 366 dní období.', pl: 'Pokazano ostatnie 366 dni okresu.', de: 'Gezeigt für die letzten 366 Tage des Zeitraums.' },
  'salonsSummary.salon': { en: 'Salon', ru: 'Салон', cs: 'Salon', pl: 'Salon', de: 'Salon' },
  'salonsSummary.visits': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy', pl: 'Wizyty', de: 'Termine' },
  'salonsSummary.completed': { en: 'Completed', ru: 'Завершены', cs: 'Dokončené', pl: 'Zakończone', de: 'Abgeschlossen' },
  'salonsSummary.noShows': { en: 'No-shows', ru: 'Неявки', cs: 'Nedostavení', pl: 'Nieobecności', de: 'Nichterscheinen' },
  'salonsSummary.cancelled': { en: 'Cancelled', ru: 'Отменены', cs: 'Zrušené', pl: 'Anulowane', de: 'Storniert' },
  'salonsSummary.revenue': { en: 'Revenue', ru: 'Выручка', cs: 'Tržby', pl: 'Przychód', de: 'Umsatz' },
  'salonsSummary.newClients': { en: 'New clients', ru: 'Новые клиенты', cs: 'Noví klienti', pl: 'Nowi klienci', de: 'Neue Kunden' },
  'salonsSummary.total': { en: 'Total', ru: 'Итого', cs: 'Celkem', pl: 'Razem', de: 'Gesamt' },
  'staffLoad.tab': { en: 'Staff load', ru: 'Загрузка мастеров', cs: 'Vytížení', pl: 'Obłożenie', de: 'Auslastung' },
  'staffLoad.title': { en: 'Staff load', ru: 'Загрузка мастеров', cs: 'Vytížení pracovníků', pl: 'Obłożenie pracowników', de: 'Auslastung der Mitarbeitenden' },
  'staffLoad.hint': { en: 'Booked time out of working time: the schedule minus breaks, visits and chain parts with their buffers.', ru: 'Занятое время из рабочего: график минус перерывы, визиты и части цепочек с буферами.', cs: 'Obsazený čas z pracovní doby: rozvrh bez přestávek, návštěvy a části řetězců s rezervami.', pl: 'Zajęty czas z czasu pracy: grafik bez przerw, wizyty i części łańcuchów z buforami.', de: 'Gebuchte Zeit von der Arbeitszeit: Dienstplan ohne Pausen, Termine und Kettenteile mit Puffern.' },
  'staffLoad.cut': { en: 'Shown for the last 92 days of the period.', ru: 'Показаны последние 92 дня периода.', cs: 'Zobrazeno za posledních 92 dní období.', pl: 'Pokazano ostatnie 92 dni okresu.', de: 'Gezeigt für die letzten 92 Tage des Zeitraums.' },
  'staffLoad.master': { en: 'Master', ru: 'Мастер', cs: 'Pracovník', pl: 'Pracownik', de: 'Mitarbeiter' },
  'staffLoad.working': { en: 'Working time', ru: 'Рабочее время', cs: 'Pracovní doba', pl: 'Czas pracy', de: 'Arbeitszeit' },
  'staffLoad.booked': { en: 'Booked', ru: 'Занято', cs: 'Obsazeno', pl: 'Zajęte', de: 'Gebucht' },
  'staffLoad.load': { en: 'Load', ru: 'Загрузка', cs: 'Vytížení', pl: 'Obłożenie', de: 'Auslastung' },
  'staffLoad.outside': { en: 'Outside the schedule', ru: 'Вне графика', cs: 'Mimo rozvrh', pl: 'Poza grafikiem', de: 'Außerhalb des Plans' },
  'staffLoad.byWeekday': { en: 'Load by weekday', ru: 'Загрузка по дням недели', cs: 'Vytížení podle dnů', pl: 'Obłożenie wg dni tygodnia', de: 'Auslastung nach Wochentag' },
  'staffLoad.byHour': { en: 'Load by hour', ru: 'Загрузка по часам', cs: 'Vytížení podle hodin', pl: 'Obłożenie wg godzin', de: 'Auslastung nach Stunde' },
  'finance.expenses': { en: 'Expenses', ru: 'Расходы', cs: 'Výdaje', pl: 'Wydatki', de: 'Ausgaben' },
  'finance.profit': { en: 'Profit', ru: 'Прибыль', cs: 'Zisk', pl: 'Zysk', de: 'Gewinn' },
  'finance.profit_margin': { en: 'Profit Margin', ru: 'Рентабельность', cs: 'Zisková marže', pl: 'Marża zysku', de: 'Gewinnmarge' },
  'finance.date_from': { en: 'Date From', ru: 'Дата от', cs: 'Datum od', pl: 'Data od', de: 'Datum von' },
  'finance.date_to': { en: 'Date To', ru: 'Дата до', cs: 'Datum do', pl: 'Data do', de: 'Datum bis' },
  'finance.category': { en: 'Category', ru: 'Категория', cs: 'Kategorie', pl: 'Kategoria', de: 'Kategorie' },
  'finance.all_categories': { en: 'All Categories', ru: 'Все категории', cs: 'Všechny kategorie', pl: 'Wszystkie kategorie', de: 'Alle Kategorien' },
  'finance.add_expense': { en: 'Add Expense', ru: 'Добавить расход', cs: 'Přidat výdaj', pl: 'Dodaj wydatek', de: 'Ausgabe hinzufügen' },
  'finance.expenses_by_category': { en: 'Expenses by Category', ru: 'Расходы по категориям', cs: 'Výdaje podle kategorií', pl: 'Wydatki według kategorii', de: 'Ausgaben nach Kategorie' },
  'finance.expenses_list': { en: 'Expenses List', ru: 'Список расходов', cs: 'Seznam výdajů', pl: 'Lista wydatków', de: 'Ausgabenliste' },
  'finance.no_expenses': { en: 'No expenses found', ru: 'Расходы не найдены', cs: 'Výdaje nenalezeny', pl: 'Nie znaleziono wydatków', de: 'Keine Ausgaben gefunden' },
  'finance.date': { en: 'Date', ru: 'Дата', cs: 'Datum', pl: 'Data', de: 'Datum' },
  'finance.description': { en: 'Description', ru: 'Описание', cs: 'Popis', pl: 'Opis', de: 'Beschreibung' },
  'finance.amount': { en: 'Amount', ru: 'Сумма', cs: 'Částka', pl: 'Kwota', de: 'Betrag' },
  'finance.payment_method': { en: 'Payment Method', ru: 'Способ оплаты', cs: 'Způsob platby', pl: 'Metoda płatności', de: 'Zahlungsart' },
  'finance.actions': { en: 'Actions', ru: 'Действия', cs: 'Akce', pl: 'Akcje', de: 'Aktionen' },
  'finance.confirm_delete': { en: 'Are you sure you want to delete this expense?', ru: 'Вы уверены, что хотите удалить этот расход?', cs: 'Opravdu chcete smazat tento výdaj?', pl: 'Na pewno chcesz usunąć ten wydatek?', de: 'Möchten Sie diese Ausgabe wirklich löschen?' },
  'finance.form_coming_soon': { en: 'Expense form is coming soon', ru: 'Форма добавления расхода скоро появится', cs: 'Formulář pro přidání výdaje brzy přijde', pl: 'Formularz dodawania wydatku będzie wkrótce dostępny', de: 'Das Formular zum Hinzufügen von Ausgaben folgt in Kürze' },
  'finance.currency': { en: 'Currency', ru: 'Валюта', cs: 'Měna', pl: 'Waluta', de: 'Währung' },
  'finance.no_category': { en: 'No Category', ru: 'Без категории', cs: 'Bez kategorie', pl: 'Bez kategorii', de: 'Ohne Kategorie' },
  'finance.amount_required': { en: 'Amount is required and must be greater than 0', ru: 'Сумма обязательна и должна быть больше 0', cs: 'Částka je povinná a musí být větší než 0', pl: 'Kwota jest wymagana i musi być większa niż 0', de: 'Der Betrag ist erforderlich und muss größer als 0 sein' },
  'finance.date_required': { en: 'Date is required', ru: 'Дата обязательна', cs: 'Datum je povinné', pl: 'Data jest wymagana', de: 'Das Datum ist erforderlich' },
  'finance.description_placeholder': { en: 'Enter expense description (optional)', ru: 'Введите описание расхода (необязательно)', cs: 'Zadejte popis výdaje (volitelné)', pl: 'Wpisz opis wydatku (opcjonalnie)', de: 'Beschreibung der Ausgabe eingeben (optional)' },
  'finance.payment_cash': { en: 'Cash', ru: 'Наличные', cs: 'Hotovost', pl: 'Gotówka', de: 'Bargeld' },
  'finance.payment_card': { en: 'Card', ru: 'Карта', cs: 'Karta', pl: 'Karta', de: 'Karte' },
  'finance.payment_transfer': { en: 'Bank Transfer', ru: 'Банковский перевод', cs: 'Bankovní převod', pl: 'Przelew bankowy', de: 'Banküberweisung' },
  'finance.payment_other': { en: 'Other', ru: 'Прочее', cs: 'Jiné', pl: 'Inne', de: 'Sonstige' },
  'finance.payments_volume': { en: 'Payments volume', ru: 'Объем платежей', cs: 'Objem plateb', pl: 'Wolumen płatności', de: 'Zahlungsvolumen' },
  'finance.completed': { en: 'completed', ru: 'завершено', cs: 'dokončeno', pl: 'zakończone', de: 'abgeschlossen' },
  "finance.sum": {"en": "Amount", "ru": "Сумма", "cs": "Částka", "pl": "Kwota", "de": "Betrag"},
  "finance.count": {"en": "Count", "ru": "Количество", "cs": "Počet", "pl": "Liczba", "de": "Anzahl"},
  "finance.share": {"en": "Share", "ru": "Доля", "cs": "Podíl", "pl": "Udział", "de": "Anteil"},
  "subscription.transaction.cancellation": {"en": "Cancellation", "ru": "Отмена", "cs": "Zrušení", "pl": "Anulowanie", "de": "Kündigung"},
  "subscription.transaction.reactivation": {"en": "Reactivation", "ru": "Возобновление", "cs": "Obnovení", "pl": "Wznowienie", "de": "Reaktivierung"},
  'finance.total': { en: 'Total', ru: 'Итого', cs: 'Celkem', pl: 'Razem', de: 'Gesamt' },
  
  'subscription.title': { en: 'Subscription Management', ru: 'Управление подпиской', cs: 'Správa předplatného', pl: 'Zarządzanie subskrypcją', de: 'Abonnementverwaltung' },
  'trial.banner_active': { en: 'Trial period: {days} days remaining (until {date})', ru: 'Пробный период: осталось {days} дн. (до {date})', cs: 'Zkušební období: zbývá {days} dní (do {date})', pl: 'Okres próbny: pozostało {days} dni (do {date})', de: 'Testphase: noch {days} Tage (bis {date})' },
  'trial.banner_cta': { en: 'Choose Plan', ru: 'Выбрать тариф', cs: 'Vybrat tarif', pl: 'Wybierz plan', de: 'Tarif wählen' },
  'trial.banner_expired': { en: 'Trial ended. Your salon data is preserved. Choose a plan to continue.', ru: 'Пробный период завершён. Ваши данные сохранены. Выберите тариф для продолжения.', cs: 'Zkušební období skončilo. Vaše data jsou uložena. Vyberte tarif pro pokračování.', pl: 'Okres próbny zakończył się. Dane Twojego salonu są zachowane. Wybierz plan, aby kontynuować.', de: 'Die Testphase ist beendet. Die Daten Ihres Salons bleiben erhalten. Wählen Sie einen Tarif, um fortzufahren.' },
  'subscription.usage_title': { en: 'Plan Usage and Entitlements', ru: 'Использование тарифа и лимиты', cs: 'Využití tarifu a limity', pl: 'Wykorzystanie planu i limity', de: 'Tarifnutzung und Limits' },
  'subscription.crm_usage': {"en": "CRM: Visits this month", "ru": "CRM: визиты за месяц", "cs": "CRM: návštěvy tento měsíc", "pl": "CRM: wizyty w tym miesiącu", "de": "CRM: Termine in diesem Monat"},
  'subscription.ai_usage': { en: 'AI Sasha: Daily Requests', ru: 'ИИ Сашенька: запросы за сегодня', cs: 'AI Saška: dnešní dotazy', pl: 'AI Sasza: dzisiejsze zapytania', de: 'KI Sascha: heutige Anfragen' },
  'subscription.within_limit': { en: 'Within limit', ru: 'В пределах тарифа', cs: 'V rámci limitu', pl: 'W ramach limitu', de: 'Innerhalb des Limits' },
  'subscription.limit_exceeded': { en: 'Limit reached', ru: 'Лимит исчерпан', cs: 'Limit vyčerpán', pl: 'Limit wyczerpany', de: 'Limit erreicht' },
  'subscription.notRequired': { en: 'Subscription is not required for your role', ru: 'Подписка не требуется для вашей роли', cs: 'Předplatné není vyžadováno pro vaši roli', pl: 'Subskrypcja nie jest wymagana dla Twojej roli', de: 'Für Ihre Rolle ist kein Abonnement erforderlich' },
  'subscription.currentSubscription': { en: 'Current Subscription', ru: 'Текущая подписка', cs: 'Aktuální předplatné', pl: 'Obecna subskrypcja', de: 'Aktuelles Abonnement' },
  'subscription.portal.open': { en: 'Card and payments', ru: 'Карта и платежи', cs: 'Karta a platby', pl: 'Karta i płatności', de: 'Karte und Zahlungen' },
  'subscription.portal.noCard': { en: 'No card on file yet.', ru: 'Карта ещё не привязана.', cs: 'Zatím není uložena žádná karta.', pl: 'Nie zapisano jeszcze karty.', de: 'Noch keine Karte hinterlegt.' },
  'subscription.portal.unavailable': { en: 'Card management is not available right now. Try again later.', ru: 'Управление картой сейчас недоступно. Попробуйте позже.', cs: 'Správa karty teď není dostupná. Zkuste to později.', pl: 'Zarządzanie kartą jest teraz niedostępne. Spróbuj później.', de: 'Die Kartenverwaltung ist gerade nicht verfügbar. Bitte später erneut versuchen.' },
  'subscription.portal.failed': { en: 'Could not open card management', ru: 'Не удалось открыть управление картой', cs: 'Správu karty se nepodařilo otevřít', pl: 'Nie udało się otworzyć zarządzania kartą', de: 'Kartenverwaltung konnte nicht geöffnet werden' },
  'subscription.trialActive': { en: 'Trial period is active', ru: 'Пробный период активен', cs: 'Zkušební období je aktivní', pl: 'Okres próbny jest aktywny', de: 'Die Testphase ist aktiv' },
  'subscription.trialEnds': { en: 'Trial ends', ru: 'Пробный период заканчивается', cs: 'Zkušební období končí', pl: 'Okres próbny kończy się', de: 'Die Testphase endet am' },
  'subscription.availablePlans': { en: 'Available Plans', ru: 'Доступные тарифы', cs: 'Dostupné tarify', pl: 'Dostępne plany', de: 'Verfügbare Tarife' },
  'subscription.currentPlan': { en: 'Current Plan', ru: 'Текущий план', cs: 'Aktuální plán', pl: 'Obecny plan', de: 'Aktueller Tarif' },
  'subscription.subscribe': { en: 'Subscribe', ru: 'Подписаться', cs: 'Předplatit', pl: 'Subskrybuj', de: 'Abonnieren' },
  'subscription.noSubscription': { en: 'No active subscription', ru: 'Нет активной подписки', cs: 'Žádné aktivní předplatné', pl: 'Brak aktywnej subskrypcji', de: 'Kein aktives Abonnement' },
  'subscription.selectPlan': { en: 'Please select a plan above to subscribe', ru: 'Пожалуйста, выберите план выше для подписки', cs: 'Vyberte prosím plán výše pro předplatné', pl: 'Wybierz powyżej plan, aby wykupić subskrypcję', de: 'Wählen Sie oben einen Tarif aus, um ein Abonnement abzuschließen' },
  'subscription.noPlansAvailable': { en: 'No subscription plans available for your role', ru: 'Нет доступных планов для вашей роли', cs: 'Žádné dostupné plány pro vaši roli', pl: 'Brak planów subskrypcji dla Twojej roli', de: 'Für Ihre Rolle sind keine Abonnement-Tarife verfügbar' },
  'subscription.contactAdmin': { en: 'Please contact administrator to create subscription plans', ru: 'Обратитесь к администратору для создания планов подписки', cs: 'Kontaktujte správce pro vytvoření plánů předplatného', pl: 'Skontaktuj się z administratorem, aby utworzyć plany subskrypcji', de: 'Wenden Sie sich an den Administrator, um Abonnement-Tarife anzulegen' },
  'subscription.cancel': { en: 'Cancel Subscription', ru: 'Отменить подписку', cs: 'Zrušit předplatné', pl: 'Anuluj subskrypcję', de: 'Abonnement kündigen' },
  'subscription.cancelled': { en: 'Cancelled', ru: 'Отменена', cs: 'Zrušeno', pl: 'Anulowano', de: 'Gekündigt' },
  'subscription.reactivate': { en: 'Reactivate', ru: 'Возобновить', cs: 'Obnovit', pl: 'Wznów', de: 'Reaktivieren' },
  'subscription.pendingCancellation': { en: 'Pending Cancellation', ru: 'Ожидает отмены', cs: 'Čeká na zrušení', pl: 'Oczekuje na anulowanie', de: 'Kündigung ausstehend' },
  'subscription.transactionHistory': { en: 'Transaction History', ru: 'История транзакций', cs: 'Historie transakcí', pl: 'Historia transakcji', de: 'Transaktionsverlauf' },
  'subscription.history': { en: 'Subscription History', ru: 'История подписок', cs: 'Historie předplatného', pl: 'Historia subskrypcji', de: 'Abonnementverlauf' },
  'subscription.status_label': { en: 'Status', ru: 'Статус', cs: 'Stav', pl: 'Status', de: 'Status' },
  'subscription.status.active': { en: 'Active', ru: 'Активна', cs: 'Aktivní', pl: 'Aktywna', de: 'Aktiv' },
  'subscription.status.cancelled': { en: 'Cancelled', ru: 'Отменена', cs: 'Zrušeno', pl: 'Anulowana', de: 'Gekündigt' },
  'subscription.status.expired': { en: 'Expired', ru: 'Истекла', cs: 'Vypršelo', pl: 'Wygasła', de: 'Abgelaufen' },
  'subscription.status.past_due': { en: 'Payment overdue', ru: 'Платёж просрочен', cs: 'Platba po splatnosti', pl: 'Płatność zaległa', de: 'Zahlung überfällig' },
  'subscription.transaction.succeeded': { en: 'Paid', ru: 'Оплачено', cs: 'Vyplaceno', pl: 'Opłacono', de: 'Bezahlt' },
  'subscription.transaction.pending': { en: 'Pending', ru: 'В обработке', cs: 'Zpracovává se', pl: 'Przetwarzanie', de: 'Wird verarbeitet' },
  'subscription.transaction.failed': { en: 'Failed', ru: 'Не прошёл', cs: 'Selhalo', pl: 'Nieudana', de: 'Fehlgeschlagen' },
  'subscription.transaction.refunded': { en: 'Refunded', ru: 'Возвращён', cs: 'Vráceno', pl: 'Zwrócono', de: 'Erstattet' },
  'subscription.checkoutCancelled': { en: "Checkout was cancelled. You can choose a plan again.", ru: "Оплата отменена. Можно снова выбрать тариф.", cs: "Platba byla zrušena. Můžete znovu vybrat tarif.", pl: 'Płatność została anulowana. Możesz ponownie wybrać plan.', de: 'Die Zahlung wurde abgebrochen. Sie können erneut einen Tarif wählen.' },
  'subscription.checkoutVerifyError': { en: "Could not verify the payment. Please try again.", ru: "Не удалось проверить оплату. Попробуйте ещё раз.", cs: "Platbu se nepodařilo ověřit. Zkuste to znovu.", pl: 'Nie udało się zweryfikować płatności. Spróbuj ponownie.', de: 'Die Zahlung konnte nicht überprüft werden. Bitte versuchen Sie es erneut.' },
  'subscription.checkoutActive': { en: "Your paid subscription is active.", ru: "Оплаченная подписка активна.", cs: "Vaše placené předplatné je aktivní.", pl: 'Twoja płatna subskrypcja jest aktywna.', de: 'Ihr kostenpflichtiges Abonnement ist aktiv.' },
  'subscription.checkoutPending': { en: "Payment received. Waiting for subscription activation…", ru: "Оплата получена. Ожидаем активации подписки…", cs: "Platba přijata. Čekáme na aktivaci předplatného…", pl: 'Płatność otrzymana. Czekamy na aktywację subskrypcji…', de: 'Zahlung eingegangen. Wir warten auf die Aktivierung des Abonnements…' },
  'subscription.checkoutUnpaid': { en: "Payment has not been completed.", ru: "Оплата ещё не завершена.", cs: "Platba ještě nebyla dokončena.", pl: 'Płatność nie została dokończona.', de: 'Die Zahlung wurde nicht abgeschlossen.' },
  'subscription.checkoutChecking': { en: "Checking payment…", ru: "Проверяем оплату…", cs: "Ověřujeme platbu…", pl: 'Weryfikowanie płatności…', de: 'Zahlung wird überprüft…' },
  'subscription.checkoutRetry': { en: "Check again", ru: "Проверить ещё раз", cs: "Zkontrolovat znovu", pl: 'Sprawdź ponownie', de: 'Erneut prüfen' },
  'subscription.checkoutUnavailable': { en: 'Online payment is not available right now, please try again later', ru: 'Онлайн-оплата сейчас недоступна, попробуйте позже', cs: 'Online platba teď není dostupná, zkuste to prosím později', pl: 'Płatność online jest teraz niedostępna, spróbuj później', de: 'Die Online-Zahlung ist derzeit nicht verfügbar, bitte versuchen Sie es später erneut' },
  'subscription.cancellation_date': { en: 'Cancellation Date', ru: 'Дата отмены', cs: 'Datum zrušení', pl: 'Data anulowania', de: 'Kündigungsdatum' },
  'subscription.days_remaining': { en: '{days} left', ru: 'осталось {days}', cs: 'ještě {days}', pl: 'jeszcze {days}', de: 'noch {days}' },
  'subscription.trial_period': { en: 'Trial Period', ru: 'Пробный период', cs: 'Zkušební období', pl: 'Okres próbny', de: 'Testphase' },
  'subscription.trialEnded': { en: 'Trial ended', ru: 'Пробный период закончился', cs: 'Zkušební období skončilo', pl: 'Okres próbny zakończony', de: 'Testphase beendet' },
  'subscription.trial_period_active': { en: 'Active', ru: 'Активен', cs: 'Aktivní', pl: 'Aktywny', de: 'Aktiv' },
  'subscription.period_ends': { en: 'Period Ends', ru: 'Период заканчивается', cs: 'Období končí', pl: 'Okres kończy się', de: 'Zeitraum endet' },
  'subscription.per_month': { en: '/ month', ru: ' / месяц', cs: ' / měsíc', pl: ' / miesiąc', de: ' / Monat' },
  'subscription.per_year': { en: '/ year', ru: ' / год', cs: ' / rok', pl: ' / rok', de: ' / Jahr' },
  'subscription.period_days': { en: 'Period', ru: 'Период', cs: 'Období', pl: 'Okres', de: 'Zeitraum' },
  'subscription.plan_label': { en: 'Plan', ru: 'План', cs: 'Plán', pl: 'Plan', de: 'Tarif' },
  'subscription.created_label': { en: 'Created', ru: 'Создано', cs: 'Vytvořeno', pl: 'Utworzono', de: 'Erstellt' },
  'subscription.period_end_label': { en: 'Period End', ru: 'Конец периода', cs: 'Konec období', pl: 'Koniec okresu', de: 'Zeitraumende' },
  'subscription.plan_number': { en: 'Plan', ru: 'План', cs: 'Plán', pl: 'Plan', de: 'Tarif' },
  'subscription.failed_subscribe': { en: 'Failed to subscribe', ru: 'Не удалось подписаться', cs: 'Nepodařilo se přihlásit', pl: 'Nie udało się wykupić subskrypcji', de: 'Das Abonnement konnte nicht abgeschlossen werden' },
  'subscription.failed_cancel': { en: 'Failed to cancel subscription', ru: 'Не удалось отменить подписку', cs: 'Nepodařilo se zrušit předplatné', pl: 'Nie udało się anulować subskrypcji', de: 'Das Abonnement konnte nicht gekündigt werden' },
  'subscription.failed_reactivate': { en: 'Failed to reactivate subscription', ru: 'Не удалось возобновить подписку', cs: 'Nepodařilo se obnovit předplatné', pl: 'Nie udało się wznowić subskrypcji', de: 'Das Abonnement konnte nicht reaktiviert werden' },
  'subscription.active_label': { en: 'Active', ru: 'Активен', cs: 'Aktivní', pl: 'Aktywna', de: 'Aktiv' },
  
  'loyalty.title': { en: 'Loyalty Program', ru: 'Программа лояльности', cs: 'Věrnostní program', pl: 'Program lojalnościowy', de: 'Treueprogramm' },
  'loyalty.subtitle': { en: 'Manage loyalty program, levels, and promotions', ru: 'Управление программой лояльности, уровнями и акциями', cs: 'Správa věrnostního programu, úrovní a akcí', pl: 'Zarządzanie programem lojalnościowym, poziomami i promocjami', de: 'Verwaltung von Treueprogramm, Stufen und Aktionen' },
  'loyalty.program_settings': { en: 'Program Settings', ru: 'Настройки программы', cs: 'Nastavení programu', pl: 'Ustawienia programu', de: 'Programmeinstellungen' },
  'loyalty.levels': { en: 'Loyalty Levels', ru: 'Уровни лояльности', cs: 'Úrovně věrnosti', pl: 'Poziomy lojalności', de: 'Treuestufen' },
  'loyalty.promotions': { en: 'Promotions', ru: 'Акции', cs: 'Akce', pl: 'Promocje', de: 'Aktionen' },
  'loyalty.transactions': { en: 'Transactions', ru: 'Транзакции', cs: 'Transakce', pl: 'Transakcje', de: 'Transaktionen' },
  'loyalty.program_type': { en: 'Program Type', ru: 'Тип программы', cs: 'Typ programu', pl: 'Typ programu', de: 'Programmtyp' },
  'loyalty.program_points': { en: 'Points', ru: 'Баллы', cs: 'Body', pl: 'Punkty', de: 'Punkte' },
  'loyalty.program_cashback': { en: 'Cashback', ru: 'Кэшбэк', cs: 'Cashback', pl: 'Cashback', de: 'Cashback' },
  'loyalty.program_hybrid': { en: 'Hybrid (Points + Cashback)', ru: 'Гибрид (Баллы + Кэшбэк)', cs: 'Hybrid (Body + Cashback)', pl: 'Hybrydowy (punkty + cashback)', de: 'Hybrid (Punkte + Cashback)' },
  'loyalty.points_per_currency': { en: 'Points per Currency Unit', ru: 'Баллов за единицу валюты', cs: 'Bodů za jednotku měny', pl: 'Punkty za jednostkę waluty', de: 'Punkte pro Währungseinheit' },
  'loyalty.points_name': { en: 'Points Name', ru: 'Название баллов', cs: 'Název bodů', pl: 'Nazwa punktów', de: 'Name der Punkte' },
  'loyalty.currency_per_point': { en: 'Currency per Point', ru: 'Валюта за балл', cs: 'Měna za bod', pl: 'Waluta za punkt', de: 'Währung pro Punkt' },
  'loyalty.cashback_percent': { en: 'Cashback Percentage', ru: 'Процент кэшбэка', cs: 'Procento cashbacku', pl: 'Procent cashbacku', de: 'Cashback-Prozentsatz' },
  'loyalty.use_levels': { en: 'Use Levels', ru: 'Использовать уровни', cs: 'Použít úrovně', pl: 'Używaj poziomów', de: 'Stufen verwenden' },
  'loyalty.points_expiry_days': { en: 'Points Expiry (days)', ru: 'Срок действия баллов (дней)', cs: 'Platnost bodů (dny)', pl: 'Ważność punktów (dni)', de: 'Gültigkeit der Punkte (Tage)' },
  'loyalty.birthday_bonus_enabled': { en: 'Enable Birthday Bonus', ru: 'Включить бонус ко дню рождения', cs: 'Povolit narozeninový bonus', pl: 'Włącz bonus urodzinowy', de: 'Geburtstagsbonus aktivieren' },
  'loyalty.birthday_bonus_points': { en: 'Birthday Bonus Points', ru: 'Бонусные баллы ко дню рождения', cs: 'Narozeninové bonusové body', pl: 'Punkty bonusowe urodzinowe', de: 'Geburtstagsbonuspunkte' },
  'loyalty.birthday_bonus_percent': { en: 'Birthday Bonus Cashback %', ru: 'Бонусный кэшбэк ко дню рождения %', cs: 'Narozeninový cashback %', pl: 'Cashback urodzinowy %', de: 'Geburtstags-Cashback %' },
  'loyalty.max_bonus_payment_percent': { en: 'Max Bonus Payment %', ru: 'Макс. % оплаты бонусами', cs: 'Max. % platby bonusy', pl: 'Maks. % płatności bonusami', de: 'Max. % Zahlung mit Bonus' },
  'loyalty.is_active': { en: 'Active', ru: 'Активна', cs: 'Aktivní', pl: 'Aktywny', de: 'Aktiv' },
  'loyalty.create_program': { en: 'Create Program', ru: 'Создать программу', cs: 'Vytvořit program', pl: 'Utwórz program', de: 'Programm erstellen' },
  'loyalty.edit_program': { en: 'Edit Program', ru: 'Редактировать программу', cs: 'Upravit program', pl: 'Edytuj program', de: 'Programm bearbeiten' },
  'loyalty.delete_program': { en: 'Delete Program', ru: 'Удалить программу', cs: 'Smazat program', pl: 'Usuń program', de: 'Programm löschen' },
  'loyalty.confirm_delete_program': { en: 'Are you sure you want to delete the loyalty program?', ru: 'Вы уверены, что хотите удалить программу лояльности?', cs: 'Opravdu chcete smazat věrnostní program?', pl: 'Na pewno chcesz usunąć program lojalnościowy?', de: 'Möchten Sie das Treueprogramm wirklich löschen?' },
  'loyalty.confirm_delete_level': { en: 'Are you sure you want to delete this level?', ru: 'Вы уверены, что хотите удалить этот уровень?', cs: 'Opravdu chcete smazat tuto úroveň?', pl: 'Na pewno chcesz usunąć ten poziom?', de: 'Möchten Sie diese Stufe wirklich löschen?' },
  'loyalty.confirm_delete_promotion': { en: 'Are you sure you want to delete this promotion?', ru: 'Вы уверены, что хотите удалить эту акцию?', cs: 'Opravdu chcete smazat tuto akci?', pl: 'Na pewno chcesz usunąć tę promocję?', de: 'Möchten Sie diese Aktion wirklich löschen?' },
  'loyalty.add_level': { en: 'Add Level', ru: 'Добавить уровень', cs: 'Přidat úroveň', pl: 'Dodaj poziom', de: 'Stufe hinzufügen' },
  'loyalty.edit_level': { en: 'Edit Level', ru: 'Редактировать уровень', cs: 'Upravit úroveň', pl: 'Edytuj poziom', de: 'Stufe bearbeiten' },
  'loyalty.level_name': { en: 'Level Name', ru: 'Название уровня', cs: 'Název úrovně', pl: 'Nazwa poziomu', de: 'Name der Stufe' },
  'loyalty.level_number': { en: 'Level Number', ru: 'Номер уровня', cs: 'Číslo úrovně', pl: 'Numer poziomu', de: 'Stufennummer' },
  'loyalty.min_spending': { en: 'Minimum Spending', ru: 'Минимальные траты', cs: 'Minimální výdaje', pl: 'Minimalne wydatki', de: 'Mindestausgaben' },
  'loyalty.points_multiplier': { en: 'Points Multiplier', ru: 'Множитель баллов', cs: 'Násobitel bodů', pl: 'Mnożnik punktów', de: 'Punktemultiplikator' },
  'loyalty.cashback_multiplier': { en: 'Cashback Multiplier', ru: 'Множитель кэшбэка', cs: 'Násobitel cashbacku', pl: 'Mnożnik cashbacku', de: 'Cashback-Multiplikator' },
  'loyalty.benefits': { en: 'Benefits', ru: 'Привилегии', cs: 'Výhody', pl: 'Korzyści', de: 'Vorteile' },
  'loyalty.color': { en: 'Color', ru: 'Цвет', cs: 'Barva', pl: 'Kolor', de: 'Farbe' },
  'loyalty.add_promotion': { en: 'Add Promotion', ru: 'Добавить акцию', cs: 'Přidat akci', pl: 'Dodaj promocję', de: 'Aktion hinzufügen' },
  'loyalty.topClients': { en: 'Top clients', ru: 'Лучшие клиенты', cs: 'Nejlepší klienti', pl: 'Najlepsi klienci', de: 'Top-Kunden' },
  'loyalty.client': { en: 'Client', ru: 'Клиент', cs: 'Klient', pl: 'Klient', de: 'Kunde' },
  'loyalty.promotionEffect': { en: 'How promotions work', ru: 'Отдача от акций', cs: 'Účinnost akcí', pl: 'Skuteczność promocji', de: 'Wirkung der Aktionen' },
  'loyalty.promotion': { en: 'Promotion', ru: 'Акция', cs: 'Akce', pl: 'Promocja', de: 'Aktion' },
  'loyalty.usageCount': { en: 'Times used', ru: 'Применений', cs: 'Použito', pl: 'Użycia', de: 'Verwendet' },
  'loyalty.uniqueClients': { en: 'Clients', ru: 'Клиентов', cs: 'Klientů', pl: 'Klientów', de: 'Kunden' },
  'loyalty.pointsAwarded': { en: 'Points awarded', ru: 'Начислено баллов', cs: 'Přiděleno bodů', pl: 'Przyznane punkty', de: 'Vergebene Punkte' },
  'export.formatDocument': { en: 'Document', ru: 'Документ', cs: 'Dokument', pl: 'Dokument', de: 'Dokument' },
  'export.formatSpreadsheet': { en: 'Spreadsheet', ru: 'Таблица', cs: 'Tabulka', pl: 'Arkusz', de: 'Tabelle' },
  'export.formatText': { en: 'Text file', ru: 'Текстовый файл', cs: 'Textový soubor', pl: 'Plik tekstowy', de: 'Textdatei' },
  'export.formatPrint': { en: 'Print', ru: 'Печать', cs: 'Tisk', pl: 'Drukuj', de: 'Drucken' },
  'loyalty.description': { en: 'Description', ru: 'Описание', cs: 'Popis', pl: 'Opis', de: 'Beschreibung' },
  'loyalty.promotionClientId': { en: 'Client ID (optional, empty for all clients)', ru: 'ID клиента (необязательно, пусто — для всех клиентов)', cs: 'ID klienta (nepovinné, prázdné pro všechny klienty)', pl: 'ID klienta (opcjonalnie, puste — dla wszystkich klientów)', de: 'Kunden-ID (optional, leer für alle Kunden)' },
  'loyalty.promotionServiceIds': { en: 'Service IDs (optional, comma-separated, empty for all services)', ru: 'ID услуг (необязательно, через запятую, пусто — для всех услуг)', cs: 'ID služeb (nepovinné, oddělené čárkou, prázdné pro všechny služby)', pl: 'ID usług (opcjonalnie, po przecinku, puste — dla wszystkich usług)', de: 'Leistungs-IDs (optional, durch Komma getrennt, leer für alle Leistungen)' },
  'loyalty.clientId': { en: 'Client ID', ru: 'ID клиента', cs: 'ID klienta', pl: 'ID klienta', de: 'Kunden-ID' },
  'loyalty.clientIdPlaceholder': { en: 'Enter the client ID', ru: 'Введите ID клиента', cs: 'Zadejte ID klienta', pl: 'Wpisz ID klienta', de: 'Kunden-ID eingeben' },
  'loyalty.allTypes': { en: 'All', ru: 'Все', cs: 'Vše', pl: 'Wszystkie', de: 'Alle' },
  'loyalty.enterClientId': { en: 'Enter a client ID to see their transactions', ru: 'Введите ID клиента, чтобы увидеть его операции', cs: 'Zadejte ID klienta a uvidíte jeho transakce', pl: 'Wpisz ID klienta, aby zobaczyć jego transakcje', de: 'Geben Sie eine Kunden-ID ein, um die Transaktionen zu sehen' },
  'loyalty.edit_promotion': { en: 'Edit Promotion', ru: 'Редактировать акцию', cs: 'Upravit akci', pl: 'Edytuj promocję', de: 'Aktion bearbeiten' },
  'loyalty.promotion_name': { en: 'Promotion Name', ru: 'Название акции', cs: 'Název akce', pl: 'Nazwa promocji', de: 'Name der Aktion' },
  'loyalty.promotion_type': { en: 'Promotion Type', ru: 'Тип акции', cs: 'Typ akce', pl: 'Typ promocji', de: 'Aktionstyp' },
  'loyalty.promotion_double_points': { en: 'Double Points', ru: 'Двойные баллы', cs: 'Dvojité body', pl: 'Podwójne punkty', de: 'Doppelte Punkte' },
  'loyalty.promotion_extra_cashback': { en: 'Extra Cashback', ru: 'Дополнительный кэшбэк', cs: 'Extra cashback', pl: 'Dodatkowy cashback', de: 'Zusätzlicher Cashback' },
  'loyalty.promotion_bonus_points': { en: 'Bonus Points', ru: 'Бонусные баллы', cs: 'Bonusové body', pl: 'Punkty bonusowe', de: 'Bonuspunkte' },
  'loyalty.promotion_discount': { en: 'Discount', ru: 'Скидка', cs: 'Sleva', pl: 'Rabat', de: 'Rabatt' },
  'loyalty.bonus_points': { en: 'Bonus Points', ru: 'Бонусные баллы', cs: 'Bonusové body', pl: 'Punkty bonusowe', de: 'Bonuspunkte' },
  'loyalty.discount_percent': { en: 'Discount %', ru: 'Скидка %', cs: 'Sleva %', pl: 'Rabat %', de: 'Rabatt %' },
  'loyalty.start_date': { en: 'Start Date', ru: 'Дата начала', cs: 'Datum začátku', pl: 'Data rozpoczęcia', de: 'Startdatum' },
  'loyalty.end_date': { en: 'End Date', ru: 'Дата окончания', cs: 'Datum konce', pl: 'Data zakończenia', de: 'Enddatum' },
  'loyalty.min_amount': { en: 'Minimum Amount', ru: 'Минимальная сумма', cs: 'Minimální částka', pl: 'Kwota minimalna', de: 'Mindestbetrag' },
  'loyalty.for_all_clients': { en: 'For All Clients', ru: 'Для всех клиентов', cs: 'Pro všechny klienty', pl: 'Dla wszystkich klientów', de: 'Für alle Kunden' },
  'loyalty.for_specific_client': { en: 'For Specific Client', ru: 'Для конкретного клиента', cs: 'Pro konkrétního klienta', pl: 'Dla wybranego klienta', de: 'Für einen bestimmten Kunden' },
  'loyalty.client_balance': { en: 'Client Balance', ru: 'Баланс клиента', cs: 'Zůstatek klienta', pl: 'Saldo klienta', de: 'Kundensaldo' },
  'loyalty.points': { en: 'Points', ru: 'Баллы', cs: 'Body', pl: 'Punkty', de: 'Punkte' },
  'clients.lastVisit': { en: 'Last visit', ru: 'Последний визит', cs: 'Poslední návštěva', pl: 'Ostatnia wizyta', de: 'Letzter Besuch' },
  'clients.visitsCount': { en: 'Visits', ru: 'Визитов', cs: 'Návštěv', pl: 'Wizyt', de: 'Besuche' },
  'loyalty.stats.participants': { en: 'Total Participants', ru: 'Участников', cs: 'Účastníků celkem', pl: 'Łącznie uczestników', de: 'Teilnehmer gesamt' },
  'loyalty.stats.earned': { en: 'Points Earned', ru: 'Начислено баллов', cs: 'Získané body', pl: 'Zdobyte punkty', de: 'Gesammelte Punkte' },
  'loyalty.stats.spent': { en: 'Points Spent', ru: 'Списано баллов', cs: 'Utracené body', pl: 'Wykorzystane punkty', de: 'Eingelöste Punkte' },
  'loyalty.stats.active': { en: 'Active Points', ru: 'Активные баллы', cs: 'Aktivní body', pl: 'Aktywne punkty', de: 'Aktive Punkte' },
  'loyalty.cashback': { en: 'Cashback', ru: 'Кэшбэк', cs: 'Cashback', pl: 'Cashback', de: 'Cashback' },
  'loyalty.current_level': { en: 'Current Level', ru: 'Текущий уровень', cs: 'Aktuální úroveň', pl: 'Aktualny poziom', de: 'Aktuelle Stufe' },
  'loyalty.transaction_history': { en: 'Transaction History', ru: 'История транзакций', cs: 'Historie transakcí', pl: 'Historia transakcji', de: 'Transaktionsverlauf' },
  'loyalty.transaction_type': { en: 'Type', ru: 'Тип', cs: 'Typ', pl: 'Typ', de: 'Typ' },
  'loyalty.transaction_earned': { en: 'Earned', ru: 'Начислено', cs: 'Získáno', pl: 'Zdobyto', de: 'Gesammelt' },
  'loyalty.transaction_spent': { en: 'Spent', ru: 'Потрачено', cs: 'Utráceno', pl: 'Wydano', de: 'Eingelöst' },
  'loyalty.transaction_birthday': { en: 'Birthday Bonus', ru: 'Бонус ко дню рождения', cs: 'Narozeninový bonus', pl: 'Bonus urodzinowy', de: 'Geburtstagsbonus' },
  'loyalty.transaction_level_up': { en: 'Level Up', ru: 'Повышение уровня', cs: 'Povýšení úrovně', pl: 'Awans na wyższy poziom', de: 'Stufenaufstieg' },
  'loyalty.use_points': { en: 'Use Points', ru: 'Использовать баллы', cs: 'Použít body', pl: 'Użyj punktów', de: 'Punkte einlösen' },
  'loyalty.points_to_use': { en: 'Points to Use', ru: 'Баллов к использованию', cs: 'Body k použití', pl: 'Punkty do wykorzystania', de: 'Einzulösende Punkte' },
  'loyalty.cashback_to_use': { en: 'Cashback to Use', ru: 'Кэшбэк к использованию', cs: 'Cashback k použití', pl: 'Cashback do wykorzystania', de: 'Einzulösendes Cashback' },
  'loyalty.discount_amount': { en: 'Discount Amount', ru: 'Сумма скидки', cs: 'Výše slevy', pl: 'Kwota rabatu', de: 'Rabattbetrag' },
  'loyalty.no_program': { en: 'No loyalty program created', ru: 'Программа лояльности не создана', cs: 'Věrnostní program není vytvořen', pl: 'Nie utworzono programu lojalnościowego', de: 'Kein Treueprogramm angelegt' },
  'loyalty.program_not_active': { en: 'Program is not active', ru: 'Программа не активна', cs: 'Program není aktivní', pl: 'Program nie jest aktywny', de: 'Das Programm ist nicht aktiv' },
  'loyalty.activate_program': { en: 'Activate Program', ru: 'Активировать программу', cs: 'Aktivovat program', pl: 'Aktywuj program', de: 'Programm aktivieren' },
  'loyalty.deactivate_program': { en: 'Deactivate Program', ru: 'Деактивировать программу', cs: 'Deaktivovat program', pl: 'Dezaktywuj program', de: 'Programm deaktivieren' },
  'loyalty.no_levels': { en: 'No levels created', ru: 'Уровни не созданы', cs: 'Úrovně nejsou vytvořeny', pl: 'Nie utworzono poziomów', de: 'Keine Stufen angelegt' },
  'loyalty.no_promotions': { en: 'No promotions', ru: 'Акций нет', cs: 'Žádné akce', pl: 'Brak promocji', de: 'Keine Aktionen' },
  'loyalty.no_transactions': { en: 'No transactions', ru: 'Транзакций нет', cs: 'Žádné transakce', pl: 'Brak transakcji', de: 'Keine Transaktionen' },
  'loyalty.service_ids': { en: 'Service IDs (comma-separated)', ru: 'ID услуг (через запятую)', cs: 'ID služeb (oddělené čárkou)', pl: 'ID usług (oddzielone przecinkami)', de: 'Leistungs-IDs (durch Kommas getrennt)' },
  'loyalty.service_ids_placeholder': { en: 'e.g., 1, 2, 3 (leave empty for all services)', ru: 'например, 1, 2, 3 (оставьте пустым для всех услуг)', cs: 'např. 1, 2, 3 (ponechte prázdné pro všechny služby)', pl: 'np. 1, 2, 3 (pozostaw puste dla wszystkich usług)', de: 'z. B. 1, 2, 3 (leer lassen für alle Leistungen)' },
  
  'common.currency': { en: 'CZK', ru: 'CZK', cs: 'CZK', pl: 'CZK', de: 'CZK' },
  'common.close': { en: 'Close', ru: 'Закрыть', cs: 'Zavřít', pl: 'Zamknij', de: 'Schließen' },
  'settings.calendar.title': {"en": "Calendar on your phone", "ru": "Календарь в телефоне", "cs": "Kalendář v telefonu", "pl": "Kalendarz w telefonie", "de": "Kalender auf dem Handy"},
  'settings.calendar.hint': {"en": "A link with your visits for Google or Apple calendar: service and time only, client names never go into it. Anyone with the link sees your schedule, so keep it to yourself; a new link replaces the old one.", "ru": "Ссылка с вашими визитами для календаря Google или Apple: только услуга и время, имена клиентов туда не попадают. Кто знает ссылку, видит ваше расписание — не делитесь ею; новая ссылка заменяет старую.", "cs": "Odkaz s vašimi návštěvami pro kalendář Google nebo Apple: jen služba a čas, jména klientů se tam nedostanou. Kdo zná odkaz, vidí váš rozvrh, nesdílejte ho; nový odkaz nahradí starý.", "pl": "Link z Twoimi wizytami do kalendarza Google lub Apple: tylko usługa i czas, imiona klientów nigdy tam nie trafiają. Kto zna link, widzi Twój grafik, nie udostępniaj go; nowy link zastępuje stary.", "de": "Ein Link mit Ihren Terminen für den Google- oder Apple-Kalender: nur Leistung und Uhrzeit, Kundennamen kommen nie hinein. Wer den Link kennt, sieht Ihren Plan, geben Sie ihn nicht weiter; ein neuer Link ersetzt den alten."},
  'settings.calendar.create': {"en": "Create calendar link", "ru": "Создать ссылку на календарь", "cs": "Vytvořit odkaz na kalendář", "pl": "Utwórz link do kalendarza", "de": "Kalenderlink erstellen"},
  'settings.calendar.rotate': {"en": "New link", "ru": "Новая ссылка", "cs": "Nový odkaz", "pl": "Nowy link", "de": "Neuer Link"},
  'settings.calendar.off': {"en": "Turn off", "ru": "Отключить", "cs": "Vypnout", "pl": "Wyłącz", "de": "Ausschalten"},
  'settings.calendar.copy': {"en": "Add this address to your calendar (shown once)", "ru": "Добавьте этот адрес в календарь (показывается один раз)", "cs": "Přidejte tuto adresu do kalendáře (zobrazí se jen jednou)", "pl": "Dodaj ten adres do kalendarza (pokazany tylko raz)", "de": "Fügen Sie diese Adresse Ihrem Kalender hinzu (nur einmal angezeigt)"},
  'settings.calendar.failed': {"en": "Could not change the calendar link", "ru": "Не удалось изменить ссылку на календарь", "cs": "Odkaz na kalendář se nepodařilo změnit", "pl": "Nie udało się zmienić linku do kalendarza", "de": "Kalenderlink konnte nicht geändert werden"},
  'settings.googleCalendar.title': {"en": "Google Calendar", "ru": "Google Календарь", "cs": "Google Kalendář", "pl": "Kalendarz Google", "de": "Google Kalender"},
  'settings.googleCalendar.hint': {"en": "Your visits go into a separate “Xtrix” calendar in your Google account: service and time only, client names never go into it. Xtrix touches no other calendar.", "ru": "Ваши визиты попадают в отдельный календарь «Xtrix» в вашем аккаунте Google: только услуга и время, имена клиентов туда не попадают. Другие календари Xtrix не трогает.", "cs": "Vaše návštěvy se zapisují do samostatného kalendáře „Xtrix“ ve vašem účtu Google: jen služba a čas, jména klientů tam nejdou. Jiných kalendářů se Xtrix nedotkne.", "pl": "Twoje wizyty trafiają do osobnego kalendarza „Xtrix” na Twoim koncie Google: tylko usługa i godzina, imiona klientów tam nie trafiają. Innych kalendarzy Xtrix nie dotyka.", "de": "Ihre Termine landen in einem eigenen Kalender „Xtrix“ in Ihrem Google-Konto: nur Leistung und Uhrzeit, keine Kundennamen. Andere Kalender fasst Xtrix nicht an."},
  'settings.googleCalendar.connect': {"en": "Connect Google Calendar", "ru": "Подключить Google Календарь", "cs": "Připojit Google Kalendář", "pl": "Połącz Kalendarz Google", "de": "Google Kalender verbinden"},
  'settings.googleCalendar.disconnect': {"en": "Disconnect", "ru": "Отключить", "cs": "Odpojit", "pl": "Odłącz", "de": "Trennen"},
  'settings.googleCalendar.since': {"en": "Connected since {date}", "ru": "Подключено с {date}", "cs": "Připojeno od {date}", "pl": "Połączono od {date}", "de": "Verbunden seit {date}"},
  'settings.googleCalendar.revoked': {"en": "Google took back the access. Connect the calendar again.", "ru": "Google отозвал доступ. Подключите календарь заново.", "cs": "Google odebral přístup. Připojte kalendář znovu.", "pl": "Google cofnął dostęp. Połącz kalendarz ponownie.", "de": "Google hat den Zugriff entzogen. Verbinden Sie den Kalender erneut."},
  'settings.googleCalendar.notConnected': {"en": "Google Calendar was not connected.", "ru": "Google Календарь не подключён.", "cs": "Google Kalendář nebyl připojen.", "pl": "Kalendarz Google nie został połączony.", "de": "Google Kalender wurde nicht verbunden."},
  'settings.googleCalendar.failed': {"en": "Could not change the Google Calendar connection", "ru": "Не удалось изменить подключение Google Календаря", "cs": "Připojení Google Kalendáře se nepodařilo změnit", "pl": "Nie udało się zmienić połączenia z Kalendarzem Google", "de": "Die Verbindung mit Google Kalender konnte nicht geändert werden"},
  'settings.googleCalendar.back': {"en": "Back to settings", "ru": "Назад в настройки", "cs": "Zpět do nastavení", "pl": "Powrót do ustawień", "de": "Zurück zu den Einstellungen"},
  'visits.repeat': {"en": "Repeat", "ru": "Повторять", "cs": "Opakovat", "pl": "Powtarzaj", "de": "Wiederholen"},
  'visits.repeatNone': {"en": "Don't repeat", "ru": "Не повторять", "cs": "Neopakovat", "pl": "Nie powtarzaj", "de": "Nicht wiederholen"},
  'visits.repeatWeekly': {"en": "Every week", "ru": "Каждую неделю", "cs": "Každý týden", "pl": "Co tydzień", "de": "Jede Woche"},
  'visits.repeatTwoWeeks': {"en": "Every 2 weeks", "ru": "Каждые 2 недели", "cs": "Každé 2 týdny", "pl": "Co 2 tygodnie", "de": "Alle 2 Wochen"},
  'visits.repeatDaily': {"en": "Every day", "ru": "Каждый день", "cs": "Každý den", "pl": "Codziennie", "de": "Jeden Tag"},
  'visits.repeatCount': {"en": "Visits in all", "ru": "Всего визитов", "cs": "Návštěv celkem", "pl": "Wizyt łącznie", "de": "Termine insgesamt"},
  'visits.inSeries': {"en": "This visit is part of a recurring series", "ru": "Визит из серии повторяющихся", "cs": "Návštěva je součástí opakované série", "pl": "Wizyta należy do serii cyklicznej", "de": "Dieser Termin gehört zu einer Serie"},
  'visits.history.title': { en: 'History of changes', ru: 'История изменений', cs: 'Historie změn', pl: 'Historia zmian', de: 'Änderungsverlauf' },
  'visits.history.empty': { en: 'No changes recorded yet', ru: 'Изменений пока нет', cs: 'Zatím žádné změny', pl: 'Brak zapisanych zmian', de: 'Noch keine Änderungen' },
  'visits.history.byClient': { en: 'The client, by the booking link', ru: 'Клиент, по ссылке записи', cs: 'Klient, přes odkaz rezervace', pl: 'Klient, przez link rezerwacji', de: 'Kunde, über den Buchungslink' },
  'visits.history.online': { en: 'The client, online booking', ru: 'Клиент, онлайн-запись', cs: 'Klient, online rezervace', pl: 'Klient, rezerwacja online', de: 'Kunde, Online-Buchung' },
  'visits.history.someone': { en: 'Staff member', ru: 'Сотрудник', cs: 'Zaměstnanec', pl: 'Pracownik', de: 'Mitarbeiter' },
  'visits.cancelFollowing': {"en": "Cancel this and the following", "ru": "Отменить этот и следующие", "cs": "Zrušit tuto a následující", "pl": "Anuluj tę i następne", "de": "Diesen und die folgenden stornieren"},
  'visits.seriesSkipped': {"en": "Booked {booked}. These times were taken and skipped: {dates}", "ru": "Записано {booked}. Эти времена заняты и пропущены: {dates}", "cs": "Rezervováno {booked}. Tyto časy byly obsazené a vynechané: {dates}", "pl": "Zarezerwowano {booked}. Te terminy były zajęte i pominięte: {dates}", "de": "Gebucht: {booked}. Diese Zeiten waren belegt und wurden übersprungen: {dates}"},
  'common.days': { en: 'days', ru: 'дней', cs: 'dny', pl: 'dni', de: 'Tage' },
  'common.actions': { en: 'Actions', ru: 'Действия', cs: 'Akce', pl: 'Akcje', de: 'Aktionen' },
  'common.moreActions': { en: 'More actions', ru: 'Другие действия', cs: 'Další akce', pl: 'Więcej akcji', de: 'Weitere Aktionen' },
  'common.required_field': { en: 'is a required field', ru: 'обязательное поле', cs: 'je povinné pole', pl: 'jest polem wymaganym', de: 'ist ein Pflichtfeld' },
  'common.error_saving': { en: 'Error saving', ru: 'Ошибка при сохранении', cs: 'Chyba při ukládání', pl: 'Błąd zapisu', de: 'Fehler beim Speichern' },
  'common.loadError': { en: 'Unable to load data', ru: 'Не удалось загрузить данные', cs: 'Data se nepodařilo načíst', pl: 'Nie udało się wczytać danych', de: 'Daten konnten nicht geladen werden' },
  'common.noAccess': { en: "You don't have access to this section. Ask the salon owner if you need it.", ru: 'У вас нет доступа к этому разделу. Если он нужен, попросите владельца салона.', cs: 'K této sekci nemáte přístup. Pokud ho potřebujete, požádejte majitele salonu.', pl: 'Nie masz dostępu do tej sekcji. Jeśli go potrzebujesz, poproś właściciela salonu.', de: 'Sie haben keinen Zugriff auf diesen Bereich. Wenn Sie ihn brauchen, fragen Sie die Salonleitung.' },
  'common.retry': { en: 'Retry', ru: 'Повторить', cs: 'Zkusit znovu', pl: 'Spróbuj ponownie', de: 'Erneut versuchen' },
  'common.offline': { en: 'No internet connection', ru: 'Нет подключения к сети', cs: 'Bez připojení k internetu', pl: 'Brak połączenia z internetem', de: 'Keine Internetverbindung' },

  'landing.preview.sampleNotice': { en: 'Illustrative workspace · fictional appointments and clients', ru: 'Пример рабочего пространства · вымышленные визиты и клиенты', cs: 'Ukázka pracovního prostoru · smyšlené návštěvy a klienti', pl: 'Przykładowa przestrzeń robocza · fikcyjne wizyty i klienci', de: 'Beispiel-Arbeitsbereich · fiktive Termine und Kunden' },
  'landing.nav.toggleMenu': { en: 'Navigation menu', ru: 'Меню навигации', cs: 'Navigační nabídka', pl: 'Menu nawigacji', de: 'Navigationsmenü' },

  'landing.hero.title': {
    en: 'Smart CRM & AI Assistant for Salons, Clinics and Car Services',
    ru: 'Умная CRM и AI-ассистент для салонов, клиник и автосервисов',
    cs: 'Chytré CRM a AI asistent pro salony, kliniky i autoservisy',
    pl: 'Inteligentny CRM i asystent AI dla salonów, klinik i warsztatów',
    de: 'Smartes CRM und KI-Assistent für Salons, Kliniken und Autowerkstätten',
  },
  'landing.hero.subtitle': {
    en: 'Streamline client booking, schedules, analytics, and assistant tasks in one clean workspace.',
    ru: 'Онлайн-запись, расписание мастеров, клиентская база и ассистент Сашенька в едином рабочем пространстве.',
    cs: 'Online rezervace, rozvrh specialistů, klientská databáze a asistentka v jednom pracovním prostoru.',
    pl: 'Rezerwacje online, grafik specjalistów, baza klientów i asystent w jednej przestrzeni roboczej.',
    de: 'Online-Buchungen, Dienstpläne, Kundendatenbank und Assistent in einem Arbeitsbereich.',
  },
  'landing.hero.badge': {
    en: 'One platform for every business that runs on appointments',
    ru: 'Единая платформа для любого бизнеса по записи',
    cs: 'Jedna platforma pro každé podnikání na objednávku',
    pl: 'Jedna platforma dla każdej firmy pracującej na terminy',
    de: 'Eine Plattform für jedes Unternehmen mit Terminvergabe',
  },
  'landing.hero.cta_start': {
    en: 'Try for free',
    ru: 'Попробовать бесплатно',
    cs: 'Vyzkoušet zdarma',
    pl: 'Wypróbuj za darmo',
    de: 'Kostenlos testen',
  },
  'landing.hero.cta_login': {
    en: 'Log in',
    ru: 'Войти',
    cs: 'Přihlásit se',
    pl: 'Zaloguj się',
    de: 'Anmelden',
  },
  'landing.hero.cta_app': {
    en: 'Open CRM',
    ru: 'Открыть CRM',
    cs: 'Otevřít CRM',
    pl: 'Otwórz CRM',
    de: 'CRM öffnen',
  },
  'landing.hero.preview_title': {
    en: 'Real-time schedule overview',
    ru: 'Обзор расписания в реальном времени',
    cs: 'Přehled rozvrhu v reálném čase',
    pl: 'Podgląd grafiku w czasie rzeczywistym',
    de: 'Echtzeit-Übersicht des Dienstplans',
  },
  'landing.hero.preview_slot1': {
    en: 'Hair styling & care · Anna · 10:00',
    ru: 'Стрижка и уход · Анна · 10:00',
    cs: 'Střih a péče · Anna · 10:00',
    pl: 'Strzyżenie i pielęgnacja · Anna · 10:00',
    de: 'Haarschnitt und Pflege · Anna · 10:00',
  },
  'landing.hero.preview_slot2': {
    en: 'Manicure · Elena · 11:30',
    ru: 'Маникюр · Елена · 11:30',
    cs: 'Manikúra · Elena · 11:30',
    pl: 'Manicure · Elena · 11:30',
    de: 'Maniküre · Elena · 11:30',
  },

  'landing.features.title': {
    en: 'Everything your business needs to run smoothly',
    ru: 'Всё необходимое для чёткой работы бизнеса',
    cs: 'Vše potřebné pro hladký provoz vašeho podniku',
    pl: 'Wszystko, czego potrzebuje Twoja firma do sprawnej pracy',
    de: 'Alles, was Ihr Unternehmen für einen reibungslosen Betrieb braucht',
  },
  'landing.features.subtitle': {
    en: 'Key tools for specialists, teams and owners — from salons to clinics and workshops.',
    ru: 'Ключевые инструменты для мастеров, команд и владельцев — от салонов до клиник и сервисов.',
    cs: 'Klíčové nástroje pro specialisty, týmy i majitele — od salonů po kliniky a servisy.',
    pl: 'Kluczowe narzędzia dla specjalistów, zespołów i właścicieli — od salonów po kliniki i warsztaty.',
    de: 'Wichtige Werkzeuge für Fachkräfte, Teams und Inhaber – vom Salon bis zur Klinik und Werkstatt.',
  },
  'landing.features.booking_title': {
    en: 'Direct Online Booking',
    ru: 'Прямая онлайн-запись',
    cs: 'Přímá online rezervace',
    pl: 'Bezpośrednia rezerwacja online',
    de: 'Direkte Online-Buchung',
  },
  'landing.features.booking_desc': {
    en: 'Turn on the public booking link in your business settings so clients can pick a service and a free slot.',
    ru: 'Включите публичную ссылку записи в настройках бизнеса — клиенты выберут услугу и свободное время.',
    cs: 'Zapněte veřejný rezervační odkaz v nastavení podniku, aby si klienti vybrali službu a volný termín.',
    pl: 'Włącz publiczny link do rezerwacji w ustawieniach firmy, aby klienci mogli wybrać usługę i wolny termin.',
    de: 'Aktivieren Sie in den Unternehmenseinstellungen den öffentlichen Buchungslink, damit Kunden eine Leistung und einen freien Termin wählen können.',
  },
  'landing.features.calendar_title': {
    en: 'Master Schedule Grid',
    ru: 'Журнал расписания мастеров',
    cs: 'Rozvrh a kalendář specialistů',
    pl: 'Grafik i kalendarz specjalistów',
    de: 'Dienstplan und Kalender der Mitarbeiter',
  },
  'landing.features.calendar_desc': {
    en: 'Visual day and week views showing appointments, buffers, and specialist shifts.',
    ru: 'Наглядная сетка дня и недели с визитами, перерывами и рабочими сменами специалистов.',
    cs: 'Přehledná mřížka dne a týdne s návštěvami, přestávkami a směnami specialistů.',
    pl: 'Przejrzysta siatka dnia i tygodnia z wizytami, przerwami i zmianami specjalistów.',
    de: 'Übersichtliches Tages- und Wochenraster mit Terminen, Pausen und Schichten der Mitarbeiter.',
  },
  'landing.features.clients_title': {
    en: 'Client History & Profiles',
    ru: 'Клиентская база и история',
    cs: 'Klientská databáze a historie',
    pl: 'Baza klientów i historia',
    de: 'Kundendatenbank und Verlauf',
  },
  'landing.features.clients_desc': {
    en: 'Keep complete visit history, contact preferences, loyalty balances, and service notes.',
    ru: 'Хранение истории визитов, контактных данных, баланса лояльности и персональных заметок.',
    cs: 'Ukládání historie návštěv, kontaktních údajů, věrnostního zůstatku a poznámek.',
    pl: 'Zapisywanie historii wizyt, danych kontaktowych, salda lojalnościowego i notatek.',
    de: 'Speicherung von Terminverlauf, Kontaktdaten, Treuepunktestand und Notizen.',
  },
  'landing.features.assistant_title': {
    en: 'AI Assistant Sashenka',
    ru: 'AI-ассистент Сашенька',
    cs: 'AI asistentka Saška',
    pl: 'Asystentka AI Saszeńka',
    de: 'KI-Assistentin Saschenka',
  },
  'landing.features.assistant_desc': {
    en: 'Ask questions about schedule, client history, or routine tasks with natural dialogue.',
    ru: 'Диалог на естественном языке для быстрых справок по расписанию, визитам и задачам.',
    cs: 'Přirozený dialog pro rychlé dotazy na rozvrh, návštěvy a provozní úkoly.',
    pl: 'Naturalny dialog do szybkich pytań o grafik, historię klientów i bieżące zadania.',
    de: 'Natürlicher Dialog für schnelle Fragen zu Dienstplan, Kundenverlauf und Routineaufgaben.',
  },
  'landing.features.analytics_title': {
    en: 'Actionable Analytics',
    ru: 'Понятная аналитика',
    cs: 'Přehledná analytika',
    pl: 'Przejrzysta analityka',
    de: 'Übersichtliche Analysen',
  },
  'landing.features.analytics_desc': {
    en: 'Track revenue, visit dynamics, popular services, and employee productivity.',
    ru: 'Отслеживание выручки, динамики записей, популярных услуг и загрузки сотрудников.',
    cs: 'Sledování tržeb, dynamiky návštěv, oblíbených služeb a vytížení personálu.',
    pl: 'Śledź przychody, dynamikę wizyt, popularne usługi i obłożenie pracowników.',
    de: 'Verfolgen Sie Umsatz, Terminentwicklung, beliebte Leistungen und die Auslastung der Mitarbeiter.',
  },
  'landing.features.finance_title': {
    en: 'Finance & Salary Accounting',
    ru: 'Финансы и расчёт зарплат',
    cs: 'Finance a výpočet mezd',
    pl: 'Finanse i naliczanie wynagrodzeń',
    de: 'Finanzen und Gehaltsabrechnung',
  },
  'landing.features.finance_desc': {
    en: 'Transparent expense tracking, master commission rates, and salary calculation.',
    ru: 'Учёт расходов, прозрачный расчёт комиссий мастеров и заработной платы.',
    cs: 'Evidence výdajů, transparentní výpočet provizí specialistů a mezd.',
    pl: 'Ewidencja wydatków, przejrzyste naliczanie prowizji specjalistów i wynagrodzeń.',
    de: 'Ausgabenerfassung, transparente Berechnung von Provisionen und Gehältern.',
  },

  'landing.tour.title': {
    en: 'A closer look at the actual interface',
    ru: 'Реальный интерфейс системы',
    cs: 'Skutečné rozhraní systému',
    pl: 'Rzeczywisty interfejs systemu',
    de: 'Die tatsächliche Oberfläche des Systems',
  },
  'landing.tour.subtitle': {
    en: 'Clean, focused, and responsive — built for high-speed salon operation.',
    ru: 'Лаконичный, быстрый и отзывчивый — создан для удобной повседневной работы.',
    cs: 'Jednoduchý, rychlý a responzivní — vytvořen pro pohodlnou každodenní práci.',
    pl: 'Prosty, szybki i responsywny — stworzony do wygodnej codziennej pracy.',
    de: 'Einfach, schnell und responsiv – für komfortables tägliches Arbeiten gemacht.',
  },
  'landing.tour.calendar_tab': {
    en: 'Calendar & Visits',
    ru: 'Календарь и визиты',
    cs: 'Kalendář a návštěvy',
    pl: 'Kalendarz i wizyty',
    de: 'Kalender und Termine',
  },
  'landing.tour.clients_tab': {
    en: 'Clients & Cards',
    ru: 'Клиенты и карточки',
    cs: 'Klienti a karty',
    pl: 'Klienci i karty',
    de: 'Kunden und Karteien',
  },
  'landing.tour.assistant_tab': {
    en: 'Assistant Chat',
    ru: 'Чат ассистента',
    cs: 'Chat asistentky',
    pl: 'Czat z asystentką',
    de: 'Chat mit dem Assistenten',
  },
  'landing.tour.step1_title': {
    en: 'Interactive timetable grid',
    ru: 'Интерактивная сетка расписания',
    cs: 'Interaktivní mřížka rozvrhu',
    pl: 'Interaktywna siatka grafiku',
    de: 'Interaktives Dienstplanraster',
  },
  'landing.tour.step1_desc': {
    en: 'Instant slot selection, status indicators, and drag-and-drop support.',
    ru: 'Мгновенный выбор свободного времени, статусы визитов и быстрое редактирование.',
    cs: 'Okamžitý výběr volného času, stavy návštěv a rychlá úprava.',
    pl: 'Natychmiastowy wybór wolnego czasu, statusy wizyt i szybka edycja.',
    de: 'Sofortige Auswahl freier Zeiten, Terminstatus und schnelle Bearbeitung.',
  },
  'landing.tour.step2_title': {
    en: 'Comprehensive client profiles',
    ru: 'Подробная карточка клиента',
    cs: 'Podrobná karta klienta',
    pl: 'Szczegółowa karta klienta',
    de: 'Detaillierte Kundenkartei',
  },
  'landing.tour.step2_desc': {
    en: 'Search by phone or name, review past visits, tags, and preferences.',
    ru: 'Быстрый поиск по имени или телефону, история процедур, теги и предпочтения.',
    cs: 'Rychlé hledání podle jména nebo telefonu, historie procedur a preference.',
    pl: 'Szybkie wyszukiwanie po imieniu lub telefonie, historia zabiegów i preferencje.',
    de: 'Schnelle Suche nach Name oder Telefonnummer, Behandlungsverlauf und Vorlieben.',
  },
  'landing.tour.step3_title': {
    en: 'Voice & text assistant dialogs',
    ru: 'Голосовые и текстовые диалоги',
    cs: 'Hlasové a textové dialogy s asistentem',
    pl: 'Dialogi głosowe i tekstowe z asystentem',
    de: 'Sprach- und Textdialoge mit dem Assistenten',
  },
  'landing.tour.step3_desc': {
    en: 'Get quick answers about today’s schedule without navigating multiple menus.',
    ru: 'Быстрый ответ о расписании на сегодня без долгих поисков по меню.',
    cs: 'Rychlá odpověď o rozvrhu na dnešek bez zdlouhavého hledání v menu.',
    pl: 'Szybka odpowiedź o dzisiejszym grafiku bez przeszukiwania wielu menu.',
    de: 'Schnelle Antwort zum heutigen Dienstplan, ohne lange in Menüs zu suchen.',
  },

  'landing.faq.title': {
    en: 'Frequently Asked Questions',
    ru: 'Часто задаваемые вопросы',
    cs: 'Často kladené otázky',
    pl: 'Najczęściej zadawane pytania',
    de: 'Häufig gestellte Fragen',
  },
  'landing.faq.subtitle': {
    en: 'Clear answers about start, trials, pricing, and your salon data.',
    ru: 'Ответы о начале работы, пробном периоде, тарифах и безопасности данных.',
    cs: 'Jasné odpovědi o začátku práce, zkušebním období, tarifech a bezpečnosti dat.',
    pl: 'Jasne odpowiedzi o starcie, okresie próbnym, cenniku i bezpieczeństwie danych.',
    de: 'Klare Antworten zu Einstieg, Testzeitraum, Preisen und Datensicherheit.',
  },
  'landing.faq.q1': {
    en: 'How does the free trial work?',
    ru: 'Как работает бесплатный пробный период?',
    cs: 'Jak funguje bezplatné zkušební období?',
    pl: 'Jak działa bezpłatny okres próbny?',
    de: 'Wie funktioniert der kostenlose Testzeitraum?',
  },
  'landing.faq.a1': {"en": "New salons and specialists receive 7 days of CRM and AI without a card: up to 300 visits and 50 AI requests per day.", "ru": "Новые салоны и мастера получают 7 дней CRM и ИИ без карты: до 300 визитов и 50 запросов ИИ в день.", "cs": "Nové salony a specialisté získají 7 dní CRM a AI bez karty: až 300 návštěv a 50 požadavků AI denně.", "pl": "Nowe salony i specjaliści otrzymują 7 dni CRM i AI bez karty: do 300 wizyt i 50 zapytań do AI dziennie.", "de": "Neue Salons und Fachkräfte erhalten 7 Tage CRM und KI ohne Karte: bis zu 300 Termine und 50 KI-Anfragen pro Tag."},
  'landing.faq.q2': {
    en: 'Can solo specialists use Xtrix without hiring employees?',
    ru: 'Может ли частный специалист работать без сотрудников?',
    cs: 'Může soukromý specialista pracovat bez zaměstnanců?',
    pl: 'Czy specjalista pracujący samodzielnie może korzystać z Xtrix bez pracowników?',
    de: 'Können Einzelunternehmer Xtrix ohne Mitarbeiter nutzen?',
  },
  'landing.faq.a2': {
    en: 'Yes, Xtrix is fully adapted for solo practitioners who manage their own bookings, clients, and services.',
    ru: 'Да, Xtrix полностью адаптирован для индивидуальной работы мастера со своими клиентами, услугами и расписанием.',
    cs: 'Ano, Xtrix je plně přizpůsoben pro samostatnou práci specialisty s vlastními klienty, službami a rozvrhem.',
    pl: 'Tak, Xtrix jest w pełni dostosowany do samodzielnej pracy specjalisty z własnymi klientami, usługami i grafikiem.',
    de: 'Ja, Xtrix ist voll auf die selbstständige Arbeit von Fachkräften mit eigenen Kunden, Leistungen und eigenem Dienstplan ausgelegt.',
  },
  'landing.faq.q3': {
    en: 'How are client data and privacy protected?',
    ru: 'Как защищены данные клиентов и салона?',
    cs: 'Jak jsou chráněna data klientů a salonu?',
    pl: 'Jak chronione są dane klientów i salonu?',
    de: 'Wie werden die Daten von Kunden und Salon geschützt?',
  },
  'landing.faq.a3': {"en": "Access to salon records is restricted by business and user role. Medical questionnaires are not included in the pilot.", "ru": "Доступ к записям ограничен салоном и ролью пользователя. Медицинские анкеты в пилот не входят.", "cs": "Přístup k záznamům je omezen salonem a rolí uživatele. Lékařské dotazníky nejsou součástí pilotu.", "pl": "Dostęp do zapisów jest ograniczony do salonu i roli użytkownika. Kwestionariusze medyczne nie są częścią pilotażu.", "de": "Der Zugriff auf Aufzeichnungen ist nach Salon und Benutzerrolle beschränkt. Medizinische Fragebögen sind nicht Teil der Pilotphase."},
  'landing.faq.q4': {
    en: 'What happens after the trial ends?',
    ru: 'Что происходит после завершения пробного периода?',
    cs: 'Co se stane po skončení zkušebního období?',
    pl: 'Co się stanie po zakończeniu okresu próbnego?',
    de: 'Was passiert nach Ablauf des Testzeitraums?',
  },
  'landing.faq.a4': {"en": "After the 7-day trial, you have 3 days of viewing without editing, AI or exports. Workspace data is then unavailable until a subscription is activated.", "ru": "После 7 дней пробного периода доступны ещё 3 дня просмотра без изменений, ИИ и выгрузки. Затем доступ к данным закрывается до подключения подписки.", "cs": "Po 7denním zkušebním období máte ještě 3 dny prohlížení bez úprav, AI a exportu. Poté jsou data nedostupná do aktivace předplatného.", "pl": "Po 7-dniowym okresie próbnym masz jeszcze 3 dni przeglądania bez edycji, AI i eksportu. Potem dane są niedostępne do czasu aktywacji subskrypcji.", "de": "Nach dem 7-tägigen Testzeitraum haben Sie noch 3 Tage Lesezugriff ohne Bearbeitung, KI und Export. Danach sind die Daten bis zur Aktivierung eines Abonnements nicht verfügbar."},
  'landing.faq.q5': {"en": "When can I export data?", "ru": "Когда доступна выгрузка данных?", "cs": "Kdy lze exportovat data?", "pl": "Kiedy mogę eksportować dane?", "de": "Wann kann ich Daten exportieren?"},
  'landing.faq.a5': {"en": "Exports are available while your trial or CRM subscription is active. Exports are unavailable during the three-day viewing period and after access is paused.", "ru": "Выгрузка доступна во время активного пробного периода или подписки CRM. В трёхдневном режиме просмотра и после закрытия доступа выгрузка недоступна.", "cs": "Export je dostupný během aktivního zkušebního období nebo předplatného CRM. Během tří dnů prohlížení a po pozastavení přístupu není export dostupný.", "pl": "Eksport jest dostępny w trakcie aktywnego okresu próbnego lub subskrypcji CRM. W ciągu trzech dni przeglądania i po wstrzymaniu dostępu eksport jest niedostępny.", "de": "Der Export ist während des aktiven Testzeitraums oder CRM-Abonnements verfügbar. Während der drei Tage Lesezugriff und nach der Sperrung des Zugangs ist kein Export möglich."},

  'landing.nav.features': {
    en: 'Features',
    ru: 'Возможности',
    cs: 'Funkce',
    pl: 'Funkcje',
    de: 'Funktionen',
  },
  'landing.nav.tour': {
    en: 'Interface',
    ru: 'Интерфейс',
    cs: 'Rozhraní',
    pl: 'Interfejs',
    de: 'Oberfläche',
  },
  'landing.nav.faq': {
    en: 'FAQ',
    ru: 'Вопросы',
    cs: 'Časté dotazy',
    pl: 'Częste pytania',
    de: 'FAQ',
  },
  'landing.nav.pricing': {
    en: 'Pricing',
    ru: 'Тарифы',
    cs: 'Ceník',
    pl: 'Cennik',
    de: 'Preise',
  },
  'landing.pricing.title': {
    en: 'Simple and Transparent Pricing',
    ru: 'Простые и прозрачные тарифы',
    cs: 'Jednoduchý a přehledný ceník',
    pl: 'Prosty i przejrzysty cennik',
    de: 'Einfache und transparente Preise',
  },
  'landing.pricing.subtitle': {
    en: 'Independent products for CRM and AI assistant. Pay only for what your business needs.',
    ru: 'Независимые продукты для CRM и ИИ ассистента. Выбирайте только то, что нужно вашему бизнесу.',
    cs: 'Nezávislé produkty pro CRM a AI asistentku. Plaťte jen za to, co vaše podnikání potřebuje.',
    pl: 'Niezależne produkty: CRM i asystent AI. Płać tylko za to, czego potrzebuje Twoja firma.',
    de: 'Unabhängige Produkte für CRM und KI-Assistent. Zahlen Sie nur für das, was Ihr Unternehmen braucht.',
  },
  'landing.pricing.crm_tab': {
    en: 'CRM Platform',
    ru: 'CRM система',
    cs: 'CRM platforma',
    pl: 'Platforma CRM',
    de: 'CRM-Plattform',
  },
  'landing.pricing.ai_tab': {
    en: 'AI Assistant Sasha',
    ru: 'ИИ ассистент Сашенька',
    cs: 'AI asistentka Saška',
    pl: 'Asystentka AI Saszeńka',
    de: 'KI-Assistentin Saschenka',
  },
  'landing.pricing.per_month': {
    en: '/ month',
    ru: '/ месяц',
    cs: '/ měsíc',
    pl: '/ miesiąc',
    de: '/ Monat',
  },
  'landing.pricing.choose_plan': {
    en: 'Get Started',
    ru: 'Выбрать тариф',
    cs: 'Vybrat tarif',
    pl: 'Wybierz plan',
    de: 'Tarif wählen',
  },
  'landing.pricing.draft_badge': {
    en: 'Draft (D01)',
    ru: 'Черновик (D01)',
    cs: 'Návrh (D01)',
    pl: 'Wersja robocza (D01)',
    de: 'Entwurf (D01)',
  },
  'landing.pricing.loading': {
    en: 'Loading pricing plans...',
    ru: 'Загрузка тарифов...',
    cs: 'Načítání ceníku...',
    pl: 'Wczytywanie cennika...',
    de: 'Preise werden geladen ...',
  },
  'landing.pricing.error': {
    en: 'Failed to load pricing plans',
    ru: 'Не удалось загрузить тарифы',
    cs: 'Nepodařilo se načíst ceník',
    pl: 'Nie udało się wczytać cennika',
    de: 'Preise konnten nicht geladen werden',
  },
  'landing.nav.contact': {
    en: 'Contact',
    ru: 'Контакты',
    cs: 'Kontakt',
    pl: 'Kontakt',
    de: 'Kontakt',
  },

  'landing.footer.rights': {
    en: 'All rights reserved.',
    ru: 'Все права защищены.',
    cs: 'Všechna práva vyhrazena.',
    pl: 'Wszelkie prawa zastrzeżone.',
    de: 'Alle Rechte vorbehalten.',
  },
  'landing.footer.privacy': {
    en: 'Privacy Policy',
    ru: 'Политика конфиденциальности',
    cs: 'Zásady ochrany osobních údajů',
    pl: 'Polityka prywatności',
    de: 'Datenschutzerklärung',
  },
  'landing.footer.terms': {
    en: 'Terms of Service',
    ru: 'Условия использования',
    cs: 'Obchodní podmínky',
    pl: 'Regulamin',
    de: 'Allgemeine Geschäftsbedingungen',
  },
  'landing.footer.status_preview': {
    en: 'Legal documentation preview',
    ru: 'Предварительный просмотр документов',
    cs: 'Náhled právní dokumentace',
    pl: 'Podgląd dokumentacji prawnej',
    de: 'Vorschau der Rechtsdokumente',
  },
  'landing.footer.privacy_preview': {
    en: 'Xtrix isolates salon and client records. Personal data is used only to provide booking and client management services for the relevant business.',
    ru: 'Xtrix обеспечивает изоляцию данных салонов и клиентов. Персональные данные используются исключительно для предоставления услуг бронирования и ведения клиентской базы соответствующего бизнеса.',
    cs: 'Xtrix odděluje záznamy salonů a klientů. Osobní údaje se používají výhradně k poskytování rezervací a správě klientské databáze příslušného podniku.',
    pl: 'Xtrix oddziela dane salonów i klientów. Dane osobowe są wykorzystywane wyłącznie do świadczenia usług rezerwacji i zarządzania bazą klientów danej firmy.',
    de: 'Xtrix trennt die Daten von Salons und Kunden. Personenbezogene Daten werden ausschließlich zur Bereitstellung von Buchungs- und Kundenverwaltungsdiensten für das jeweilige Unternehmen verwendet.',
  },
  'landing.footer.terms_preview': {
    en: 'Subscription terms and security rules govern use of the service. The project is under active development; business details will be published before public payments are enabled.',
    ru: 'Использование сервиса регулируется условиями подписки и правилами безопасности. Настоящий проект находится в активной разработке, коммерческие реквизиты будут опубликованы до запуска публичных платежей.',
    cs: 'Používání služby se řídí podmínkami předplatného a bezpečnostními pravidly. Projekt se aktivně vyvíjí; obchodní údaje budou zveřejněny před spuštěním veřejných plateb.',
    pl: 'Korzystanie z usługi regulują warunki subskrypcji i zasady bezpieczeństwa. Projekt jest aktywnie rozwijany; dane firmy zostaną opublikowane przed uruchomieniem płatności publicznych.',
    de: 'Die Nutzung des Dienstes richtet sich nach den Abonnementbedingungen und Sicherheitsregeln. Das Projekt wird aktiv weiterentwickelt; die Unternehmensangaben werden vor Freischaltung öffentlicher Zahlungen veröffentlicht.',
  },
  'landing.footer.contact_support': {
    en: 'Support & Questions',
    ru: 'Поддержка и вопросы',
    cs: 'Podpora a dotazy',
    pl: 'Wsparcie i pytania',
    de: 'Support und Fragen',
  },

  'notfound.title': {
    en: 'Page not found',
    ru: 'Страница не найдена',
    cs: 'Stránka nebyla nalezena',
    pl: 'Nie znaleziono strony',
    de: 'Seite nicht gefunden',
  },
  'notfound.subtitle': {
    en: 'The requested page does not exist or has been moved.',
    ru: 'Запрошенная страница не существует или была перемещена.',
    cs: 'Požadovaná stránka neexistuje nebo byla přesunuta.',
    pl: 'Żądana strona nie istnieje lub została przeniesiona.',
    de: 'Die angeforderte Seite existiert nicht oder wurde verschoben.',
  },
  'notfound.to_home': {
    en: 'Go to Homepage',
    ru: 'На главную страницу',
    cs: 'Na hlavní stránku',
    pl: 'Przejdź do strony głównej',
    de: 'Zur Startseite',
  },
  'notfound.to_app': {
    en: 'Go to CRM Workspace',
    ru: 'В рабочее пространство CRM',
    cs: 'Do pracovního prostoru CRM',
    pl: 'Przejdź do przestrzeni roboczej CRM',
    de: 'Zum CRM-Arbeitsbereich',
  },
  'onboarding.welcome.ownerTitle': { en: 'Welcome to Xtrix', ru: 'Добро пожаловать в Xtrix', cs: 'Vítejte v Xtrixu', pl: 'Witamy w Xtrix', de: 'Willkommen bei Xtrix' },
  'onboarding.welcome.ownerBody': { en: 'Create your business, add the first service and set working hours. You can stop and continue later.', ru: 'Создайте бизнес, добавьте первую услугу и настройте рабочие часы. Можно остановиться и продолжить позже.', cs: 'Vytvořte firmu, přidejte první službu a nastavte pracovní hodiny. Můžete přestat a pokračovat později.', pl: 'Utwórz firmę, dodaj pierwszą usługę i ustaw godziny pracy. Możesz przerwać i wrócić do tego później.', de: 'Legen Sie Ihr Unternehmen an, fügen Sie die erste Leistung hinzu und stellen Sie die Arbeitszeiten ein. Sie können unterbrechen und später fortfahren.' },
  'onboarding.welcome.ownerContinueBody': { en: 'Your business is set up. A few setup steps are left, pick up where you stopped.', ru: 'Бизнес уже создан. Осталось несколько шагов настройки, продолжите с того места, где остановились.', cs: 'Firma je založená. Zbývá pár kroků nastavení, pokračujte tam, kde jste skončili.', pl: 'Firma jest już założona. Zostało kilka kroków konfiguracji — kontynuuj tam, gdzie skończyłeś.', de: 'Ihr Unternehmen ist eingerichtet. Es fehlen noch einige Schritte – machen Sie dort weiter, wo Sie aufgehört haben.' },
  'onboarding.welcome.soloTitle': { en: 'Welcome to Xtrix', ru: 'Добро пожаловать в Xtrix', cs: 'Vítejte v Xtrixu', pl: 'Witamy w Xtrix', de: 'Willkommen bei Xtrix' },
  'onboarding.welcome.soloBody': { en: 'Start with the first service. The workspace is already yours — no employee needed.', ru: 'Начните с первой услуги. Рабочее пространство уже ваше — сотрудник не обязателен.', cs: 'Začněte první službou. Pracovní prostor je váš — zaměstnanec není potřeba.', pl: 'Zacznij od pierwszej usługi. Przestrzeń robocza jest już Twoja — nie potrzebujesz pracownika.', de: 'Beginnen Sie mit der ersten Leistung. Der Arbeitsbereich gehört bereits Ihnen – Sie brauchen keinen Mitarbeiter.' },
  'onboarding.welcome.staffTitle': { en: 'Welcome to the team workspace', ru: 'Добро пожаловать в рабочее пространство команды', cs: 'Vítejte v týmovém pracovním prostoru', pl: 'Witamy w przestrzeni roboczej zespołu', de: 'Willkommen im Arbeitsbereich des Teams' },
  'onboarding.welcome.staffBody': { en: 'The owner has set up the business. Here you will find visits, clients and your schedule.', ru: 'Владелец уже настроил бизнес. Здесь будут визиты, клиенты и ваше расписание.', cs: 'Majitel už firmu nastavil. Najdete zde návštěvy, klienty a svůj rozvrh.', pl: 'Właściciel już skonfigurował firmę. Znajdziesz tu wizyty, klientów i swój grafik.', de: 'Der Inhaber hat das Unternehmen bereits eingerichtet. Hier finden Sie Termine, Kunden und Ihren Dienstplan.' },
  'onboarding.welcome.start': { en: 'Start setup', ru: 'Начать настройку', cs: 'Začít nastavení', pl: 'Rozpocznij konfigurację', de: 'Einrichtung starten' },
  'onboarding.welcome.open': { en: 'Open workspace', ru: 'Открыть рабочее пространство', cs: 'Otevřít pracovní prostor', pl: 'Otwórz przestrzeń roboczą', de: 'Arbeitsbereich öffnen' },
  'onboarding.welcome.later': { en: 'Maybe later', ru: 'Позже', cs: 'Později', pl: 'Później', de: 'Später' },
  'onboarding.checklist.expand': { en: 'Show all steps', ru: 'Все шаги настройки', cs: 'Zobrazit všechny kroky', pl: 'Pokaż wszystkie kroki', de: 'Alle Schritte anzeigen' },
  'onboarding.checklist.collapse': { en: 'Collapse steps', ru: 'Свернуть шаги', cs: 'Sbalit kroky', pl: 'Zwiń kroki', de: 'Schritte einklappen' },
  'onboarding.checklist.title': { en: 'Getting started', ru: 'С чего начать', cs: 'Jak začít', pl: 'Jak zacząć', de: 'Erste Schritte' },
  'onboarding.checklist.description': { en: 'Hide them any time and bring them back in {settings}.', ru: 'Шаги можно скрыть и вернуть в {settings}.', cs: 'Kroky můžete skrýt a vrátit je v {settings}.', pl: 'Możesz je ukryć w dowolnej chwili i przywrócić w sekcji {settings}.', de: 'Sie können sie jederzeit ausblenden und unter {settings} wieder einblenden.' },
  'onboarding.checklist.settingsLink': { en: 'Settings', ru: 'настройках', cs: 'Nastavení', pl: 'Ustawienia', de: 'Einstellungen' },
  'onboarding.checklist.progressLabel': { en: 'Completed', ru: 'Выполнено', cs: 'Hotovo', pl: 'Ukończono', de: 'Erledigt' },
  'onboarding.checklist.hide': { en: 'Hide checklist', ru: 'Скрыть список', cs: 'Skrýt seznam', pl: 'Ukryj listę', de: 'Liste ausblenden' },
  'onboarding.checklist.locked': { en: 'Available in an upcoming release', ru: 'Появится в ближайшем обновлении', cs: 'Bude v některé z příštích aktualizací', pl: 'Dostępne w jednej z kolejnych aktualizacji', de: 'In einem der nächsten Updates verfügbar' },
  'onboarding.checklist.done': { en: 'Done', ru: 'Готово', cs: 'Hotovo', pl: 'Gotowe', de: 'Erledigt' },
  'onboarding.checklist.next': { en: 'Next step', ru: 'Следующий шаг', cs: 'Další krok', pl: 'Następny krok', de: 'Nächster Schritt' },
  'onboarding.checklist.allDone': { en: 'Setup is complete', ru: 'Настройка завершена', cs: 'Nastavení je hotové', pl: 'Konfiguracja zakończona', de: 'Einrichtung abgeschlossen' },
  'onboarding.step.business.title': { en: 'Create your business', ru: 'Создайте бизнес', cs: 'Vytvořte firmu', pl: 'Utwórz firmę', de: 'Unternehmen anlegen' },
  'onboarding.step.business.body': { en: 'Name, currency and contacts — used on documents and on the booking page.', ru: 'Название, валюта и контакты — для документов и страницы записи.', cs: 'Název, měna a kontakty — pro dokumenty a rezervační stránku.', pl: 'Nazwa, waluta i kontakty — do dokumentów i strony rezerwacji.', de: 'Name, Währung und Kontaktdaten – für Dokumente und die Buchungsseite.' },
  'onboarding.step.business.cta': { en: 'Create business', ru: 'Создать бизнес', cs: 'Vytvořit firmu', pl: 'Utwórz firmę', de: 'Unternehmen anlegen' },
  'onboarding.step.service.title': { en: 'Add your first service', ru: 'Добавьте первую услугу', cs: 'Přidejte první službu', pl: 'Dodaj pierwszą usługę', de: 'Erste Leistung hinzufügen' },
  'onboarding.step.service.body': { en: 'Price and duration are shown to clients before booking.', ru: 'Цену и длительность клиент видит до записи.', cs: 'Cenu a délku klient uvidí před rezervací.', pl: 'Cenę i czas trwania klient zobaczy przed rezerwacją.', de: 'Preis und Dauer sieht der Kunde vor der Buchung.' },
  'onboarding.step.service.cta': { en: 'Add service', ru: 'Добавить услугу', cs: 'Přidat službu', pl: 'Dodaj usługę', de: 'Leistung hinzufügen' },
  'onboarding.step.staff.title': { en: 'Add your team', ru: 'Добавьте команду', cs: 'Přidejte tým', pl: 'Dodaj zespół', de: 'Team hinzufügen' },
  'onboarding.step.staff.body': { en: 'Invite a master, or keep the service assigned to you and work on your own.', ru: 'Добавьте мастера или оставьте услугу на себе и работайте сами.', cs: 'Přidejte specialistu, nebo si službu nechte a pracujte sami.', pl: 'Dodaj specjalistę albo zostaw usługę dla siebie i pracuj samodzielnie.', de: 'Fügen Sie einen Mitarbeiter hinzu oder behalten Sie die Leistung für sich und arbeiten Sie allein.' },
  'onboarding.step.staff.cta': { en: 'Add master', ru: 'Добавить мастера', cs: 'Přidat specialistu', pl: 'Dodaj specjalistę', de: 'Mitarbeiter hinzufügen' },
  'onboarding.step.staff.soloTitle': { en: 'I work alone', ru: 'Работаю сам', cs: 'Pracuji sám', pl: 'Pracuję sam', de: 'Ich arbeite allein' },
  'onboarding.step.staff.workAlone': { en: 'I work alone', ru: 'Работаю сам', cs: 'Pracuji sám', pl: 'Pracuję sam', de: 'Ich arbeite allein' },
  'onboarding.step.schedule.title': { en: 'Set working hours', ru: 'Настройте рабочие часы', cs: 'Nastavte pracovní hodiny', pl: 'Ustaw godziny pracy', de: 'Arbeitszeiten festlegen' },
  'onboarding.step.schedule.body': { en: 'Clients only see slots inside your working hours.', ru: 'Клиенты видят только окна внутри вашего графика.', cs: 'Klienti vidí jen termíny v rámci vašich hodin.', pl: 'Klienci widzą tylko terminy w ramach Twoich godzin pracy.', de: 'Kunden sehen nur Termine innerhalb Ihrer Arbeitszeiten.' },
  'onboarding.step.schedule.cta': { en: 'Set schedule', ru: 'Настроить график', cs: 'Nastavit rozvrh', pl: 'Ustaw grafik', de: 'Dienstplan festlegen' },
  'onboarding.step.booking.title': { en: 'Turn on online booking', ru: 'Включите онлайн-запись', cs: 'Zapněte online rezervace', pl: 'Włącz rezerwacje online', de: 'Online-Buchung aktivieren' },
  'onboarding.step.booking.body': { en: 'Share your link and let clients book a free slot themselves.', ru: 'Поделитесь ссылкой — клиенты сами выберут свободное время.', cs: 'Sdílejte odkaz a klienti si sami vyberou volný termín.', pl: 'Udostępnij link, a klienci sami wybiorą wolny termin.', de: 'Teilen Sie den Link, und Kunden wählen selbst einen freien Termin.' },
  'onboarding.step.booking.cta': { en: 'Set up booking', ru: 'Настроить запись', cs: 'Nastavit rezervace', pl: 'Skonfiguruj rezerwacje', de: 'Buchung einrichten' },
  'onboarding.step.cancel': { en: 'Cancel', ru: 'Отмена', cs: 'Zrušit', pl: 'Anuluj', de: 'Abbrechen' },
  'onboarding.hint.clients.title': { en: 'Start with your first client', ru: 'Начните с первого клиента', cs: 'Začněte prvním klientem', pl: 'Zacznij od pierwszego klienta', de: 'Beginnen Sie mit Ihrem ersten Kunden' },
  'onboarding.hint.clients.body': { en: 'A client card keeps contacts, visits and notes in one place.', ru: 'Карточка клиента хранит контакты, визиты и заметки вместе.', cs: 'Karta klienta drží kontakty, návštěvy a poznámky na jednom místě.', pl: 'Karta klienta przechowuje kontakty, wizyty i notatki w jednym miejscu.', de: 'Die Kundenkartei bündelt Kontaktdaten, Termine und Notizen an einem Ort.' },
  'onboarding.hint.clients.cta': { en: 'Add client', ru: 'Добавить клиента', cs: 'Přidat klienta', pl: 'Dodaj klienta', de: 'Kunde hinzufügen' },
  'onboarding.hint.services.title': { en: 'Add your first service', ru: 'Добавьте первую услугу', cs: 'Přidejte první službu', pl: 'Dodaj pierwszą usługę', de: 'Erste Leistung hinzufügen' },
  'onboarding.hint.services.body': { en: 'Name, price and duration — clients see them before booking.', ru: 'Название, цена и длительность — клиент видит их до записи.', cs: 'Název, cena a délka — klient je uvidí před rezervací.', pl: 'Nazwa, cena i czas trwania — klient zobaczy je przed rezerwacją.', de: 'Name, Preis und Dauer – der Kunde sieht sie vor der Buchung.' },
  'onboarding.hint.services.cta': { en: 'Add service', ru: 'Добавить услугу', cs: 'Přidat službu', pl: 'Dodaj usługę', de: 'Leistung hinzufügen' },
  'onboarding.hint.calendar.title': { en: 'No visits yet', ru: 'Визитов пока нет', cs: 'Zatím žádné návštěvy', pl: 'Brak wizyt', de: 'Noch keine Termine' },
  'onboarding.hint.calendar.body': { en: 'Create a visit to see it on the calendar.', ru: 'Создайте визит, чтобы он появился в календаре.', cs: 'Vytvořte návštěvu, aby se objevila v kalendáři.', pl: 'Utwórz wizytę, aby pojawiła się w kalendarzu.', de: 'Legen Sie einen Termin an, damit er im Kalender erscheint.' },
  'onboarding.hint.calendar.cta': { en: 'Create visit', ru: 'Создать визит', cs: 'Vytvořit návštěvu', pl: 'Utwórz wizytę', de: 'Termin anlegen' },
  'onboarding.hint.dismiss': { en: 'Dismiss', ru: 'Скрыть', cs: 'Skrýt', pl: 'Ukryj', de: 'Ausblenden' },
  'onboarding.tour.title': { en: 'Quick tour', ru: 'Короткий тур', cs: 'Krátká prohlídka', pl: 'Krótki przewodnik', de: 'Kurze Tour' },
  'onboarding.tour.dashboard': { en: 'Dashboard shows revenue, visits and clients at a glance.', ru: 'Панель показывает выручку, визиты и клиентов.', cs: 'Nástěnka ukazuje tržby, návštěvy a klienty.', pl: 'Pulpit pokazuje przychody, wizyty i klientów w skrócie.', de: 'Das Dashboard zeigt Umsatz, Termine und Kunden auf einen Blick.' },
  'onboarding.tour.clients': { en: 'Clients keeps cards and visit history.', ru: 'Клиенты — карточки и история визитов.', cs: 'Klienti — karty a historie návštěv.', pl: 'Klienci — karty i historia wizyt.', de: 'Kunden – Karteien und Terminverlauf.' },
  'onboarding.tour.calendar': { en: 'Calendar is your working day.', ru: 'Календарь — ваш рабочий день.', cs: 'Kalendář je váš pracovní den.', pl: 'Kalendarz to Twój dzień pracy.', de: 'Der Kalender ist Ihr Arbeitstag.' },
  'onboarding.tour.dashboardBody': { en: 'The dashboard shows the state of the business at a glance.', ru: 'На дашборде видно состояние бизнеса с первого взгляда.', cs: 'Na přehledu vidíte stav firmy na první pohled.', pl: 'Na pulpicie od razu widać stan firmy.', de: 'Im Dashboard sehen Sie den Stand des Unternehmens auf einen Blick.' },
  'onboarding.tour.clientsBody': { en: 'Client cards keep contacts, visits and notes in one place.', ru: 'Карточки клиентов хранят контакты, визиты и заметки вместе.', cs: 'Karty klientů drží kontakty, návštěvy a poznámky na jednom místě.', pl: 'Karty klientów przechowują kontakty, wizyty i notatki w jednym miejscu.', de: 'Kundenkarteien bündeln Kontaktdaten, Termine und Notizen an einem Ort.' },
  'onboarding.tour.calendarBody': { en: 'The calendar shows visits by day and by master.', ru: 'Календарь показывает визиты по дням и мастерам.', cs: 'Kalendář ukazuje návštěvy podle dnů a specialistů.', pl: 'Kalendarz pokazuje wizyty według dni i specjalistów.', de: 'Der Kalender zeigt die Termine nach Tagen und Mitarbeitern.' },
  'onboarding.tour.assistantBody': { en: 'Sashka helps with plans and everyday questions.', ru: 'Сашенька помогает с планами и повседневными вопросами.', cs: 'Saška pomáhá s plány a každodenními otázkami.', pl: 'Saszeńka pomaga w planowaniu i codziennych pytaniach.', de: 'Saschenka hilft bei der Planung und bei alltäglichen Fragen.' },
  'onboarding.tour.assistant': { en: 'The assistant plans visits and other actions from plain words.', ru: 'Ассистент планирует визиты и другие действия по тексту.', cs: 'Asistent naplánuje návštěvy a další akce z běžného textu.', pl: 'Asystent planuje wizyty i inne działania na podstawie zwykłego tekstu.', de: 'Der Assistent plant Termine und weitere Aktionen anhand von einfachem Text.' },
  'onboarding.tour.next': { en: 'Next', ru: 'Дальше', cs: 'Další', pl: 'Dalej', de: 'Weiter' },
  'onboarding.tour.back': { en: 'Back', ru: 'Назад', cs: 'Zpět', pl: 'Wstecz', de: 'Zurück' },
  'onboarding.tour.skip': { en: 'Skip', ru: 'Пропустить', cs: 'Přeskočit', pl: 'Pomiń', de: 'Überspringen' },
  'onboarding.tour.done': { en: 'Got it', ru: 'Понятно', cs: 'Rozumím', pl: 'Rozumiem', de: 'Verstanden' },
  'onboarding.settings.title': { en: 'Hints and tour', ru: 'Подсказки и тур', cs: 'Tipy a prohlídka', pl: 'Wskazówki i przewodnik', de: 'Tipps und Tour' },
  'onboarding.settings.description': { en: 'Show the first-run checklist and the navigation tour again. Business data is not changed.', ru: 'Снова показать чек-лист первого входа и тур по навигации. Данные бизнеса не меняются.', cs: 'Znovu zobrazit úvodní seznam a prohlídku navigace. Data firmy se nemění.', pl: 'Pokaż ponownie początkową listę kroków i przewodnik po nawigacji. Dane firmy nie zostaną zmienione.', de: 'Die Einstiegsliste und die Navigationstour erneut anzeigen. Unternehmensdaten werden nicht geändert.' },
  'onboarding.settings.showTour': { en: 'Show tour again', ru: 'Показать тур снова', cs: 'Zobrazit prohlídku znovu', pl: 'Pokaż przewodnik ponownie', de: 'Tour erneut anzeigen' },
  'onboarding.settings.showChecklist': { en: 'Show checklist again', ru: 'Показать чек-лист снова', cs: 'Zobrazit seznam znovu', pl: 'Pokaż listę ponownie', de: 'Liste erneut anzeigen' },
  'onboarding.settings.saved': { en: 'Updated', ru: 'Обновлено', cs: 'Aktualizováno', pl: 'Zaktualizowano', de: 'Aktualisiert' },
  'onboarding.settings.saveError': { en: 'Failed to update settings', ru: 'Не удалось обновить настройки', cs: 'Nastavení se nepodařilo aktualizovat', pl: 'Nie udało się zaktualizować ustawień', de: 'Einstellungen konnten nicht aktualisiert werden' },
  'onboarding.error.save': { en: 'Could not save the choice. Try again.', ru: 'Не удалось сохранить выбор. Попробуйте ещё раз.', cs: 'Volbu se nepodařilo uložit. Zkuste to znovu.', pl: 'Nie udało się zapisać wyboru. Spróbuj ponownie.', de: 'Die Auswahl konnte nicht gespeichert werden. Bitte versuchen Sie es erneut.' },

  'nav.schedule': { en: 'Schedule', ru: 'График', cs: 'Rozvrh', pl: 'Grafik', de: 'Dienstplan' },
  'schedule.title': { en: 'Work schedule', ru: 'График работы', cs: 'Pracovní rozvrh', pl: 'Grafik pracy', de: 'Arbeitszeitplan' },
  'schedule.subtitle': { en: 'Weekly hours, days off and booking rules for each master.', ru: 'Недельные часы, выходные и правила записи для каждого мастера.', cs: 'Týdenní hodiny, volné dny a pravidla rezervace pro každého specialistu.', pl: 'Godziny tygodniowe, dni wolne i zasady rezerwacji dla każdego specjalisty.', de: 'Wochenzeiten, freie Tage und Buchungsregeln für jeden Mitarbeiter.' },
  'schedule.noAccess': { en: 'Only the owner or a master can manage work schedules.', ru: 'Графиком могут управлять только владелец или мастер.', cs: 'Rozvrh mohou spravovat pouze majitel nebo specialista.', pl: 'Grafikami pracy może zarządzać tylko właściciel lub specjalista.', de: 'Arbeitszeitpläne können nur vom Inhaber oder von einem Mitarbeiter verwaltet werden.' },
  'schedule.specialist': { en: 'Master', ru: 'Мастер', cs: 'Specialista', pl: 'Specjalista', de: 'Mitarbeiter' },
  'schedule.timezone': { en: 'Time zone', ru: 'Часовой пояс', cs: 'Časové pásmo', pl: 'Strefa czasowa', de: 'Zeitzone' },
  'schedule.tab.weekly': { en: 'Weekly hours', ru: 'Недельные часы', cs: 'Týdenní hodiny', pl: 'Godziny tygodniowe', de: 'Wochenzeiten' },
  'schedule.tab.exceptions': { en: 'Days off and blocks', ru: 'Выходные и блоки', cs: 'Volné dny a blokace', pl: 'Dni wolne i blokady', de: 'Freie Tage und Sperrzeiten' },
  'schedule.tab.rules': { en: 'Booking rules', ru: 'Правила записи', cs: 'Pravidla rezervace', pl: 'Zasady rezerwacji', de: 'Buchungsregeln' },
  'schedule.weekly.hint': { en: 'Add one or more working windows per day. Times are shown in the business time zone.', ru: 'Добавьте одно или несколько рабочих окон на день. Время показано в часовом поясе бизнеса.', cs: 'Přidejte jedno nebo více pracovních oken na den. Časy jsou v časovém pásmu firmy.', pl: 'Dodaj jedno lub kilka okien pracy na dzień. Godziny są podane w strefie czasowej firmy.', de: 'Fügen Sie pro Tag ein oder mehrere Arbeitsfenster hinzu. Die Zeiten gelten in der Zeitzone des Unternehmens.' },
  'schedule.weekday.mon': { en: 'Monday', ru: 'Понедельник', cs: 'Pondělí', pl: 'Poniedziałek', de: 'Montag' },
  'schedule.weekday.tue': { en: 'Tuesday', ru: 'Вторник', cs: 'Úterý', pl: 'Wtorek', de: 'Dienstag' },
  'schedule.weekday.wed': { en: 'Wednesday', ru: 'Среда', cs: 'Středa', pl: 'Środa', de: 'Mittwoch' },
  'schedule.weekday.thu': { en: 'Thursday', ru: 'Четверг', cs: 'Čtvrtek', pl: 'Czwartek', de: 'Donnerstag' },
  'schedule.weekday.fri': { en: 'Friday', ru: 'Пятница', cs: 'Pátek', pl: 'Piątek', de: 'Freitag' },
  'schedule.weekday.sat': { en: 'Saturday', ru: 'Суббота', cs: 'Sobota', pl: 'Sobota', de: 'Samstag' },
  'schedule.weekday.sun': { en: 'Sunday', ru: 'Воскресенье', cs: 'Neděle', pl: 'Niedziela', de: 'Sonntag' },
  'schedule.dayOff': { en: 'Day off', ru: 'Выходной', cs: 'Volno', pl: 'Dzień wolny', de: 'Frei' },
  "schedule.copyDayOpen": {"en": "Copy to…", "ru": "Копировать на…", "cs": "Kopírovat na…", "pl": "Kopiuj na…", "de": "Kopieren nach…"},
  "schedule.copyDayTo": {"en": "Copy {day} to", "ru": "Копировать {day} на", "cs": "Kopírovat {day} na", "pl": "Kopiuj {day} na", "de": "{day} kopieren nach"},
  "schedule.copyWeekdays": {"en": "Weekdays", "ru": "Будни", "cs": "Pracovní dny", "pl": "Dni robocze", "de": "Werktage"},
  "schedule.copyAllDays": {"en": "All days", "ru": "Все дни", "cs": "Všechny dny", "pl": "Wszystkie dni", "de": "Alle Tage"},
  "schedule.copyDayHint": {"en": "Copying replaces the hours of the chosen days.", "ru": "Копирование заменяет часы выбранных дней.", "cs": "Kopírování nahradí hodiny vybraných dnů.", "pl": "Kopiowanie zastępuje godziny wybranych dni.", "de": "Das Kopieren ersetzt die Zeiten der gewählten Tage."},
  "schedule.copy": {"en": "Copy", "ru": "Копировать", "cs": "Kopírovat", "pl": "Kopiuj", "de": "Kopieren"},
  "schedule.copyWeekOpen": {"en": "Copy the week to masters…", "ru": "Копировать неделю мастерам…", "cs": "Kopírovat týden dalším…", "pl": "Kopiuj tydzień innym…", "de": "Woche an andere kopieren…"},
  "schedule.copyWeekTo": {"en": "Copy this week to", "ru": "Копировать эту неделю", "cs": "Kopírovat tento týden pro", "pl": "Kopiuj ten tydzień dla", "de": "Diese Woche kopieren für"},
  "schedule.copyWeekHint": {"en": "Replaces the whole week of the chosen masters; days off are copied too.", "ru": "Заменяет всю неделю выбранных мастеров, выходные тоже копируются.", "cs": "Nahradí celý týden vybraných; volné dny se kopírují také.", "pl": "Zastępuje cały tydzień wybranych osób; dni wolne też są kopiowane.", "de": "Ersetzt die ganze Woche der Gewählten; freie Tage werden mitkopiert."},
  "schedule.copyWeek": {"en": "Copy the week", "ru": "Копировать неделю", "cs": "Kopírovat týden", "pl": "Kopiuj tydzień", "de": "Woche kopieren"},
  "schedule.copied": {"en": "Hours copied.", "ru": "Часы скопированы.", "cs": "Hodiny zkopírovány.", "pl": "Godziny skopiowane.", "de": "Zeiten kopiert."},
  'schedule.addWindow': { en: 'Add hours', ru: 'Добавить часы', cs: 'Přidat hodiny', pl: 'Dodaj godziny', de: 'Zeiten hinzufügen' },
  'schedule.start': { en: 'Start', ru: 'Начало', cs: 'Začátek', pl: 'Początek', de: 'Beginn' },
  'schedule.end': { en: 'End', ru: 'Конец', cs: 'Konec', pl: 'Koniec', de: 'Ende' },
  'schedule.reason': { en: 'Note', ru: 'Заметка', cs: 'Poznámka', pl: 'Notatka', de: 'Notiz' },
  'schedule.reasonPlaceholder': { en: 'e.g. vacation', ru: 'например, отпуск', cs: 'např. dovolená', pl: 'np. urlop', de: 'z. B. Urlaub' },
  'schedule.confirmDelete': { en: 'Confirm delete', ru: 'Подтвердить удаление', cs: 'Potvrdit smazání', pl: 'Potwierdź usunięcie', de: 'Löschen bestätigen' },
  'schedule.error.nonexistentTime': { en: 'This time does not exist in the business time zone because the clocks change. Choose another time.', ru: 'Такого времени нет в часовом поясе бизнеса из-за перевода часов. Выберите другое время.', cs: 'Tento čas v časovém pásmu firmy kvůli změně času neexistuje. Vyberte jiný čas.', pl: 'Ta godzina nie istnieje w strefie czasowej firmy z powodu zmiany czasu. Wybierz inną godzinę.', de: 'Diese Uhrzeit existiert in der Zeitzone des Unternehmens wegen der Zeitumstellung nicht. Wählen Sie eine andere Uhrzeit.' },
  'schedule.error.timeRange': { en: 'The end must be at least an hour after the start.', ru: 'Конец должен быть минимум на час позже начала.', cs: 'Konec musí být alespoň o hodinu po začátku.', pl: 'Koniec musi być co najmniej godzinę po początku.', de: 'Das Ende muss mindestens eine Stunde nach dem Beginn liegen.' },
  'schedule.error.bufferRange': { en: 'Buffers must be whole minutes from 0 to 1440.', ru: 'Буферы — целые минуты от 0 до 1440.', cs: 'Časové rezervy jsou celé minuty od 0 do 1440.', pl: 'Bufory muszą być pełnymi minutami od 0 do 1440.', de: 'Pufferzeiten müssen ganze Minuten von 0 bis 1440 sein.' },
  'schedule.error.horizonRange': { en: 'The horizon must be from 1 to 365 days.', ru: 'Горизонт должен быть от 1 до 365 дней.', cs: 'Horizont musí být 1 až 365 dní.', pl: 'Horyzont musi wynosić od 1 do 365 dni.', de: 'Der Zeitraum muss zwischen 1 und 365 Tagen liegen.' },
  'schedule.error.leadRange': { en: 'Lead time must be from 0 to 10080 minutes.', ru: 'Время до записи должно быть от 0 до 10080 минут.', cs: 'Čas před rezervací musí být 0 až 10080 minut.', pl: 'Czas wyprzedzenia musi wynosić od 0 do 10080 minut.', de: 'Die Vorlaufzeit muss zwischen 0 und 10080 Minuten liegen.' },
  'schedule.error.cancelWindowRange': { en: 'The cancel window must be from 0 to 336 hours.', ru: 'Окно отмены — от 0 до 336 часов.', cs: 'Okno pro zrušení musí být 0 až 336 hodin.', pl: 'Okno anulowania musi wynosić od 0 do 336 godzin.', de: 'Das Stornofenster muss zwischen 0 und 336 Stunden liegen.' },
  'schedule.error.save': { en: 'Could not save the changes. Try again.', ru: 'Не удалось сохранить изменения. Попробуйте ещё раз.', cs: 'Změny se nepodařilo uložit. Zkuste to znovu.', pl: 'Nie udało się zapisać zmian. Spróbuj ponownie.', de: 'Die Änderungen konnten nicht gespeichert werden. Bitte versuchen Sie es erneut.' },
  'schedule.error.load': { en: 'Could not load the schedule.', ru: 'Не удалось загрузить график.', cs: 'Rozvrh se nepodařilo načíst.', pl: 'Nie udało się wczytać grafiku.', de: 'Der Dienstplan konnte nicht geladen werden.' },
  'schedule.exceptions.hint': { en: 'A day off or custom hours replace the weekly schedule for that date only.', ru: 'Выходной или свои часы заменяют недельный график только на эту дату.', cs: 'Volno nebo vlastní hodiny nahradí týdenní rozvrh pouze pro dané datum.', pl: 'Dzień wolny lub własne godziny zastępują grafik tygodniowy tylko dla danej daty.', de: 'Ein freier Tag oder eigene Zeiten ersetzen den Wochenplan nur für das jeweilige Datum.' },
  'schedule.exceptions.title': { en: 'Days off and vacations', ru: 'Выходные и отпуска', cs: 'Volné dny a dovolené', pl: 'Dni wolne i urlopy', de: 'Freie Tage und Urlaub' },
  'schedule.exceptions.closed': { en: 'Close the whole day or set special working hours for one date.', ru: 'Закройте весь день или задайте особые часы на одну дату.', cs: 'Zavřete celý den nebo nastavte zvláštní hodiny pro jedno datum.', pl: 'Zamknij cały dzień lub ustaw specjalne godziny na jedną datę.', de: 'Schließen Sie den ganzen Tag oder legen Sie für ein Datum besondere Zeiten fest.' },
  'schedule.exceptions.closedLabel': { en: 'Closed all day', ru: 'Закрыто весь день', cs: 'Zavřeno celý den', pl: 'Zamknięte przez cały dzień', de: 'Ganztägig geschlossen' },
  'schedule.exceptions.day': { en: 'Date', ru: 'Дата', cs: 'Datum', pl: 'Data', de: 'Datum' },
  'schedule.exceptions.add': { en: 'Add day off', ru: 'Добавить выходной', cs: 'Přidat volný den', pl: 'Dodaj dzień wolny', de: 'Freien Tag hinzufügen' },
  'schedule.exceptions.update': { en: 'Save day', ru: 'Сохранить день', cs: 'Uložit den', pl: 'Zapisz dzień', de: 'Tag speichern' },
  'schedule.exceptions.empty': { en: 'No exceptions yet.', ru: 'Исключений пока нет.', cs: 'Zatím žádné výjimky.', pl: 'Brak wyjątków.', de: 'Noch keine Ausnahmen.' },
  'schedule.blocks.title': { en: 'Breaks and personal blocks', ru: 'Перерывы и личные блоки', cs: 'Přestávky a osobní blokace', pl: 'Przerwy i blokady osobiste', de: 'Pausen und persönliche Sperrzeiten' },
  'schedule.blocks.hint': { en: 'Lunch, a doctor or anything else that must stay free. Times are converted from the business time zone.', ru: 'Обед, врач или другое личное время. Время пересчитывается из часового пояса бизнеса.', cs: 'Oběd, lékař nebo jiný osobní čas. Časy se převádějí z časového pásma firmy.', pl: 'Lunch, lekarz lub inny czas, który musi pozostać wolny. Godziny są przeliczane ze strefy czasowej firmy.', de: 'Mittagspause, Arzttermin oder anderes, das frei bleiben muss. Die Zeiten werden aus der Zeitzone des Unternehmens umgerechnet.' },
  'schedule.blocks.add': { en: 'Add block', ru: 'Добавить блок', cs: 'Přidat blokaci', pl: 'Dodaj blokadę', de: 'Sperrzeit hinzufügen' },
  'schedule.blocks.empty': { en: 'No blocks yet.', ru: 'Блоков пока нет.', cs: 'Zatím žádné blokace.', pl: 'Brak blokad.', de: 'Noch keine Sperrzeiten.' },
  'schedule.rules.title': { en: 'Booking rules', ru: 'Правила записи', cs: 'Pravidla rezervace', pl: 'Zasady rezerwacji', de: 'Buchungsregeln' },
  'schedule.rules.hint': { en: 'These rules only change online booking. Work windows, days off and existing visits stay as they are.', ru: 'Эти правила меняют только онлайн-запись. Рабочие окна, выходные и существующие визиты не меняются.', cs: 'Tato pravidla mění pouze online rezervace. Pracovní okna, volné dny a existující návštěvy zůstávají.', pl: 'Te zasady zmieniają tylko rezerwacje online. Okna pracy, dni wolne i istniejące wizyty pozostają bez zmian.', de: 'Diese Regeln betreffen nur die Online-Buchung. Arbeitsfenster, freie Tage und bestehende Termine bleiben unverändert.' },
  'schedule.rules.noBusiness': { en: 'Create a business first to set booking rules.', ru: 'Сначала создайте бизнес, чтобы настроить правила записи.', cs: 'Nejprve vytvořte firmu pro nastavení pravidel rezervace.', pl: 'Aby ustawić zasady rezerwacji, najpierw utwórz firmę.', de: 'Legen Sie zuerst ein Unternehmen an, um Buchungsregeln festzulegen.' },
  'schedule.rules.timezone': { en: 'Business time zone', ru: 'Часовой пояс бизнеса', cs: 'Časové pásmo firmy', pl: 'Strefa czasowa firmy', de: 'Zeitzone des Unternehmens' },
  'schedule.rules.timezoneHint': { en: 'IANA name, for example Europe/Prague', ru: 'IANA-название, например Europe/Prague', cs: 'Název IANA, například Europe/Prague', pl: 'Nazwa IANA, na przykład Europe/Prague', de: 'IANA-Name, zum Beispiel Europe/Prague' },
  'schedule.rules.horizon': { en: 'Booking horizon, days', ru: 'Горизонт записи, дней', cs: 'Horizont rezervace, dny', pl: 'Horyzont rezerwacji, dni', de: 'Buchungszeitraum, Tage' },
  'schedule.rules.horizonHint': { en: 'How far ahead clients can book', ru: 'На сколько дней вперёд можно записаться', cs: 'Jak daleko dopředu lze rezervovat', pl: 'Jak daleko naprzód można rezerwować', de: 'Wie weit im Voraus gebucht werden kann' },
  'schedule.rules.lead': { en: 'Minimum notice, minutes', ru: 'Минимум до записи, минут', cs: 'Minimální předstih, minuty', pl: 'Minimalne wyprzedzenie, minuty', de: 'Mindestvorlaufzeit, Minuten' },
  'schedule.rules.leadHint': { en: '0 means clients can book the next free slot', ru: '0 — можно записаться на ближайшее свободное время', cs: '0 znamená rezervaci nejbližšího volného termínu', pl: '0 oznacza, że klienci mogą zarezerwować najbliższy wolny termin', de: '0 bedeutet, dass Kunden den nächsten freien Termin buchen können' },
  'schedule.rules.cancelWindow': { en: 'Online cancel and reschedule until, hours before', ru: 'Онлайн-отмена и перенос — за сколько часов', cs: 'Online zrušení a přeložení nejpozději, hodin předem', pl: 'Anulowanie i zmiana online najpóźniej, godzin przed', de: 'Online-Storno und -Umbuchung bis, Stunden vorher' },
  'schedule.rules.cancelWindowHint': { en: 'Later the client has to contact you; 0 means until the visit starts', ru: 'Позже клиент связывается с вами; 0 — до начала визита', cs: 'Později vás klient musí kontaktovat; 0 znamená do začátku návštěvy', pl: 'Później klient musi się z Tobą skontaktować; 0 oznacza do rozpoczęcia wizyty', de: 'Danach muss sich der Kunde bei Ihnen melden; 0 bedeutet bis zum Terminbeginn' },
  'schedule.rules.readOnly': { en: 'Only the business owner can change these rules.', ru: 'Эти правила может менять только владелец бизнеса.', cs: 'Tato pravidla může měnit pouze majitel firmy.', pl: 'Te zasady może zmieniać tylko właściciel firmy.', de: 'Diese Regeln kann nur der Inhaber des Unternehmens ändern.' },
  'schedule.rules.save': { en: 'Save rules', ru: 'Сохранить правила', cs: 'Uložit pravidla', pl: 'Zapisz zasady', de: 'Regeln speichern' },
  'schedule.rules.saved': { en: 'Rules saved.', ru: 'Правила сохранены.', cs: 'Pravidla uložena.', pl: 'Zasady zapisane.', de: 'Regeln gespeichert.' },
  'schedule.buffers.title': { en: 'Service buffers', ru: 'Буферы услуг', cs: 'Časové rezervy služeb', pl: 'Bufory usług', de: 'Pufferzeiten der Leistungen' },
  'schedule.buffers.hint': { en: 'Extra time around a visit for preparation and cleanup. The service duration stays unchanged.', ru: 'Дополнительное время вокруг визита на подготовку и уборку. Длительность услуги не меняется.', cs: 'Dodatečný čas kolem návštěvy na přípravu a úklid. Délka služby zůstává stejná.', pl: 'Dodatkowy czas wokół wizyty na przygotowanie i sprzątanie. Czas trwania usługi pozostaje bez zmian.', de: 'Zusätzliche Zeit rund um den Termin für Vorbereitung und Aufräumen. Die Dauer der Leistung bleibt unverändert.' },
  'schedule.buffers.duration': { en: 'Service duration', ru: 'Длительность услуги', cs: 'Délka služby', pl: 'Czas trwania usługi', de: 'Dauer der Leistung' },
  'schedule.buffers.before': { en: 'Before, min', ru: 'До, мин', cs: 'Před, min', pl: 'Przed, min', de: 'Vorher, Min.' },
  'schedule.buffers.after': { en: 'After, min', ru: 'После, мин', cs: 'Po, min', pl: 'Po, min', de: 'Nachher, Min.' },
  'schedule.buffers.empty': { en: 'No services yet.', ru: 'Услуг пока нет.', cs: 'Zatím žádné služby.', pl: 'Brak usług.', de: 'Noch keine Leistungen.' },

  'nav.questionnaires': { en: 'Questionnaires', ru: 'Анкеты', cs: 'Dotazníky', pl: 'Kwestionariusze', de: 'Fragebögen' },
  'questionnaires.title': { en: 'Questionnaires', ru: 'Анкеты', cs: 'Dotazníky', pl: 'Kwestionariusze', de: 'Fragebögen' },
  'questionnaires.new': { en: 'New questionnaire', ru: 'Новая анкета', cs: 'Nový dotazník', pl: 'Nowy kwestionariusz', de: 'Neuer Fragebogen' },
  'questionnaires.emptyTitle': { en: 'No questionnaires yet', ru: 'Анкет пока нет', cs: 'Zatím žádné dotazníky', pl: 'Brak kwestionariuszy', de: 'Noch keine Fragebögen' },
  'questionnaires.emptyDescription': {
    en: 'Ask guests a few questions before their visit. You choose the questions.',
    ru: 'Задайте гостям несколько вопросов перед визитом. Вопросы выбираете вы.',
    cs: 'Položte hostům několik otázek před návštěvou. Otázky volíte vy.',
    pl: 'Zadaj gościom kilka pytań przed wizytą. Pytania wybierasz Ty.',
    de: 'Stellen Sie Gästen vor dem Termin ein paar Fragen. Die Fragen legen Sie fest.',
  },
  'questionnaires.fieldsCount': { en: 'Fields', ru: 'Поля', cs: 'Pole', pl: 'Pola', de: 'Felder' },
  'questionnaires.service': { en: 'Service', ru: 'Услуга', cs: 'Služba', pl: 'Usługa', de: 'Leistung' },
  'questionnaires.status': { en: 'Status', ru: 'Статус', cs: 'Stav', pl: 'Status', de: 'Status' },
  'questionnaires.updated': { en: 'Updated', ru: 'Обновлено', cs: 'Aktualizováno', pl: 'Zaktualizowano', de: 'Aktualisiert' },
  'questionnaires.publishedVersion': { en: 'Published version', ru: 'Опубликованная версия', cs: 'Publikovaná verze', pl: 'Opublikowana wersja', de: 'Veröffentlichte Version' },
  'questionnaires.draftOnly': { en: 'Draft only', ru: 'Только черновик', cs: 'Pouze koncept', pl: 'Tylko wersja robocza', de: 'Nur Entwurf' },
  'questionnaires.noService': { en: 'No service', ru: 'Без услуги', cs: 'Bez služby', pl: 'Bez usługi', de: 'Keine Leistung' },
  'questionnaires.businessRequired': {
    en: 'Create your business first, questionnaires belong to it.',
    ru: 'Сначала создайте бизнес, анкеты привязаны к нему.',
    cs: 'Nejprve vytvořte firmu, dotazníky k ní patří.',
    pl: 'Najpierw utwórz firmę — kwestionariusze należą do niej.',
    de: 'Legen Sie zuerst ein Unternehmen an – Fragebögen gehören dazu.',
  },
  'questionnaires.noAccess': {
    en: 'Only the business owner can manage questionnaires.',
    ru: 'Управлять анкетами может только владелец бизнеса.',
    cs: 'Dotazníky může spravovat pouze majitel firmy.',
    pl: 'Kwestionariuszami może zarządzać tylko właściciel firmy.',
    de: 'Fragebögen kann nur der Inhaber des Unternehmens verwalten.',
  },
  'questionnaires.untitled': { en: 'Untitled questionnaire', ru: 'Анкета без названия', cs: 'Dotazník bez názvu', pl: 'Kwestionariusz bez nazwy', de: 'Fragebogen ohne Namen' },
  'questionnaires.emptyFields': {
    en: 'No fields yet. Add at least one before publishing.',
    ru: 'Полей пока нет. Добавьте хотя бы одно перед публикацией.',
    cs: 'Zatím žádná pole. Před publikováním přidejte alespoň jedno.',
    pl: 'Brak pól. Przed publikacją dodaj co najmniej jedno.',
    de: 'Noch keine Felder. Fügen Sie vor der Veröffentlichung mindestens eines hinzu.',
  },
  'questionnaires.backToList': { en: 'Back to list', ru: 'К списку', cs: 'Zpět na seznam', pl: 'Wróć do listy', de: 'Zurück zur Liste' },

  'questionnaireEditor.createTitle': { en: 'New questionnaire', ru: 'Новая анкета', cs: 'Nový dotazník', pl: 'Nowy kwestionariusz', de: 'Neuer Fragebogen' },
  'questionnaireEditor.editTitle': { en: 'Edit questionnaire', ru: 'Редактирование анкеты', cs: 'Úprava dotazníku', pl: 'Edycja kwestionariusza', de: 'Fragebogen bearbeiten' },
  'questionnaireEditor.name': { en: 'Name', ru: 'Название', cs: 'Název', pl: 'Nazwa', de: 'Name' },
  'questionnaireEditor.namePlaceholder': {
    en: 'e.g. Before your first visit',
    ru: 'например, Перед первым визитом',
    cs: 'např. Před první návštěvou',
    pl: 'np. Przed pierwszą wizytą',
    de: 'z. B. Vor dem ersten Termin',
  },
  'questionnaireEditor.description': { en: 'Description', ru: 'Описание', cs: 'Popis', pl: 'Opis', de: 'Beschreibung' },
  'questionnaireEditor.descriptionPlaceholder': {
    en: 'Optional note for guests',
    ru: 'Необязательное пояснение для гостей',
    cs: 'Volitelná poznámka pro hosty',
    pl: 'Opcjonalna uwaga dla gości',
    de: 'Optionaler Hinweis für Gäste',
  },
  'questionnaireEditor.service': { en: 'Service', ru: 'Услуга', cs: 'Služba', pl: 'Usługa', de: 'Leistung' },
  'questionnaireEditor.serviceHint': {
    en: 'Applied when you publish; it decides which visits can use this questionnaire.',
    ru: 'Применяется при публикации и определяет, для каких визитов доступна анкета.',
    cs: 'Použije se při publikování a určuje, pro které návštěvy je dotazník dostupný.',
    pl: 'Zostanie zastosowana przy publikacji i określa, dla których wizyt kwestionariusz jest dostępny.',
    de: 'Wird bei der Veröffentlichung angewendet und legt fest, für welche Termine der Fragebogen verfügbar ist.',
  },
  'questionnaireEditor.fields': { en: 'Fields', ru: 'Поля', cs: 'Pole', pl: 'Pola', de: 'Felder' },
  'questionnaireEditor.fieldsHint': {
    en: 'Guests see the questions in this order.',
    ru: 'Гости видят вопросы в этом порядке.',
    cs: 'Hosté vidí otázky v tomto pořadí.',
    pl: 'Goście widzą pytania w tej kolejności.',
    de: 'Gäste sehen die Fragen in dieser Reihenfolge.',
  },
  'questionnaireEditor.add': { en: 'Add field', ru: 'Добавить поле', cs: 'Přidat pole', pl: 'Dodaj pole', de: 'Feld hinzufügen' },
  'questionnaireEditor.type': { en: 'Type', ru: 'Тип', cs: 'Typ', pl: 'Typ', de: 'Typ' },
  'questionnaireEditor.label': { en: 'Question', ru: 'Вопрос', cs: 'Otázka', pl: 'Pytanie', de: 'Frage' },
  'questionnaireEditor.labelPlaceholder': {
    en: 'What should the guest answer?',
    ru: 'Что должен ответить гость?',
    cs: 'Co má host odpovědět?',
    pl: 'Na co ma odpowiedzieć gość?',
    de: 'Was soll der Gast beantworten?',
  },
  'questionnaireEditor.fieldHint': { en: 'Hint', ru: 'Подсказка', cs: 'Nápověda', pl: 'Podpowiedź', de: 'Hinweis' },
  'questionnaireEditor.fieldHintPlaceholder': {
    en: 'Optional explanation',
    ru: 'Необязательное пояснение',
    cs: 'Volitelné vysvětlení',
    pl: 'Opcjonalne wyjaśnienie',
    de: 'Optionale Erläuterung',
  },
  'questionnaireEditor.required': { en: 'Required', ru: 'Обязательный', cs: 'Povinné', pl: 'Wymagane', de: 'Pflichtfeld' },
  'questionnaireEditor.options': { en: 'Options', ru: 'Варианты', cs: 'Možnosti', pl: 'Opcje', de: 'Optionen' },
  'questionnaireEditor.optionsHint': {
    en: 'One option per line, at least two.',
    ru: 'По одному варианту в строке, минимум два.',
    cs: 'Jedna možnost na řádek, alespoň dvě.',
    pl: 'Jedna opcja w wierszu, co najmniej dwie.',
    de: 'Eine Option pro Zeile, mindestens zwei.',
  },
  'questionnaireEditor.maxSelected': { en: 'Max choices', ru: 'Максимум выборов', cs: 'Maximálně voleb', pl: 'Maks. wyborów', de: 'Max. Auswahlen' },
  'questionnaireEditor.maxSelectedHint': {
    en: 'Leave empty for no limit',
    ru: 'Оставьте пустым без ограничения',
    cs: 'Nechte prázdné bez omezení',
    pl: 'Pozostaw puste, aby nie ograniczać',
    de: 'Leer lassen für keine Begrenzung',
  },
  'questionnaireEditor.moveUp': { en: 'Move up', ru: 'Вверх', cs: 'Nahoru', pl: 'W górę', de: 'Nach oben' },
  'questionnaireEditor.moveDown': { en: 'Move down', ru: 'Вниз', cs: 'Dolů', pl: 'W dół', de: 'Nach unten' },
  'questionnaireEditor.remove': { en: 'Remove field', ru: 'Удалить поле', cs: 'Odebrat pole', pl: 'Usuń pole', de: 'Feld entfernen' },
  'questionnaireEditor.keyHint': { en: 'Answer key', ru: 'Ключ ответа', cs: 'Klíč odpovědi', pl: 'Klucz odpowiedzi', de: 'Antwortschlüssel' },
  'questionnaireEditor.preview': { en: 'Preview', ru: 'Предпросмотр', cs: 'Náhled', pl: 'Podgląd', de: 'Vorschau' },
  'questionnaireEditor.hidePreview': { en: 'Hide preview', ru: 'Скрыть предпросмотр', cs: 'Skrýt náhled', pl: 'Ukryj podgląd', de: 'Vorschau ausblenden' },
  'questionnaireEditor.previewTitle': { en: 'Guest preview', ru: 'Предпросмотр для гостя', cs: 'Náhled pro hosta', pl: 'Podgląd dla gościa', de: 'Vorschau für Gäste' },
  'questionnaireEditor.noFields': {
    en: 'Add a field to see the preview.',
    ru: 'Добавьте поле, чтобы увидеть предпросмотр.',
    cs: 'Přidejte pole pro zobrazení náhledu.',
    pl: 'Dodaj pole, aby zobaczyć podgląd.',
    de: 'Fügen Sie ein Feld hinzu, um die Vorschau zu sehen.',
  },
  'questionnaireEditor.type.text': { en: 'Short text', ru: 'Короткий текст', cs: 'Krátký text', pl: 'Krótki tekst', de: 'Kurzer Text' },
  'questionnaireEditor.type.long_text': { en: 'Long text', ru: 'Длинный текст', cs: 'Dlouhý text', pl: 'Długi tekst', de: 'Langer Text' },
  'questionnaireEditor.type.single_choice': { en: 'One option', ru: 'Один вариант', cs: 'Jedna možnost', pl: 'Jedna opcja', de: 'Eine Option' },
  'questionnaireEditor.type.multi_choice': { en: 'Several options', ru: 'Несколько вариантов', cs: 'Několik možností', pl: 'Kilka opcji', de: 'Mehrere Optionen' },
  'questionnaireEditor.type.boolean': { en: 'Yes / no', ru: 'Да / нет', cs: 'Ano / ne', pl: 'Tak / nie', de: 'Ja / Nein' },
  "questionnaireEditor.type.signature": {"en": "Signature", "ru": "Подпись", "cs": "Podpis", "pl": "Podpis", "de": "Unterschrift"},
  "questionnairePage.signature.hint": {"en": "Sign with your finger or mouse.", "ru": "Распишитесь пальцем или мышью.", "cs": "Podepište se prstem nebo myší.", "pl": "Podpisz się palcem lub myszą.", "de": "Mit dem Finger oder der Maus unterschreiben."},
  "questionnairePage.signature.clear": {"en": "Clear signature", "ru": "Стереть подпись", "cs": "Smazat podpis", "pl": "Wyczyść podpis", "de": "Unterschrift löschen"},
  "questionnairePage.error.invalidSignature": {"en": "Sign again: the signature could not be read.", "ru": "Распишитесь ещё раз: подпись не прочиталась.", "cs": "Podepište se znovu: podpis se nepodařilo načíst.", "pl": "Podpisz się ponownie: nie udało się odczytać podpisu.", "de": "Bitte erneut unterschreiben: die Unterschrift war nicht lesbar."},
  "questionnairePage.error.signatureTooLarge": {"en": "The signature is too large. Clear it and sign again.", "ru": "Подпись слишком большая. Сотрите её и распишитесь ещё раз.", "cs": "Podpis je příliš velký. Smažte ho a podepište se znovu.", "pl": "Podpis jest za duży. Wyczyść go i podpisz się ponownie.", "de": "Die Unterschrift ist zu groß. Bitte löschen und erneut unterschreiben."},
  "questionnaireAnswers.signatureAlt": {"en": "Signature: {label}", "ru": "Подпись: {label}", "cs": "Podpis: {label}", "pl": "Podpis: {label}", "de": "Unterschrift: {label}"},
  "questionnaireAnswers.downloadPdf": {"en": "Download PDF", "ru": "Скачать PDF", "cs": "Stáhnout PDF", "pl": "Pobierz PDF", "de": "PDF herunterladen"},
  "questionnaireAnswers.pdfError": {"en": "Could not download the PDF. Try again.", "ru": "Не удалось скачать PDF. Попробуйте ещё раз.", "cs": "PDF se nepodařilo stáhnout. Zkuste to znovu.", "pl": "Nie udało się pobrać PDF. Spróbuj ponownie.", "de": "PDF konnte nicht heruntergeladen werden. Bitte erneut versuchen."},
  'questionnaireEditor.answerPlaceholder': { en: 'Guest answer', ru: 'Ответ гостя', cs: 'Odpověď hosta', pl: 'Odpowiedź gościa', de: 'Antwort des Gastes' },
  'questionnaireEditor.saveDraft': { en: 'Save draft', ru: 'Сохранить черновик', cs: 'Uložit koncept', pl: 'Zapisz wersję roboczą', de: 'Entwurf speichern' },
  'questionnaireEditor.publish': { en: 'Publish', ru: 'Опубликовать', cs: 'Publikovat', pl: 'Opublikuj', de: 'Veröffentlichen' },
  'questionnaireEditor.publishing': { en: 'Publishing...', ru: 'Публикация...', cs: 'Publikování...', pl: 'Publikowanie...', de: 'Wird veröffentlicht ...' },
  'questionnaireEditor.saved': { en: 'Draft saved.', ru: 'Черновик сохранён.', cs: 'Koncept uložen.', pl: 'Wersja robocza zapisana.', de: 'Entwurf gespeichert.' },
  'questionnaireEditor.saveError': {
    en: 'Could not save the questionnaire.',
    ru: 'Не удалось сохранить анкету.',
    cs: 'Dotazník se nepodařilo uložit.',
    pl: 'Nie udało się zapisać kwestionariusza.',
    de: 'Der Fragebogen konnte nicht gespeichert werden.',
  },
  'questionnaireEditor.publishError': {
    en: 'Could not publish the questionnaire.',
    ru: 'Не удалось опубликовать анкету.',
    cs: 'Dotazník se nepodařilo publikovat.',
    pl: 'Nie udało się opublikować kwestionariusza.',
    de: 'Der Fragebogen konnte nicht veröffentlicht werden.',
  },
  'questionnaireEditor.errorName': { en: 'Give the questionnaire a name.', ru: 'Укажите название анкеты.', cs: 'Zadejte název dotazníku.', pl: 'Podaj nazwę kwestionariusza.', de: 'Geben Sie dem Fragebogen einen Namen.' },
  'questionnaireEditor.errorLabel': {
    en: 'Every field needs a question.',
    ru: 'У каждого поля должен быть вопрос.',
    cs: 'Každé pole potřebuje otázku.',
    pl: 'Każde pole wymaga pytania.',
    de: 'Jedes Feld benötigt eine Frage.',
  },
  'questionnaireEditor.errorOptionsCount': {
    en: 'Add between 2 and 20 options.',
    ru: 'Добавьте от 2 до 20 вариантов.',
    cs: 'Přidejte 2 až 20 možností.',
    pl: 'Dodaj od 2 do 20 opcji.',
    de: 'Fügen Sie 2 bis 20 Optionen hinzu.',
  },
  'questionnaireEditor.errorOptionsDuplicate': {
    en: 'Options must be different.',
    ru: 'Варианты не должны повторяться.',
    cs: 'Možnosti se nesmí opakovat.',
    pl: 'Opcje nie mogą się powtarzać.',
    de: 'Die Optionen müssen sich unterscheiden.',
  },
  'questionnaireEditor.errorOptionLong': {
    en: 'An option is too long.',
    ru: 'Один из вариантов слишком длинный.',
    cs: 'Některá možnost je příliš dlouhá.',
    pl: 'Któraś z opcji jest za długa.',
    de: 'Eine Option ist zu lang.',
  },
  'questionnaireEditor.errorMaxSelected': {
    en: 'The limit must be between 1 and the number of options.',
    ru: 'Ограничение должно быть от 1 до числа вариантов.',
    cs: 'Limit musí být mezi 1 a počtem možností.',
    pl: 'Limit musi mieścić się między 1 a liczbą opcji.',
    de: 'Das Limit muss zwischen 1 und der Anzahl der Optionen liegen.',
  },
  'questionnaireEditor.errorFieldsRequired': {
    en: 'Add at least one field before publishing.',
    ru: 'Добавьте хотя бы одно поле перед публикацией.',
    cs: 'Před publikováním přidejte alespoň jedno pole.',
    pl: 'Przed publikacją dodaj co najmniej jedno pole.',
    de: 'Fügen Sie vor der Veröffentlichung mindestens ein Feld hinzu.',
  },
  'questionnaireEditor.errorPlainText': {
    en: 'Use plain text without < or >.',
    ru: 'Используйте обычный текст без < и >.',
    cs: 'Použijte prostý text bez < a >.',
    pl: 'Użyj zwykłego tekstu bez < i >.',
    de: 'Verwenden Sie einfachen Text ohne < und >.',
  },

  'bookingManage.title': { en: 'Manage booking', ru: 'Управление записью', cs: 'Správa rezervace', pl: 'Zarządzanie rezerwacją', de: 'Buchung verwalten' },
  'bookingManage.unavailableTitle': {
    en: 'This booking link is unavailable',
    ru: 'Эта ссылка на запись недоступна',
    cs: 'Tento odkaz na rezervaci není dostupný',
    pl: 'Ten link do rezerwacji jest niedostępny',
    de: 'Dieser Buchungslink ist nicht verfügbar',
  },
  'bookingManage.unavailableText': {
    en: 'The link may have expired or the booking was removed. Contact the business for help.',
    ru: 'Ссылка могла устареть или запись удалена. Свяжитесь с салоном.',
    cs: 'Odkaz mohl vypršet nebo byla rezervace odstraněna. Kontaktujte firmu.',
    pl: 'Link mógł wygasnąć lub rezerwacja została usunięta. Skontaktuj się z firmą.',
    de: 'Der Link ist möglicherweise abgelaufen, oder die Buchung wurde entfernt. Bitte wenden Sie sich an das Unternehmen.',
  },
  'bookingManage.loadError': {
    en: 'Could not load the booking.',
    ru: 'Не удалось загрузить запись.',
    cs: 'Rezervaci se nepodařilo načíst.',
    pl: 'Nie udało się wczytać rezerwacji.',
    de: 'Die Buchung konnte nicht geladen werden.',
  },
  'bookingManage.actions': { en: 'What would you like to do?', ru: 'Что хотите сделать?', cs: 'Co chcete udělat?', pl: 'Co chcesz zrobić?', de: 'Was möchten Sie tun?' },
  'bookingManage.confirmedAt': { en: 'Confirmed', ru: 'Подтверждено', cs: 'Potvrzeno', pl: 'Potwierdzono', de: 'Bestätigt' },
  'bookingManage.confirm': { en: 'Confirm booking', ru: 'Подтвердить запись', cs: 'Potvrdit rezervaci', pl: 'Potwierdź rezerwację', de: 'Buchung bestätigen' },
  'bookingManage.confirming': { en: 'Confirming...', ru: 'Подтверждаем...', cs: 'Potvrzuji...', pl: 'Potwierdzanie...', de: 'Wird bestätigt ...' },
  'bookingManage.confirmed': {
    en: 'Your booking is confirmed.',
    ru: 'Запись подтверждена.',
    cs: 'Rezervace je potvrzena.',
    pl: 'Rezerwacja została potwierdzona.',
    de: 'Ihre Buchung wurde bestätigt.',
  },
  'bookingManage.confirmError': {
    en: 'Could not confirm the booking.',
    ru: 'Не удалось подтвердить запись.',
    cs: 'Rezervaci se nepodařilo potvrdit.',
    pl: 'Nie udało się potwierdzić rezerwacji.',
    de: 'Die Buchung konnte nicht bestätigt werden.',
  },
  'bookingManage.reschedule': { en: 'Reschedule', ru: 'Перенести', cs: 'Přeložit', pl: 'Zmień termin', de: 'Umbuchen' },
  'reschedule.freeTimes': { en: 'Free times', ru: 'Свободное время', cs: 'Volné časy', pl: 'Wolne terminy', de: 'Freie Zeiten' },
  'reschedule.freeDays': { en: 'Days with free times', ru: 'Дни со свободным временем', cs: 'Dny s volnými časy', pl: 'Dni z wolnymi terminami', de: 'Tage mit freien Zeiten' },
  'reschedule.noSlots': { en: 'No free times in the next two weeks. You can type a time below or contact the salon.', ru: 'В ближайшие две недели свободного времени нет. Можно ввести время ниже или связаться с салоном.', cs: 'V příštích dvou týdnech nejsou volné časy. Čas můžete zadat níže nebo kontaktovat salon.', pl: 'W najbliższych dwóch tygodniach nie ma wolnych terminów. Możesz wpisać godzinę poniżej lub skontaktować się z salonem.', de: 'In den nächsten zwei Wochen gibt es keine freien Zeiten. Sie können unten eine Zeit eingeben oder den Salon kontaktieren.' },
  'reschedule.slotsFailed': { en: 'The free times could not be loaded; you can still type a time below.', ru: 'Не удалось загрузить свободное время; время можно ввести ниже.', cs: 'Volné časy se nepodařilo načíst; čas můžete zadat níže.', pl: 'Nie udało się wczytać wolnych terminów; godzinę możesz wpisać poniżej.', de: 'Die freien Zeiten konnten nicht geladen werden; Sie können unten trotzdem eine Zeit eingeben.' },
  'bookingManage.rescheduleTitle': {
    en: 'Choose a new time',
    ru: 'Выберите новое время',
    cs: 'Vyberte nový čas',
    pl: 'Wybierz nowy termin',
    de: 'Neuen Termin wählen',
  },
  'bookingManage.newTime': {
    en: 'New date and time (your local time)',
    ru: 'Новая дата и время (по вашему времени)',
    cs: 'Nové datum a čas (váš místní čas)',
    pl: 'Nowa data i godzina (według Twojego czasu lokalnego)',
    de: 'Neues Datum und neue Uhrzeit (in Ihrer Ortszeit)',
  },
  'bookingManage.newTimeHint': {
    en: 'Availability is checked when you save. If the time is taken, the current booking stays unchanged.',
    ru: 'Доступность проверится при сохранении. Если время занято, текущая запись не изменится.',
    cs: 'Dostupnost se ověří při uložení. Pokud je čas obsazený, stávající rezervace zůstane nezměněná.',
    pl: 'Dostępność jest sprawdzana przy zapisie. Jeśli termin jest zajęty, obecna rezerwacja pozostaje bez zmian.',
    de: 'Die Verfügbarkeit wird beim Speichern geprüft. Ist der Termin belegt, bleibt die aktuelle Buchung unverändert.',
  },
  'bookingManage.salonTime': { en: 'Salon time', ru: 'Время салона', cs: 'Čas salonu', pl: 'Czas salonu', de: 'Salonzeit' },
  'bookingManage.submitReschedule': { en: 'Move booking', ru: 'Перенести запись', cs: 'Přeložit rezervaci', pl: 'Zmień termin rezerwacji', de: 'Buchung verschieben' },
  'bookingManage.rescheduling': { en: 'Moving...', ru: 'Переносим...', cs: 'Překládám...', pl: 'Przenoszenie...', de: 'Wird verschoben ...' },
  'bookingManage.rescheduled': {
    en: 'Your booking has been moved.',
    ru: 'Запись перенесена.',
    cs: 'Rezervace byla přeložena.',
    pl: 'Rezerwacja została przeniesiona.',
    de: 'Ihre Buchung wurde verschoben.',
  },
  'bookingManage.rescheduleError': {
    en: 'Could not move the booking.',
    ru: 'Не удалось перенести запись.',
    cs: 'Rezervaci se nepodařilo přeložit.',
    pl: 'Nie udało się przenieść rezerwacji.',
    de: 'Die Buchung konnte nicht verschoben werden.',
  },
  'bookingManage.cancel': { en: 'Cancel booking', ru: 'Отменить запись', cs: 'Zrušit rezervaci', pl: 'Anuluj rezerwację', de: 'Buchung stornieren' },
  'bookingManage.cancelQuestion': {
    en: 'Cancel this booking? The time will be released and cannot be restored.',
    ru: 'Отменить эту запись? Время освободится, восстановить его не получится.',
    cs: 'Zrušit tuto rezervaci? Čas se uvolní a již jej nebude možné obnovit.',
    pl: 'Anulować tę rezerwację? Termin zostanie zwolniony i nie będzie można go przywrócić.',
    de: 'Diese Buchung stornieren? Der Termin wird freigegeben und kann nicht wiederhergestellt werden.',
  },
  'bookingManage.cancelKeep': { en: 'Keep booking', ru: 'Оставить запись', cs: 'Ponechat rezervaci', pl: 'Zachowaj rezerwację', de: 'Buchung behalten' },
  'bookingManage.cancelConfirm': { en: 'Yes, cancel', ru: 'Да, отменить', cs: 'Ano, zrušit', pl: 'Tak, anuluj', de: 'Ja, stornieren' },
  'bookingManage.cancelling': { en: 'Cancelling...', ru: 'Отменяем...', cs: 'Ruším...', pl: 'Anulowanie...', de: 'Wird storniert ...' },
  'bookingManage.cancelled': { en: 'The booking is cancelled.', ru: 'Запись отменена.', cs: 'Rezervace je zrušena.', pl: 'Rezerwacja została anulowana.', de: 'Die Buchung wurde storniert.' },
  'bookingManage.cancelError': {
    en: 'Could not cancel the booking.',
    ru: 'Не удалось отменить запись.',
    cs: 'Rezervaci se nepodařilo zrušit.',
    pl: 'Nie udało się anulować rezerwacji.',
    de: 'Die Buchung konnte nicht storniert werden.',
  },
  'bookingManage.cutoffNote': {
    en: 'Online rescheduling and cancellation are available until {hours} hours before the visit.',
    ru: 'Онлайн-перенос и отмена доступны не позднее чем за {hours} ч до визита.',
    cs: 'Online přeložení a zrušení je možné nejpozději {hours} h před návštěvou.',
    pl: 'Zmiana terminu i anulowanie online są możliwe najpóźniej {hours} godz. przed wizytą.',
    de: 'Online-Umbuchung und -Stornierung sind bis spätestens {hours} Std. vor dem Termin möglich.',
  },
  'bookingManage.cutoffNoteStart': {
    en: 'Online rescheduling and cancellation are available until the visit starts.',
    ru: 'Онлайн-перенос и отмена доступны до начала визита.',
    cs: 'Online přeložení a zrušení je možné až do začátku návštěvy.',
    pl: 'Zmiana terminu i anulowanie online są możliwe do rozpoczęcia wizyty.',
    de: 'Online-Umbuchung und -Stornierung sind bis zum Terminbeginn möglich.',
  },
  'bookingManage.cutoffReached': {
    en: 'Online rescheduling and cancellation are closed less than {hours} hours before the visit. Contact the business.',
    ru: 'Онлайн-перенос и отмена закрыты менее чем за {hours} ч до визита. Свяжитесь с салоном.',
    cs: 'Online přeložení a zrušení je uzavřeno méně než {hours} h před návštěvou. Kontaktujte firmu.',
    pl: 'Zmiana terminu i anulowanie online są zamknięte na mniej niż {hours} godz. przed wizytą. Skontaktuj się z firmą.',
    de: 'Online-Umbuchung und -Stornierung sind weniger als {hours} Std. vor dem Termin nicht mehr möglich. Bitte wenden Sie sich an das Unternehmen.',
  },
  'bookingManage.salonPaused': {
    en: "The salon isn't taking online changes right now. To cancel or move your visit, contact the salon.",
    ru: 'Салон сейчас не принимает изменения онлайн. Чтобы отменить или перенести визит, свяжитесь с салоном.',
    cs: 'Salon teď nepřijímá změny online. Chcete-li návštěvu zrušit nebo přeložit, kontaktujte salon.',
    pl: 'Salon nie przyjmuje teraz zmian online. Aby anulować lub przełożyć wizytę, skontaktuj się z salonem.',
    de: 'Der Salon nimmt gerade keine Online-Änderungen an. Um den Termin abzusagen oder zu verschieben, wenden Sie sich an den Salon.',
  },
  'bookingManage.started': {
    en: 'This visit has already started.',
    ru: 'Этот визит уже начался.',
    cs: 'Tato návštěva již začala.',
    pl: 'Ta wizyta już się rozpoczęła.',
    de: 'Dieser Termin hat bereits begonnen.',
  },
  'bookingManage.linkValidUntil': {
    en: 'This link is valid until',
    ru: 'Ссылка действует до',
    cs: 'Odkaz je platný do',
    pl: 'Link jest ważny do',
    de: 'Dieser Link ist gültig bis',
  },
  'bookingManage.error.timeRequired': {
    en: 'Choose a new date and time.',
    ru: 'Выберите новую дату и время.',
    cs: 'Vyberte nové datum a čas.',
    pl: 'Wybierz nową datę i godzinę.',
    de: 'Wählen Sie ein neues Datum und eine neue Uhrzeit.',
  },
  'bookingManage.error.sameTime': {
    en: 'This is already the booked time. Choose another one.',
    ru: 'Это уже текущее время записи. Выберите другое.',
    cs: 'Toto je již rezervovaný čas. Vyberte jiný.',
    pl: 'To jest już zarezerwowany termin. Wybierz inny.',
    de: 'Dies ist bereits der gebuchte Termin. Wählen Sie einen anderen.',
  },
  'bookingManage.error.timePast': {
    en: 'Choose a time in the future.',
    ru: 'Выберите время в будущем.',
    cs: 'Vyberte čas v budoucnosti.',
    pl: 'Wybierz termin w przyszłości.',
    de: 'Wählen Sie einen Zeitpunkt in der Zukunft.',
  },
  'bookingManage.status.planned': { en: 'Planned', ru: 'Запланирован', cs: 'Naplánováno', pl: 'Zaplanowano', de: 'Geplant' },
  'bookingManage.status.completed': { en: 'Completed', ru: 'Завершён', cs: 'Dokončeno', pl: 'Zakończono', de: 'Abgeschlossen' },
  'bookingManage.status.cancelled': { en: 'Cancelled', ru: 'Отменён', cs: 'Zrušeno', pl: 'Anulowano', de: 'Storniert' },
  'bookingManage.status.in_progress': { en: 'In progress', ru: 'Идёт', cs: 'Probíhá', pl: 'W trakcie', de: 'Läuft' },

  'notifications.title': { en: 'Notifications', ru: 'Уведомления', cs: 'Oznámení', pl: 'Powiadomienia', de: 'Benachrichtigungen' },
  'notifications.description': {
    en: 'Email messages to clients about bookings and the reminder before a visit.',
    ru: 'Письма клиентам о записи и напоминание перед визитом.',
    cs: 'E-maily klientům o rezervaci a připomínka před návštěvou.',
    pl: 'E-maile do klientów o rezerwacjach oraz przypomnienie przed wizytą.',
    de: 'E-Mails an Kunden zu Buchungen sowie die Erinnerung vor dem Termin.',
  },
  'notifications.noAccess': {
    en: 'You do not have access to notification settings.',
    ru: 'У вас нет доступа к настройкам уведомлений.',
    cs: 'K nastavení oznámení nemáte přístup.',
    pl: 'Nie masz dostępu do ustawień powiadomień.',
    de: 'Sie haben keinen Zugriff auf die Benachrichtigungseinstellungen.',
  },
  'notifications.businessRequired': {
    en: 'Notifications need a business.',
    ru: 'Для уведомлений нужен бизнес.',
    cs: 'Oznámení vyžadují podnik.',
    pl: 'Powiadomienia wymagają firmy.',
    de: 'Für Benachrichtigungen ist ein Unternehmen erforderlich.',
  },
  'notifications.providerReady': {
    en: 'Email provider is connected',
    ru: 'Провайдер email подключён',
    cs: 'Poskytovatel e-mailu je připojen',
    pl: 'Dostawca poczty e-mail jest połączony',
    de: 'E-Mail-Anbieter ist verbunden',
  },
  'notifications.providerNotReady': {
    en: 'Email provider is not connected',
    ru: 'Провайдер email не подключён',
    cs: 'Poskytovatel e-mailu není připojen',
    pl: 'Dostawca poczty e-mail nie jest połączony',
    de: 'E-Mail-Anbieter ist nicht verbunden',
  },
  'notifications.providerNotReadyHint': {
    en: 'The server has no SMTP settings, so notifications cannot be enabled. Ask the administrator to connect the provider; the test below stays local.',
    ru: 'На сервере не заданы настройки SMTP, поэтому уведомления нельзя включить. Попросите администратора подключить провайдера; тест ниже остаётся локальным.',
    cs: 'Server nemá nastavení SMTP, proto oznámení nelze zapnout. Požádejte správce o připojení poskytovatele; test níže zůstává lokální.',
    pl: 'Serwer nie ma ustawień SMTP, więc nie można włączyć powiadomień. Poproś administratora o połączenie dostawcy; test poniżej pozostaje lokalny.',
    de: 'Der Server hat keine SMTP-Einstellungen, daher können Benachrichtigungen nicht aktiviert werden. Bitten Sie den Administrator, den Anbieter zu verbinden; der Test unten bleibt lokal.',
  },
  'notifications.channel': { en: 'Channel', ru: 'Канал', cs: 'Kanál', pl: 'Kanał', de: 'Kanal' },
  'notifications.channelHint': {
    en: 'Email is the only channel available in this version.',
    ru: 'В этой версии доступен только email.',
    cs: 'V této verzi je dostupný pouze e-mail.',
    pl: 'W tej wersji dostępny jest tylko e-mail.',
    de: 'In dieser Version ist nur E-Mail verfügbar.',
  },
  'notifications.channelNotConnected': {
    en: 'not connected',
    ru: 'не подключён',
    cs: 'nepřipojeno',
    pl: 'niepołączony',
    de: 'nicht verbunden',
  },
  'notifications.enabled': {
    en: 'Send notifications to clients',
    ru: 'Отправлять уведомления клиентам',
    cs: 'Odesílat oznámení klientům',
    pl: 'Wysyłaj powiadomienia klientom',
    de: 'Benachrichtigungen an Kunden senden',
  },
  'notifications.enabledHint': {
    en: 'Messages about created, changed and cancelled bookings, plus the reminder.',
    ru: 'Письма о создании, переносе и отмене записи, а также напоминание.',
    cs: 'Zprávy o vytvoření, změně a zrušení rezervace a připomínka.',
    pl: 'Wiadomości o utworzeniu, zmianie i anulowaniu rezerwacji oraz przypomnienie.',
    de: 'Nachrichten zu erstellten, geänderten und stornierten Buchungen sowie die Erinnerung.',
  },
  'notifications.enable': { en: 'Enable', ru: 'Включить', cs: 'Zapnout', pl: 'Włącz', de: 'Aktivieren' },
  'notifications.disable': { en: 'Disable', ru: 'Выключить', cs: 'Vypnout', pl: 'Wyłącz', de: 'Deaktivieren' },
  'features.title': { en: 'Features', ru: 'Функции', cs: 'Funkce', pl: 'Funkcje', de: 'Funktionen' },
  'features.hint': { en: 'Switch off what the salon does not use: its screens disappear for everyone in the salon.', ru: 'Выключите то, чем салон не пользуется: эти разделы пропадут у всех в салоне.', cs: 'Vypněte, co salon nepoužívá: tyto sekce zmizí všem v salonu.', pl: 'Wyłącz to, czego salon nie używa: te sekcje znikną dla wszystkich w salonie.', de: 'Deaktivieren Sie, was der Salon nicht nutzt: Die entsprechenden Bereiche verschwinden für alle im Salon.' },
  'features.ownerOnly': { en: 'Only the salon owner can switch features.', ru: 'Включать и выключать функции может только владелец салона.', cs: 'Funkce může zapínat a vypínat jen majitel salonu.', pl: 'Funkcje może włączać i wyłączać tylko właściciel salonu.', de: 'Funktionen kann nur der Inhaber des Salons ein- und ausschalten.' },
  'features.requires': { en: 'Needs: {features}', ru: 'Нужно: {features}', cs: 'Vyžaduje: {features}', pl: 'Wymaga: {features}', de: 'Erfordert: {features}' },
  'features.on': { en: 'On', ru: 'Включено', cs: 'Zapnuto', pl: 'Włączone', de: 'Ein' },
  'features.off': { en: 'Off', ru: 'Выключено', cs: 'Vypnuto', pl: 'Wyłączone', de: 'Aus' },
  'features.saveError': { en: 'The switch was not saved', ru: 'Переключатель не сохранился', cs: 'Přepínač se neuložil', pl: 'Przełącznik nie został zapisany', de: 'Der Schalter wurde nicht gespeichert' },
  'features.loyalty': { en: 'Loyalty program', ru: 'Программа лояльности', cs: 'Věrnostní program', pl: 'Program lojalnościowy', de: 'Treueprogramm' },
  'features.waitlist': { en: 'Waitlist', ru: 'Лист ожидания', cs: 'Seznam čekatelů', pl: 'Lista oczekujących', de: 'Warteliste' },
  'features.campaigns': { en: 'Campaigns', ru: 'Рассылки', cs: 'Kampaně', pl: 'Kampanie', de: 'Kampagnen' },
  'features.questionnaires': { en: 'Questionnaires', ru: 'Анкеты', cs: 'Dotazníky', pl: 'Kwestionariusze', de: 'Fragebögen' },
  'features.assistant': { en: 'AI assistant', ru: 'ИИ-ассистент', cs: 'AI asistent', pl: 'Asystent AI', de: 'KI-Assistent' },
  'features.client_fields': { en: 'Custom client fields', ru: 'Свои поля клиента', cs: 'Vlastní pole klienta', pl: 'Własne pola klienta', de: 'Eigene Kundenfelder' },
  'features.client_segments': { en: 'Client segments', ru: 'Сегменты клиентов', cs: 'Segmenty klientů', pl: 'Segmenty klientów', de: 'Kundensegmente' },
  'features.reviews': { en: 'Reviews', ru: 'Отзывы', cs: 'Recenze', pl: 'Opinie', de: 'Bewertungen' },
  'features.visit_series': { en: 'Recurring visits', ru: 'Повторяющиеся записи', cs: 'Opakované návštěvy', pl: 'Wizyty cykliczne', de: 'Wiederkehrende Termine' },
  'features.resources': { en: 'Rooms and equipment', ru: 'Кабинеты и оборудование', cs: 'Místnosti a vybavení', pl: 'Gabinety i sprzęt', de: 'Räume und Ausstattung' },
  'features.group_classes': { en: 'Group classes', ru: 'Групповые занятия', cs: 'Skupinové lekce', pl: 'Zajęcia grupowe', de: 'Gruppenkurse' },
  'features.questionnaire_reminder': { en: 'Questionnaire link in reminders', ru: 'Ссылка на анкету в напоминании', cs: 'Odkaz na dotazník v připomínce', pl: 'Link do kwestionariusza w przypomnieniu', de: 'Fragebogen-Link in der Erinnerung' },
  'business.tabs.label': { en: 'Business sections', ru: 'Разделы салона', cs: 'Sekce salonu', pl: 'Sekcje salonu', de: 'Salonbereiche' },
  'business.tabs.profile': { en: 'Profile', ru: 'Профиль', cs: 'Profil', pl: 'Profil', de: 'Profil' },
  'business.tabs.features': { en: 'Features', ru: 'Функции', cs: 'Funkce', pl: 'Funkcje', de: 'Funktionen' },
  'notifications.typesTitle': {
    en: 'Which messages to send',
    ru: 'Какие сообщения отправлять',
    cs: 'Které zprávy odesílat',
    pl: 'Które wiadomości wysyłać',
    de: 'Welche Nachrichten gesendet werden',
  },
  'notifications.typeOn': { en: 'On', ru: 'Включено', cs: 'Zapnuto', pl: 'Włączone', de: 'Ein' },
  'notifications.typeOff': { en: 'Off', ru: 'Выключено', cs: 'Vypnuto', pl: 'Wyłączone', de: 'Aus' },
  'notifications.crmVisits': {
    en: 'Visit changes made in the CRM',
    ru: 'Изменения визитов в CRM',
    cs: 'Změny návštěv v CRM',
    pl: 'Zmiany wizyt wprowadzone w CRM',
    de: 'Terminänderungen im CRM',
  },
  'notifications.crmVisitsHint': {
    en: 'Confirmation, move and cancellation when your team changes a visit. Never for visits in the past.',
    ru: 'Подтверждение, перенос и отмена, когда визит меняет ваша команда. Для прошедших визитов не отправляется.',
    cs: 'Potvrzení, přesun a zrušení, když návštěvu změní váš tým. U minulých návštěv se neodesílá.',
    pl: 'Potwierdzenie, przeniesienie i anulowanie, gdy Twój zespół zmienia wizytę. Nie dotyczy wizyt z przeszłości.',
    de: 'Bestätigung, Verschiebung und Stornierung, wenn Ihr Team einen Termin ändert. Nie für vergangene Termine.',
  },
  'notifications.birthday': {
    en: 'Birthday greetings',
    ru: 'Поздравления с днём рождения',
    cs: 'Přání k narozeninám',
    pl: 'Życzenia urodzinowe',
    de: 'Geburtstagsgrüße',
  },
  'notifications.birthdayHint': {
    en: 'Marketing: only for clients who agreed to marketing from your business, with an unsubscribe link.',
    ru: 'Маркетинг: только клиентам, согласившимся на рассылки от вашего бизнеса, со ссылкой для отписки.',
    cs: 'Marketing: jen klientům, kteří souhlasili s marketingem od vašeho podniku, s odkazem na odhlášení.',
    pl: 'Marketing: tylko dla klientów, którzy wyrazili zgodę na marketing od Twojej firmy, z linkiem do rezygnacji.',
    de: 'Marketing: nur für Kunden, die dem Marketing Ihres Unternehmens zugestimmt haben, mit Abmeldelink.',
  },
  'notifications.followup': {
    en: 'Thank-you note after a visit',
    ru: 'Благодарность после визита',
    cs: 'Poděkování po návštěvě',
    pl: 'Podziękowanie po wizycie',
    de: 'Dankesnachricht nach dem Termin',
  },
  'notifications.followupHint': {
    en: 'Marketing: the day after a completed visit, only for clients who agreed to marketing, with an unsubscribe link.',
    ru: 'Маркетинг: на следующий день после визита, только клиентам с согласием на рассылки, со ссылкой для отписки.',
    cs: 'Marketing: den po dokončené návštěvě, jen klientům se souhlasem s marketingem, s odkazem na odhlášení.',
    pl: 'Marketing: dzień po zakończonej wizycie, tylko dla klientów ze zgodą na marketing, z linkiem do rezygnacji.',
    de: 'Marketing: am Tag nach einem abgeschlossenen Termin, nur für Kunden mit Marketing-Einwilligung, mit Abmeldelink.',
  },
  'notifications.reminderTime': { en: 'Reminder time', ru: 'Время напоминания', cs: 'Čas připomínky', pl: 'Godzina przypomnienia', de: 'Erinnerungszeit' },
  'notifications.reminderTimeHint': {
    en: 'Local time on the day before the visit.',
    ru: 'Местное время за день до визита.',
    cs: 'Místní čas den před návštěvou.',
    pl: 'Czas lokalny w dniu poprzedzającym wizytę.',
    de: 'Ortszeit am Tag vor dem Termin.',
  },
  'notifications.timezone': { en: 'Business timezone', ru: 'Часовой пояс бизнеса', cs: 'Časové pásmo podniku', pl: 'Strefa czasowa firmy', de: 'Zeitzone des Unternehmens' },
  'notifications.saved': { en: 'Settings saved.', ru: 'Настройки сохранены.', cs: 'Nastavení uloženo.', pl: 'Ustawienia zapisane.', de: 'Einstellungen gespeichert.' },
  'notifications.saveError': {
    en: 'Could not save notification settings.',
    ru: 'Не удалось сохранить настройки уведомлений.',
    cs: 'Nastavení oznámení se nepodařilo uložit.',
    pl: 'Nie udało się zapisać ustawień powiadomień.',
    de: 'Die Benachrichtigungseinstellungen konnten nicht gespeichert werden.',
  },
  'notifications.testTitle': { en: 'Test delivery', ru: 'Тестовая доставка', cs: 'Testovací doručení', pl: 'Test dostarczania', de: 'Zustellungstest' },
  'notifications.testDescription': {
    en: 'The button uses the local capture transport: it shows what would be sent and never contacts a provider.',
    ru: 'Тестовое письмо никуда не уходит: вы увидите, что было бы отправлено, а провайдер не используется.',
    cs: 'Testovací e-mail nikam neodchází: uvidíte, co by se odeslalo, a poskytovatel se nepoužije.',
    pl: 'Testowy e-mail nigdzie nie jest wysyłany: zobaczysz, co zostałoby wysłane, a dostawca nie jest używany.',
    de: 'Die Test-E-Mail wird nirgendwohin gesendet: Sie sehen, was versendet würde, und der Anbieter wird nicht verwendet.',
  },
  'notifications.testRun': { en: 'Run test', ru: 'Проверить', cs: 'Otestovat', pl: 'Uruchom test', de: 'Test starten' },
  'notifications.testRunning': { en: 'Testing...', ru: 'Проверка...', cs: 'Testování...', pl: 'Testowanie...', de: 'Wird getestet ...' },
  'notifications.testCaptured': {
    en: 'Captured locally — not sent',
    ru: 'Перехвачено локально — не отправлено',
    cs: 'Zachyceno lokálně — neodesláno',
    pl: 'Przechwycono lokalnie — nie wysłano',
    de: 'Lokal erfasst – nicht gesendet',
  },
  'notifications.testStatus': { en: 'Status', ru: 'Статус', cs: 'Stav', pl: 'Status', de: 'Status' },
  'notifications.testProvider': { en: 'Transport', ru: 'Транспорт', cs: 'Transport', pl: 'Transport', de: 'Transport' },
  'notifications.testRecipient': { en: 'Recipient', ru: 'Получатель', cs: 'Příjemce', pl: 'Odbiorca', de: 'Empfänger' },
  'notifications.testSubject': { en: 'Subject', ru: 'Тема', cs: 'Předmět', pl: 'Temat', de: 'Betreff' },
  'notifications.testPreview': { en: 'Preview', ru: 'Предпросмотр', cs: 'Náhled', pl: 'Podgląd', de: 'Vorschau' },
  'notifications.testError': {
    en: 'Could not run the test.',
    ru: 'Не удалось выполнить проверку.',
    cs: 'Test se nepodařilo spustit.',
    pl: 'Nie udało się uruchomić testu.',
    de: 'Der Test konnte nicht gestartet werden.',
  },
  'notifications.delivery.title': { en: 'Delivery log', ru: 'Журнал доставки', cs: 'Protokol doručení', pl: 'Dziennik dostarczania', de: 'Zustellprotokoll' },
  'notifications.delivery.description': {
    en: 'Recent messages and provider errors for this business.',
    ru: 'Последние сообщения и ошибки провайдера по этому бизнесу.',
    cs: 'Nedávné zprávy a chyby poskytovatele pro tento podnik.',
    pl: 'Ostatnie wiadomości i błędy dostawcy dla tej firmy.',
    de: 'Letzte Nachrichten und Anbieterfehler für dieses Unternehmen.',
  },
  'notifications.delivery.empty': {
    en: 'No deliveries yet.',
    ru: 'Доставок пока нет.',
    cs: 'Zatím žádná doručení.',
    pl: 'Brak dostarczeń.',
    de: 'Noch keine Zustellungen.',
  },
  'notifications.delivery.recipient': { en: 'Recipient', ru: 'Получатель', cs: 'Příjemce', pl: 'Odbiorca', de: 'Empfänger' },
  'notifications.delivery.attempts': { en: 'Attempts', ru: 'Попытки', cs: 'Pokusy', pl: 'Próby', de: 'Versuche' },
  'notifications.delivery.error': { en: 'Error', ru: 'Ошибка', cs: 'Chyba', pl: 'Błąd', de: 'Fehler' },
  'notifications.delivery.retry': { en: 'Retry', ru: 'Повторить', cs: 'Zopakovat', pl: 'Ponów', de: 'Wiederholen' },
  'notifications.delivery.retrying': { en: 'Retrying...', ru: 'Повтор...', cs: 'Opakování...', pl: 'Ponawianie...', de: 'Wird wiederholt ...' },
  'notifications.delivery.retryQueued': {
    en: 'Retry queued. We will try to send it again shortly.',
    ru: 'Повтор поставлен в очередь. Скоро попробуем отправить снова.',
    cs: 'Opakování zařazeno do fronty. Brzy to zkusíme odeslat znovu.',
    pl: 'Ponowienie dodano do kolejki. Wkrótce spróbujemy wysłać ponownie.',
    de: 'Wiederholung in die Warteschlange gestellt. Wir versuchen es in Kürze erneut.',
  },
  'notifications.delivery.retryError': {
    en: 'Could not retry this delivery.',
    ru: 'Не удалось повторить эту доставку.',
    cs: 'Toto doručení se nepodařilo zopakovat.',
    pl: 'Nie udało się ponowić tego dostarczenia.',
    de: 'Diese Zustellung konnte nicht wiederholt werden.',
  },
  'notifications.delivery.statusFilter': { en: 'Status', ru: 'Статус', cs: 'Stav', pl: 'Status', de: 'Status' },
  'notifications.delivery.allStatuses': { en: 'All statuses', ru: 'Все статусы', cs: 'Všechny stavy', pl: 'Wszystkie statusy', de: 'Alle Status' },
  'notifications.delivery.page': { en: 'Page', ru: 'Страница', cs: 'Strana', pl: 'Strona', de: 'Seite' },
  'notifications.delivery.previous': { en: 'Previous', ru: 'Назад', cs: 'Předchozí', pl: 'Poprzednia', de: 'Zurück' },
  'notifications.delivery.next': { en: 'Next', ru: 'Вперёд', cs: 'Další', pl: 'Następna', de: 'Weiter' },
  'notifications.delivery.loadError': {
    en: 'Could not load the delivery log.',
    ru: 'Не удалось загрузить журнал доставки.',
    cs: 'Protokol doručení se nepodařilo načíst.',
    pl: 'Nie udało się wczytać dziennika dostarczania.',
    de: 'Das Zustellprotokoll konnte nicht geladen werden.',
  },
  'notifications.delivery.kind.created': {
    en: 'Booking created',
    ru: 'Запись создана',
    cs: 'Rezervace vytvořena',
    pl: 'Rezerwacja utworzona',
    de: 'Buchung erstellt',
  },
  'notifications.delivery.kind.changed': {
    en: 'Booking changed',
    ru: 'Запись перенесена',
    cs: 'Rezervace změněna',
    pl: 'Rezerwacja zmieniona',
    de: 'Buchung geändert',
  },
  'notifications.delivery.kind.cancelled': {
    en: 'Booking cancelled',
    ru: 'Запись отменена',
    cs: 'Rezervace zrušena',
    pl: 'Rezerwacja anulowana',
    de: 'Buchung storniert',
  },
  'notifications.delivery.kind.reminder': {
    en: 'Reminder',
    ru: 'Напоминание',
    cs: 'Připomínka',
    pl: 'Przypomnienie',
    de: 'Erinnerung',
  },
  'notifications.delivery.status.pending': { en: 'Pending', ru: 'В очереди', cs: 'Čeká', pl: 'Oczekuje', de: 'Ausstehend' },
  'notifications.delivery.status.processing': { en: 'Sending', ru: 'Отправляется', cs: 'Odesílá se', pl: 'Wysyłanie', de: 'Wird gesendet' },
  'notifications.delivery.status.sent': { en: 'Sent', ru: 'Отправлено', cs: 'Odesláno', pl: 'Wysłano', de: 'Gesendet' },
  'notifications.delivery.status.captured': {
    en: 'Captured (not sent)',
    ru: 'Перехвачено (не отправлено)',
    cs: 'Zachyceno (neodesláno)',
    pl: 'Przechwycono (nie wysłano)',
    de: 'Erfasst (nicht gesendet)',
  },
  'notifications.delivery.status.skipped': { en: 'Skipped', ru: 'Пропущено', cs: 'Přeskočeno', pl: 'Pominięto', de: 'Übersprungen' },
  'notifications.delivery.status.failed': { en: 'Failed', ru: 'Ошибка', cs: 'Selhalo', pl: 'Niepowodzenie', de: 'Fehlgeschlagen' },
  'notifications.delivery.status.cancelled': { en: 'Cancelled', ru: 'Отменено', cs: 'Zrušeno', pl: 'Anulowano', de: 'Storniert' },

  'questionnairePage.title': { en: 'Questionnaire', ru: 'Анкета', cs: 'Dotazník', pl: 'Kwestionariusz', de: 'Fragebogen' },
  'questionnairePage.linkUnavailableTitle': {
    en: 'This link is unavailable',
    ru: 'Эта ссылка недоступна',
    cs: 'Tento odkaz není dostupný',
    pl: 'Ten link jest niedostępny',
    de: 'Dieser Link ist nicht verfügbar',
  },
  'questionnairePage.linkUnavailableText': {
    en: 'The link may have expired or already been used. Ask the business for a new one.',
    ru: 'Ссылка могла устареть или уже использоваться. Попросите салон прислать новую.',
    cs: 'Odkaz mohl vypršet nebo už byl použit. Požádejte firmu o nový.',
    pl: 'Link mógł wygasnąć lub został już użyty. Poproś firmę o nowy.',
    de: 'Der Link ist möglicherweise abgelaufen oder wurde bereits verwendet. Bitten Sie das Unternehmen um einen neuen.',
  },
  'questionnairePage.version': { en: 'Version', ru: 'Версия', cs: 'Verze', pl: 'Wersja', de: 'Version' },
  'questionnairePage.validUntil': { en: 'Valid until', ru: 'Действует до', cs: 'Platný do', pl: 'Ważny do', de: 'Gültig bis' },
  'questionnaireUploads.title': {
    en: 'Files (optional)',
    ru: 'Файлы (необязательно)',
    cs: 'Soubory (nepovinné)',
    pl: 'Pliki (opcjonalnie)',
    de: 'Dateien (optional)',
  },
  'questionnaireUploads.hint': {
    en: 'Photos or documents for the salon: images and PDF, at most 5 files of 10 MB each.',
    ru: 'Фото или документы для салона: изображения и PDF, не больше 5 файлов по 10 МБ.',
    cs: 'Fotky nebo dokumenty pro salon: obrázky a PDF, nejvýše 5 souborů po 10 MB.',
    pl: 'Zdjęcia lub dokumenty dla salonu: obrazy i PDF, najwyżej 5 plików po 10 MB.',
    de: 'Fotos oder Dokumente für den Salon: Bilder und PDF, höchstens 5 Dateien mit je 10 MB.',
  },
  'questionnaireUploads.pick': {
    en: 'Attach files',
    ru: 'Приложить файлы',
    cs: 'Přiložit soubory',
    pl: 'Dołącz pliki',
    de: 'Dateien anhängen',
  },
  'questionnaireUploads.needConsent': {
    en: 'Tick the consent above to attach files.',
    ru: 'Чтобы приложить файлы, отметьте согласие выше.',
    cs: 'Pro přiložení souborů zaškrtněte souhlas výše.',
    pl: 'Aby dołączyć pliki, zaznacz zgodę powyżej.',
    de: 'Bitte stimmen Sie oben zu, um Dateien anzuhängen.',
  },
  'questionnaireUploads.wrongType': {
    en: 'only JPEG, PNG, WebP or PDF files can be attached.',
    ru: 'можно приложить только JPEG, PNG, WebP или PDF.',
    cs: 'lze přiložit jen JPEG, PNG, WebP nebo PDF.',
    pl: 'można dołączyć tylko JPEG, PNG, WebP lub PDF.',
    de: 'nur JPEG, PNG, WebP oder PDF können angehängt werden.',
  },
  'questionnaireUploads.tooLarge': {
    en: 'a file can be up to 10 MB.',
    ru: 'файл может быть не больше 10 МБ.',
    cs: 'soubor může mít nejvýše 10 MB.',
    pl: 'plik może mieć najwyżej 10 MB.',
    de: 'eine Datei darf höchstens 10 MB groß sein.',
  },
  'questionnaireUploads.tooMany': {
    en: 'At most 5 files can be attached.',
    ru: 'Можно приложить не больше 5 файлов.',
    cs: 'Lze přiložit nejvýše 5 souborů.',
    pl: 'Można dołączyć najwyżej 5 plików.',
    de: 'Es können höchstens 5 Dateien angehängt werden.',
  },
  'questionnaireUploads.uploading': {
    en: 'Uploading…',
    ru: 'Загружаем…',
    cs: 'Nahráváme…',
    pl: 'Przesyłanie…',
    de: 'Wird hochgeladen…',
  },
  'questionnaireUploads.failed': {
    en: 'The file could not be uploaded. Try again.',
    ru: 'Файл не загрузился. Попробуйте ещё раз.',
    cs: 'Soubor se nepodařilo nahrát. Zkuste to znovu.',
    pl: 'Nie udało się przesłać pliku. Spróbuj ponownie.',
    de: 'Die Datei konnte nicht hochgeladen werden. Bitte erneut versuchen.',
  },
  'questionnairePage.healthConsent': {
    en: 'I agree that the salon processes the data from this questionnaire, including health data, to provide the service. I can withdraw this consent at any time by contacting the salon.',
    ru: 'Даю согласие салону на обработку данных из этой анкеты, включая данные о здоровье, для оказания услуги. Согласие можно в любой момент отозвать, обратившись в салон.',
    cs: 'Souhlasím, aby salon zpracoval údaje z tohoto dotazníku, včetně údajů o zdraví, pro poskytnutí služby. Souhlas mohu kdykoli odvolat u salonu.',
    pl: 'Wyrażam zgodę na przetwarzanie przez salon danych z tej ankiety, w tym danych o zdrowiu, w celu wykonania usługi. Zgodę mogę w każdej chwili wycofać, kontaktując się z salonem.',
    de: 'Ich willige ein, dass der Salon die Angaben aus diesem Fragebogen, einschließlich Gesundheitsdaten, zur Erbringung der Leistung verarbeitet. Ich kann diese Einwilligung jederzeit gegenüber dem Salon widerrufen.',
  },
  'questionnairePage.error.consentRequired': {
    en: 'Tick the consent to send the questionnaire.',
    ru: 'Чтобы отправить анкету, отметьте согласие.',
    cs: 'Pro odeslání dotazníku zaškrtněte souhlas.',
    pl: 'Aby wysłać ankietę, zaznacz zgodę.',
    de: 'Bitte stimmen Sie zu, um den Fragebogen zu senden.',
  },
  'questionnairePage.draftHint': {
    en: 'Answers are kept in this browser tab until you send them.',
    ru: 'Ответы сохраняются в этой вкладке браузера до отправки.',
    cs: 'Odpovědi se v této kartě prohlížeče ukládají do odeslání.',
    pl: 'Odpowiedzi są przechowywane w tej karcie przeglądarki do momentu wysłania.',
    de: 'Die Antworten bleiben in diesem Browser-Tab gespeichert, bis Sie sie senden.',
  },
  'questionnairePage.required': { en: 'Required', ru: 'Обязательный', cs: 'Povinné', pl: 'Wymagane', de: 'Pflichtfeld' },
  'questionnairePage.yes': { en: 'Yes', ru: 'Да', cs: 'Ano', pl: 'Tak', de: 'Ja' },
  'questionnairePage.no': { en: 'No', ru: 'Нет', cs: 'Ne', pl: 'Nie', de: 'Nein' },
  'questionnairePage.maxSelected': { en: 'Choose no more than', ru: 'Выберите не более', cs: 'Vyberte nejvýše', pl: 'Wybierz nie więcej niż', de: 'Wählen Sie höchstens' },
  'questionnairePage.textPlaceholder': { en: 'Your answer', ru: 'Ваш ответ', cs: 'Vaše odpověď', pl: 'Twoja odpowiedź', de: 'Ihre Antwort' },
  'questionnairePage.submit': { en: 'Send answers', ru: 'Отправить ответы', cs: 'Odeslat odpovědi', pl: 'Wyślij odpowiedzi', de: 'Antworten senden' },
  'questionnairePage.submitting': { en: 'Sending...', ru: 'Отправка...', cs: 'Odesílání...', pl: 'Wysyłanie...', de: 'Wird gesendet ...' },
  'questionnairePage.submitError': {
    en: 'Could not send the answers.',
    ru: 'Не удалось отправить ответы.',
    cs: 'Odpovědi se nepodařilo odeslat.',
    pl: 'Nie udało się wysłać odpowiedzi.',
    de: 'Die Antworten konnten nicht gesendet werden.',
  },
  'questionnairePage.checkAnswers': {
    en: 'Check the marked answers.',
    ru: 'Проверьте отмеченные ответы.',
    cs: 'Zkontrolujte označené odpovědi.',
    pl: 'Sprawdź zaznaczone odpowiedzi.',
    de: 'Prüfen Sie die markierten Antworten.',
  },
  'questionnairePage.savedTitle': { en: 'Thank you', ru: 'Спасибо', cs: 'Děkujeme', pl: 'Dziękujemy', de: 'Vielen Dank' },
  'questionnairePage.savedText': {
    en: 'Your answers were sent to the business.',
    ru: 'Ваши ответы отправлены салону.',
    cs: 'Vaše odpovědi byly firmě odeslány.',
    pl: 'Twoje odpowiedzi zostały wysłane do firmy.',
    de: 'Ihre Antworten wurden an das Unternehmen gesendet.',
  },
  'questionnairePage.alreadySubmittedTitle': { en: 'Already submitted', ru: 'Уже отправлено', cs: 'Již odesláno', pl: 'Już wysłano', de: 'Bereits gesendet' },
  'questionnairePage.alreadySubmittedText': {
    en: 'This questionnaire has already been answered. You can close this page.',
    ru: 'Эта анкета уже заполнена. Страницу можно закрыть.',
    cs: 'Tento dotazník už byl vyplněn. Stránku můžete zavřít.',
    pl: 'Ten kwestionariusz został już wypełniony. Możesz zamknąć tę stronę.',
    de: 'Dieser Fragebogen wurde bereits ausgefüllt. Sie können diese Seite schließen.',
  },
  'questionnairePage.sentAt': { en: 'Sent', ru: 'Отправлено', cs: 'Odesláno', pl: 'Wysłano', de: 'Gesendet' },
  'questionnairePage.error.required': {
    en: 'Answer this question.',
    ru: 'Ответьте на этот вопрос.',
    cs: 'Odpovězte na tuto otázku.',
    pl: 'Odpowiedz na to pytanie.',
    de: 'Beantworten Sie diese Frage.',
  },
  'questionnairePage.error.tooLong': {
    en: 'The answer is too long.',
    ru: 'Ответ слишком длинный.',
    cs: 'Odpověď je příliš dlouhá.',
    pl: 'Odpowiedź jest za długa.',
    de: 'Die Antwort ist zu lang.',
  },
  'questionnairePage.error.invalidText': {
    en: 'Use plain text without control characters.',
    ru: 'Используйте обычный текст без управляющих символов.',
    cs: 'Použijte prostý text bez řídicích znaků.',
    pl: 'Użyj zwykłego tekstu bez znaków sterujących.',
    de: 'Verwenden Sie einfachen Text ohne Steuerzeichen.',
  },
  'questionnairePage.error.expectedText': { en: 'Enter text.', ru: 'Введите текст.', cs: 'Zadejte text.', pl: 'Wpisz tekst.', de: 'Geben Sie Text ein.' },
  'questionnairePage.error.invalidOption': {
    en: 'Choose one of the offered options.',
    ru: 'Выберите один из предложенных вариантов.',
    cs: 'Vyberte jednu z nabízených možností.',
    pl: 'Wybierz jedną z proponowanych opcji.',
    de: 'Wählen Sie eine der angebotenen Optionen.',
  },
  'questionnairePage.error.tooMany': {
    en: 'Too many options selected.',
    ru: 'Выбрано слишком много вариантов.',
    cs: 'Vybráno příliš mnoho možností.',
    pl: 'Wybrano zbyt wiele opcji.',
    de: 'Es wurden zu viele Optionen ausgewählt.',
  },
  'questionnairePage.error.duplicate': {
    en: 'The same option is selected twice.',
    ru: 'Один вариант выбран дважды.',
    cs: 'Stejná možnost je vybrána dvakrát.',
    pl: 'Ta sama opcja została wybrana dwukrotnie.',
    de: 'Dieselbe Option wurde zweimal ausgewählt.',
  },
  'questionnairePage.error.expectedBoolean': {
    en: 'Choose yes or no.',
    ru: 'Выберите «да» или «нет».',
    cs: 'Vyberte ano nebo ne.',
    pl: 'Wybierz tak lub nie.',
    de: 'Wählen Sie Ja oder Nein.',
  },
  'questionnairePage.error.tooLarge': {
    en: 'The answers are too long.',
    ru: 'Ответы слишком длинные.',
    cs: 'Odpovědi jsou příliš dlouhé.',
    pl: 'Odpowiedzi są za długie.',
    de: 'Die Antworten sind zu lang.',
  },
  'questionnairePage.error.unexpected': {
    en: 'This answer format is not supported.',
    ru: 'Этот формат ответа не поддерживается.',
    cs: 'Tento formát odpovědi není podporován.',
    pl: 'Ten format odpowiedzi nie jest obsługiwany.',
    de: 'Dieses Antwortformat wird nicht unterstützt.',
  },
  'questionnairePage.error.generic': {
    en: 'Check this answer.',
    ru: 'Проверьте этот ответ.',
    cs: 'Zkontrolujte tuto odpověď.',
    pl: 'Sprawdź tę odpowiedź.',
    de: 'Prüfen Sie diese Antwort.',
  },

  'questionnaireAnswers.title': { en: 'Questionnaire', ru: 'Анкета', cs: 'Dotazník', pl: 'Kwestionariusz', de: 'Fragebogen' },
  'questionnaireAnswers.version': { en: 'Version', ru: 'Версия', cs: 'Verze', pl: 'Wersja', de: 'Version' },
  'questionnaireAnswers.submittedAt': { en: 'Completed', ru: 'Заполнена', cs: 'Vyplněno', pl: 'Wypełniono', de: 'Ausgefüllt' },
  'questionnaireAnswers.noAccess': {
    en: 'You do not have access to this questionnaire.',
    ru: 'Нет доступа к этой анкете.',
    cs: 'K tomuto dotazníku nemáte přístup.',
    pl: 'Nie masz dostępu do tego kwestionariusza.',
    de: 'Sie haben keinen Zugriff auf diesen Fragebogen.',
  },
  'questionnaireAnswers.loadError': {
    en: 'Could not load the questionnaire answers.',
    ru: 'Не удалось загрузить ответы анкеты.',
    cs: 'Odpovědi z dotazníku se nepodařilo načíst.',
    pl: 'Nie udało się wczytać odpowiedzi z kwestionariusza.',
    de: 'Die Antworten des Fragebogens konnten nicht geladen werden.',
  },
  'questionnaireLink.hint': {
    en: 'The guest has not filled in the questionnaire yet. Create a link for this visit and send it to them.',
    ru: 'Гость ещё не заполнил анкету. Создайте ссылку для этого визита и отправьте её гостю.',
    cs: 'Host zatím dotazník nevyplnil. Vytvořte odkaz pro tuto návštěvu a pošlete mu ho.',
    pl: 'Gość nie wypełnił jeszcze kwestionariusza. Utwórz link dla tej wizyty i wyślij mu go.',
    de: 'Der Gast hat den Fragebogen noch nicht ausgefüllt. Erstellen Sie einen Link für diesen Termin und senden Sie ihn ihm.',
  },
  'questionnaireLink.create': { en: 'Create questionnaire link', ru: 'Создать ссылку на анкету', cs: 'Vytvořit odkaz na dotazník', pl: 'Utwórz link do kwestionariusza', de: 'Fragebogen-Link erstellen' },
  'questionnaireLink.label': { en: 'Questionnaire link', ru: 'Ссылка на анкету', cs: 'Odkaz na dotazník', pl: 'Link do kwestionariusza', de: 'Fragebogen-Link' },
  'questionnaireLink.copy': { en: 'Copy link', ru: 'Скопировать ссылку', cs: 'Zkopírovat odkaz', pl: 'Skopiuj link', de: 'Link kopieren' },
  'questionnaireLink.copied': { en: 'Link copied', ru: 'Ссылка скопирована', cs: 'Odkaz zkopírován', pl: 'Link skopiowany', de: 'Link kopiert' },
  'questionnaireLink.copyError': {
    en: 'Could not copy. Select the link and copy it manually.',
    ru: 'Не удалось скопировать. Выделите ссылку и скопируйте вручную.',
    cs: 'Kopírování se nezdařilo. Označte odkaz a zkopírujte ho ručně.',
    pl: 'Nie udało się skopiować. Zaznacz link i skopiuj go ręcznie.',
    de: 'Kopieren fehlgeschlagen. Markieren Sie den Link und kopieren Sie ihn manuell.',
  },
  'questionnaireLink.validUntil': { en: 'Valid until', ru: 'Действует до', cs: 'Platí do', pl: 'Ważny do', de: 'Gültig bis' },
  'questionnaireLink.notAvailable': {
    en: 'This service has no published questionnaire yet.',
    ru: 'У этой услуги пока нет опубликованной анкеты.',
    cs: 'Tato služba zatím nemá zveřejněný dotazník.',
    pl: 'Ta usługa nie ma jeszcze opublikowanego kwestionariusza.',
    de: 'Für diese Leistung gibt es noch keinen veröffentlichten Fragebogen.',
  },
  'questionnaireLink.error': {
    en: 'Could not create the link. Try again.',
    ru: 'Не удалось создать ссылку. Попробуйте ещё раз.',
    cs: 'Odkaz se nepodařilo vytvořit. Zkuste to znovu.',
    pl: 'Nie udało się utworzyć linku. Spróbuj ponownie.',
    de: 'Der Link konnte nicht erstellt werden. Bitte versuchen Sie es erneut.',
  },

  'gift.tab': { en: 'Gift certificates', ru: 'Подарочные сертификаты', cs: 'Dárkové certifikáty', pl: 'Certyfikaty podarunkowe', de: 'Geschenkgutscheine' },
  'gift.offersTitle': { en: 'Gift offers', ru: 'Подарочные предложения', cs: 'Dárkové nabídky', pl: 'Oferty podarunkowe', de: 'Geschenkangebote' },
  'gift.offersSubtitle': {
    en: 'Sell money certificates and visit packages through your public gift shop.',
    ru: 'Продавайте денежные сертификаты и пакеты визитов через публичный подарочный магазин.',
    cs: 'Prodávejte peněžní certifikáty a balíčky návštěv přes veřejný dárkový obchod.',
    pl: 'Sprzedawaj certyfikaty pieniężne i pakiety wizyt przez publiczny sklep z prezentami.',
    de: 'Verkaufen Sie Geldgutscheine und Terminpakete über Ihren öffentlichen Geschenkshop.',
  },
  'gift.addOffer': { en: 'Add offer', ru: 'Добавить предложение', cs: 'Přidat nabídku', pl: 'Dodaj ofertę', de: 'Angebot hinzufügen' },
  'gift.editOffer': { en: 'Edit offer', ru: 'Изменить предложение', cs: 'Upravit nabídku', pl: 'Edytuj ofertę', de: 'Angebot bearbeiten' },
  'gift.name': { en: 'Name', ru: 'Название', cs: 'Název', pl: 'Nazwa', de: 'Name' },
  'gift.description': { en: 'Description', ru: 'Описание', cs: 'Popis', pl: 'Opis', de: 'Beschreibung' },
  'gift.kind': { en: 'Type', ru: 'Тип', cs: 'Typ', pl: 'Typ', de: 'Typ' },
  'gift.kindMoney': { en: 'Money certificate', ru: 'Денежный сертификат', cs: 'Peněžní certifikát', pl: 'Certyfikat pieniężny', de: 'Geldgutschein' },
  'gift.kindPackage': { en: 'Visit package', ru: 'Пакет визитов', cs: 'Balíček návštěv', pl: 'Pakiet wizyt', de: 'Terminpaket' },
  'gift.price': { en: 'Price', ru: 'Цена', cs: 'Cena', pl: 'Cena', de: 'Preis' },
  'gift.faceValue': { en: 'Face value', ru: 'Номинал', cs: 'Nominální hodnota', pl: 'Wartość nominalna', de: 'Nennwert' },
  'gift.visitsCount': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy', pl: 'Wizyty', de: 'Termine' },
  'gift.validityDays': { en: 'Valid for, days', ru: 'Срок действия, дней', cs: 'Platnost, dní', pl: 'Ważność, dni', de: 'Gültigkeit, Tage' },
  'gift.services': { en: 'Applicable services', ru: 'Доступные услуги', cs: 'Platné služby', pl: 'Usługi objęte certyfikatem', de: 'Gültige Leistungen' },
  'gift.allServices': { en: 'All services', ru: 'Все услуги', cs: 'Všechny služby', pl: 'Wszystkie usługi', de: 'Alle Leistungen' },
  'gift.active': { en: 'On sale', ru: 'В продаже', cs: 'V prodeji', pl: 'W sprzedaży', de: 'Im Verkauf' },
  'gift.inactive': { en: 'Hidden', ru: 'Скрыто', cs: 'Skryto', pl: 'Ukryte', de: 'Ausgeblendet' },
  'gift.save': { en: 'Save', ru: 'Сохранить', cs: 'Uložit', pl: 'Zapisz', de: 'Speichern' },
  'gift.saveError': {
    en: 'Could not save the offer.',
    ru: 'Не удалось сохранить предложение.',
    cs: 'Nabídku se nepodařilo uložit.',
    pl: 'Nie udało się zapisać oferty.',
    de: 'Das Angebot konnte nicht gespeichert werden.',
  },
  'gift.saved': { en: 'Offer saved', ru: 'Предложение сохранено', cs: 'Nabídka uložena', pl: 'Oferta zapisana', de: 'Angebot gespeichert' },
  'gift.noOffers': {
    en: 'No gift offers yet. Add the first one.',
    ru: 'Подарочных предложений пока нет. Добавьте первое.',
    cs: 'Zatím žádné dárkové nabídky. Přidejte první.',
    pl: 'Brak ofert prezentowych. Dodaj pierwszą.',
    de: 'Noch keine Geschenkangebote. Fügen Sie das erste hinzu.',
  },
  'gift.publicLink': { en: 'Public gift shop', ru: 'Публичный магазин подарков', cs: 'Veřejný dárkový obchod', pl: 'Publiczny sklep z prezentami', de: 'Öffentlicher Geschenkshop' },
  'gift.publicLinkHint': {
    en: 'Share this link with clients so they can buy certificates online.',
    ru: 'Поделитесь ссылкой с клиентами, чтобы они могли купить сертификат онлайн.',
    cs: 'Sdílejte odkaz s klienty, aby si mohli certifikát koupit online.',
    pl: 'Udostępnij ten link klientom, aby mogli kupować certyfikaty online.',
    de: 'Teilen Sie diesen Link mit Kunden, damit sie Gutscheine online kaufen können.',
  },
  'gift.needSlug': {
    en: 'Set up public booking first to get a shop link.',
    ru: 'Сначала настройте публичную запись, чтобы получить ссылку на магазин.',
    cs: 'Nejprve nastavte veřejnou rezervaci, abyste získali odkaz na obchod.',
    pl: 'Najpierw skonfiguruj publiczne rezerwacje, aby uzyskać link do sklepu.',
    de: 'Richten Sie zuerst die öffentliche Buchung ein, um einen Shop-Link zu erhalten.',
  },
  'gift.copy': { en: 'Copy link', ru: 'Копировать ссылку', cs: 'Kopírovat odkaz', pl: 'Kopiuj link', de: 'Link kopieren' },
  'gift.copied': { en: 'Copied', ru: 'Скопировано', cs: 'Zkopírováno', pl: 'Skopiowano', de: 'Kopiert' },
  'gift.shopTitle': { en: 'Gift certificates', ru: 'Подарочные сертификаты', cs: 'Dárkové certifikáty', pl: 'Certyfikaty podarunkowe', de: 'Geschenkgutscheine' },
  'gift.shopSubtitle': {
    en: 'Give a certificate for a visit or a whole course of care.',
    ru: 'Подарите сертификат на один визит или целый курс ухода.',
    cs: 'Darujte certifikát na jednu návštěvu nebo celý kurz péče.',
    pl: 'Podaruj certyfikat na jedną wizytę lub cały kurs pielęgnacyjny.',
    de: 'Verschenken Sie einen Gutschein für einen Termin oder eine ganze Behandlungsreihe.',
  },
  'gift.buy': { en: 'Buy', ru: 'Купить', cs: 'Koupit', pl: 'Kup', de: 'Kaufen' },
  'gift.paymentsUnavailable': {
    en: 'Online payment is not set up yet. Please contact the salon.',
    ru: 'Онлайн-оплата пока не настроена. Пожалуйста, свяжитесь с салоном.',
    cs: 'Online platba zatím není nastavena. Kontaktujte prosím salon.',
    pl: 'Płatności online nie zostały jeszcze skonfigurowane. Skontaktuj się z salonem.',
    de: 'Die Online-Zahlung ist noch nicht eingerichtet. Bitte wenden Sie sich an den Salon.',
  },
  'gift.noOffersPublic': {
    en: 'No certificates on sale right now.',
    ru: 'Сейчас сертификаты не продаются.',
    cs: 'Momentálně nejsou certifikáty v prodeji.',
    pl: 'Obecnie nie ma certyfikatów w sprzedaży.',
    de: 'Derzeit sind keine Gutscheine im Verkauf.',
  },
  'gift.buyerName': { en: 'Your name', ru: 'Ваше имя', cs: 'Vaše jméno', pl: 'Twoje imię', de: 'Ihr Name' },
  'gift.buyerEmail': { en: 'Your email', ru: 'Ваш email', cs: 'Váš email', pl: 'Twój e-mail', de: 'Ihre E-Mail' },
  'gift.recipientName': { en: 'Recipient name', ru: 'Имя получателя', cs: 'Jméno obdarovaného', pl: 'Imię obdarowanego', de: 'Name des Beschenkten' },
  'gift.recipientEmail': { en: 'Recipient email', ru: 'Email получателя', cs: 'Email obdarovaného', pl: 'E-mail obdarowanego', de: 'E-Mail des Beschenkten' },
  'gift.message': { en: 'Message', ru: 'Сообщение', cs: 'Zpráva', pl: 'Wiadomość', de: 'Nachricht' },
  'gift.consent': {
    en: 'I agree to the processing of my personal data for this purchase.',
    ru: 'Согласен на обработку персональных данных для этой покупки.',
    cs: 'Souhlasím se zpracováním osobních údajů pro tento nákup.',
    pl: 'Wyrażam zgodę na przetwarzanie moich danych osobowych w związku z tym zakupem.',
    de: 'Ich stimme der Verarbeitung meiner personenbezogenen Daten für diesen Kauf zu.',
  },
  'gift.continue': { en: 'Continue to payment', ru: 'Перейти к оплате', cs: 'Pokračovat k platbě', pl: 'Przejdź do płatności', de: 'Weiter zur Zahlung' },
  'gift.purchaseError': {
    en: 'Could not create the order.',
    ru: 'Не удалось создать заказ.',
    cs: 'Objednávku se nepodařilo vytvořit.',
    pl: 'Nie udało się utworzyć zamówienia.',
    de: 'Die Bestellung konnte nicht erstellt werden.',
  },
  'gift.checkoutTitle': { en: 'Gift payment', ru: 'Оплата сертификата', cs: 'Platba certifikátu', pl: 'Płatność za certyfikat', de: 'Zahlung für den Gutschein' },
  'gift.checkoutText': {
    en: 'This is a sandbox payment. Confirm to complete the purchase.',
    ru: 'Это тестовая оплата. Подтвердите, чтобы завершить покупку.',
    cs: 'Toto je testovací platba. Potvrďte dokončení nákupu.',
    pl: 'To płatność testowa. Potwierdź, aby sfinalizować zakup.',
    de: 'Dies ist eine Testzahlung. Bestätigen Sie, um den Kauf abzuschließen.',
  },
  'gift.pay': { en: 'Confirm payment', ru: 'Подтвердить оплату', cs: 'Potvrdit platbu', pl: 'Potwierdź płatność', de: 'Zahlung bestätigen' },
  'gift.fail': { en: 'Decline payment', ru: 'Отклонить оплату', cs: 'Zamítnout platbu', pl: 'Odrzuć płatność', de: 'Zahlung ablehnen' },
  'gift.alreadySettled': {
    en: 'This payment is already settled.',
    ru: 'Эта оплата уже обработана.',
    cs: 'Tato platba je již vyřízena.',
    pl: 'Ta płatność została już rozliczona.',
    de: 'Diese Zahlung wurde bereits abgewickelt.',
  },
  'gift.returnTitle': { en: 'Gift order', ru: 'Заказ сертификата', cs: 'Objednávka certifikátu', pl: 'Zamówienie certyfikatu', de: 'Gutscheinbestellung' },
  'gift.paidTitle': { en: 'Certificate issued', ru: 'Сертификат выпущен', cs: 'Certifikát vystaven', pl: 'Certyfikat wystawiony', de: 'Gutschein ausgestellt' },
  'gift.paidText': {
    en: 'We issued the certificate and linked it to this page. Keep the link.',
    ru: 'Сертификат выпущен и привязан к этой странице. Сохраните ссылку.',
    cs: 'Certifikát byl vystaven a propojen s touto stránkou. Uložte si odkaz.',
    pl: 'Certyfikat został wystawiony i powiązany z tą stroną. Zachowaj link.',
    de: 'Der Gutschein wurde ausgestellt und mit dieser Seite verknüpft. Bewahren Sie den Link auf.',
  },
  'gift.pendingTitle': { en: 'Waiting for payment', ru: 'Ожидаем оплату', cs: 'Čeká se na platbu', pl: 'Oczekiwanie na płatność', de: 'Warten auf Zahlung' },
  'gift.pendingText': {
    en: 'The payment has not arrived yet. Check again in a moment.',
    ru: 'Оплата ещё не поступила. Проверьте через минуту.',
    cs: 'Platba zatím nedorazila. Zkontrolujte za chvíli.',
    pl: 'Płatność jeszcze nie dotarła. Sprawdź ponownie za chwilę.',
    de: 'Die Zahlung ist noch nicht eingegangen. Prüfen Sie es in einem Moment erneut.',
  },
  'gift.failedTitle': { en: 'Payment failed', ru: 'Оплата не прошла', cs: 'Platba selhala', pl: 'Płatność nie powiodła się', de: 'Zahlung fehlgeschlagen' },
  'gift.failedText': {
    en: 'The certificate was not issued. Return to the shop to try again.',
    ru: 'Сертификат не выпущен. Вернитесь в магазин и попробуйте снова.',
    cs: 'Certifikát nebyl vystaven. Vraťte se do obchodu a zkuste to znovu.',
    pl: 'Certyfikat nie został wystawiony. Wróć do sklepu i spróbuj ponownie.',
    de: 'Der Gutschein wurde nicht ausgestellt. Kehren Sie zum Shop zurück und versuchen Sie es erneut.',
  },
  'gift.expiredTitle': { en: 'Order expired', ru: 'Заказ истёк', cs: 'Objednávka vypršela', pl: 'Zamówienie wygasło', de: 'Bestellung abgelaufen' },
  'gift.expiredText': {
    en: 'The payment window closed. Start a new purchase.',
    ru: 'Время на оплату истекло. Оформите покупку заново.',
    cs: 'Čas na platbu vypršel. Vytvořte novou objednávku.',
    pl: 'Czas na płatność minął. Złóż nowe zamówienie.',
    de: 'Das Zahlungsfenster wurde geschlossen. Starten Sie einen neuen Kauf.',
  },
  'gift.reconcileTitle': { en: 'Checking payment', ru: 'Проверяем оплату', cs: 'Kontrola platby', pl: 'Sprawdzanie płatności', de: 'Zahlung wird geprüft' },
  'gift.reconcileText': {
    en: 'The provider has not answered yet. Refresh the status in a moment.',
    ru: 'Провайдер ещё не ответил. Обновите статус через минуту.',
    cs: 'Poskytovatel zatím neodpověděl. Obnovte stav za chvíli.',
    pl: 'Operator płatności jeszcze nie odpowiedział. Odśwież status za chwilę.',
    de: 'Der Anbieter hat noch nicht geantwortet. Aktualisieren Sie den Status in einem Moment.',
  },
  'gift.code': { en: 'Certificate code', ru: 'Код сертификата', cs: 'Kód certifikátu', pl: 'Kod certyfikatu', de: 'Gutscheincode' },
  'gift.codeHint': {
    en: 'Enter the code from the certificate. The current balance is calculated automatically.',
    ru: 'Введите код с сертификата. Текущий баланс рассчитывается автоматически.',
    cs: 'Zadejte kód z certifikátu. Aktuální zůstatek se vypočítá automaticky.',
    pl: 'Wpisz kod z certyfikatu. Aktualne saldo zostanie obliczone automatycznie.',
    de: 'Geben Sie den Code vom Gutschein ein. Das aktuelle Guthaben wird automatisch berechnet.',
  },
  'gift.balance': { en: 'Balance', ru: 'Баланс', cs: 'Zůstatek', pl: 'Saldo', de: 'Guthaben' },
  'gift.visitsLeft': { en: 'Visits left', ru: 'Осталось визитов', cs: 'Zbývá návštěv', pl: 'Pozostałe wizyty', de: 'Verbleibende Termine' },
  'gift.validUntil': { en: 'Valid until', ru: 'Действует до', cs: 'Platí do', pl: 'Ważny do', de: 'Gültig bis' },
  'gift.invalidLink': {
    en: 'This link is not valid. Ask the salon for a new one.',
    ru: 'Ссылка недействительна. Попросите салон прислать новую.',
    cs: 'Tento odkaz není platný. Požádejte salon o nový.',
    pl: 'Ten link jest nieprawidłowy. Poproś salon o nowy.',
    de: 'Dieser Link ist ungültig. Fragen Sie den Salon nach einem neuen.',
  },
  'gift.loadError': {
    en: 'Could not load the gift data.',
    ru: 'Не удалось загрузить данные сертификата.',
    cs: 'Dárková data se nepodařilo načíst.',
    pl: 'Nie udało się wczytać danych certyfikatu.',
    de: 'Die Gutscheindaten konnten nicht geladen werden.',
  },
  'gift.checkAgain': { en: 'Check again', ru: 'Проверить снова', cs: 'Zkontrolovat znovu', pl: 'Sprawdź ponownie', de: 'Erneut prüfen' },
  'gift.amountToUse': { en: 'Amount to use', ru: 'Сумма к списанию', cs: 'Částka k čerpání', pl: 'Kwota do wykorzystania', de: 'Einzulösender Betrag' },
  'gift.amountHint': {
    en: 'Leave empty to apply the maximum available for this visit.',
    ru: 'Оставьте пустым, чтобы списать максимум, доступный для этого визита.',
    cs: 'Nechte prázdné pro maximální částku dostupnou pro tuto návštěvu.',
    pl: 'Pozostaw puste, aby zastosować maksymalną kwotę dostępną dla tej wizyty.',
    de: 'Leer lassen, um den maximal verfügbaren Betrag für diesen Termin anzuwenden.',
  },
  'gift.useGift': { en: 'Apply gift certificate', ru: 'Применить сертификат', cs: 'Použít certifikát', pl: 'Zastosuj certyfikat', de: 'Gutschein einlösen' },
  'gift.lookup': { en: 'Find', ru: 'Найти', cs: 'Najít', pl: 'Znajdź', de: 'Suchen' },
  'gift.lookupHint': {
    en: 'Find a certificate by its code.',
    ru: 'Найдите сертификат по коду.',
    cs: 'Najděte certifikát podle kódu.',
    pl: 'Znajdź certyfikat po kodzie.',
    de: 'Suchen Sie einen Gutschein anhand seines Codes.',
  },
  'gift.notFound': {
    en: 'No certificate found for this code.',
    ru: 'Сертификат с таким кодом не найден.',
    cs: 'Certifikát s tímto kódem nebyl nalezen.',
    pl: 'Nie znaleziono certyfikatu o tym kodzie.',
    de: 'Für diesen Code wurde kein Gutschein gefunden.',
  },
  'gift.applyError': {
    en: 'Could not apply the certificate.',
    ru: 'Не удалось применить сертификат.',
    cs: 'Certifikát se nepodařilo použít.',
    pl: 'Nie udało się zastosować certyfikatu.',
    de: 'Der Gutschein konnte nicht eingelöst werden.',
  },
  'gift.remove': { en: 'Remove', ru: 'Убрать', cs: 'Odebrat', pl: 'Usuń', de: 'Entfernen' },
  'gift.loyaltyDisabled': {
    en: 'Loyalty points cannot be combined with a gift certificate.',
    ru: 'Баллы лояльности нельзя сочетать с подарочным сертификатом.',
    cs: 'Věrnostní body nelze kombinovat s dárkovým certifikátem.',
    pl: 'Punktów lojalnościowych nie można łączyć z certyfikatem podarunkowym.',
    de: 'Treuepunkte können nicht mit einem Geschenkgutschein kombiniert werden.',
  },
  'gift.savedGiftWarning': {
    en: 'The visit was saved, but the certificate was not applied.',
    ru: 'Визит сохранён, но сертификат не применён.',
    cs: 'Návštěva byla uložena, ale certifikát nebyl použit.',
    pl: 'Wizyta została zapisana, ale certyfikat nie został zastosowany.',
    de: 'Der Termin wurde gespeichert, aber der Gutschein wurde nicht eingelöst.',
  },
  'gift.forService': { en: 'For service', ru: 'На услугу', cs: 'Na službu', pl: 'Na usługę', de: 'Für Leistung' },
  'gift.anyService': { en: 'Any service', ru: 'Любая услуга', cs: 'Libovolná služba', pl: 'Dowolna usługa', de: 'Beliebige Leistung' },
  'gift.visitsUnit': { en: 'visits', ru: 'визитов', cs: 'návštěv', pl: 'wizyt', de: 'Termine' },
  'gift.issuedBy': { en: 'Issued by', ru: 'Кем выпущен', cs: 'Vystavil', pl: 'Wystawił(a)', de: 'Ausgestellt von' },
  'gift.recipient': { en: 'Recipient', ru: 'Получатель', cs: 'Příjemce', pl: 'Odbiorca', de: 'Empfänger' },
  'gift.status.active': { en: 'Active', ru: 'Активен', cs: 'Aktivní', pl: 'Aktywny', de: 'Aktiv' },
  'gift.status.exhausted': { en: 'Used up', ru: 'Использован', cs: 'Vyčerpán', pl: 'Wykorzystany', de: 'Aufgebraucht' },
  'gift.status.expired': { en: 'Expired', ru: 'Истёк', cs: 'Vypršel', pl: 'Wygasł', de: 'Abgelaufen' },
  'gift.status.cancelled': { en: 'Cancelled', ru: 'Отменён', cs: 'Zrušen', pl: 'Anulowany', de: 'Storniert' },
  'gift.certificatesTitle': {
    en: 'Issued certificates',
    ru: 'Выпущенные сертификаты',
    cs: 'Vystavené certifikáty',
    pl: 'Wystawione certyfikaty',
    de: 'Ausgestellte Gutscheine',
  },
  'gift.certificatesSubtitle': {
    en: 'Balances are calculated from the ledger and cannot be edited by hand.',
    ru: 'Балансы рассчитываются по журналу и не редактируются вручную.',
    cs: 'Zůstatky se počítají z deníku a nelze je ručně upravovat.',
    pl: 'Salda są obliczane na podstawie rejestru i nie można ich edytować ręcznie.',
    de: 'Guthaben werden aus dem Journal berechnet und können nicht manuell bearbeitet werden.',
  },
  'gift.noCertificates': {
    en: 'No certificates yet.',
    ru: 'Сертификатов пока нет.',
    cs: 'Zatím žádné certifikáty.',
    pl: 'Brak certyfikatów.',
    de: 'Noch keine Gutscheine.',
  },
  'gift.details': { en: 'Details', ru: 'Подробнее', cs: 'Podrobnosti', pl: 'Szczegóły', de: 'Details' },
  'gift.close': { en: 'Close', ru: 'Закрыть', cs: 'Zavřít', pl: 'Zamknij', de: 'Schließen' },
  'gift.reverse': { en: 'Reverse redemption', ru: 'Отменить списание', cs: 'Vrátit čerpání', pl: 'Cofnij wykorzystanie', de: 'Einlösung rückgängig machen' },
  'gift.reverseConfirm': {
    en: 'Return this redemption to the certificate balance?',
    ru: 'Вернуть это списание на баланс сертификата?',
    cs: 'Vrátit toto čerpání na zůstatek certifikátu?',
    pl: 'Zwrócić to wykorzystanie na saldo certyfikatu?',
    de: 'Diese Einlösung dem Gutscheinguthaben wieder gutschreiben?',
  },
  'gift.reverseError': {
    en: 'Could not reverse the redemption.',
    ru: 'Не удалось отменить списание.',
    cs: 'Čerpání se nepodařilo vrátit.',
    pl: 'Nie udało się cofnąć wykorzystania.',
    de: 'Die Einlösung konnte nicht rückgängig gemacht werden.',
  },
  'gift.reverseDone': { en: 'Redemption reversed', ru: 'Списание отменено', cs: 'Čerpání vráceno', pl: 'Wykorzystanie cofnięte', de: 'Einlösung rückgängig gemacht' },
  'gift.ledger': { en: 'Ledger', ru: 'Журнал операций', cs: 'Deník operací', pl: 'Rejestr operacji', de: 'Journal' },
  'gift.ledger.issued': { en: 'Issued', ru: 'Выпуск', cs: 'Vystavení', pl: 'Wystawienie', de: 'Ausstellung' },
  'gift.ledger.redeemed': { en: 'Redeemed', ru: 'Списание', cs: 'Čerpání', pl: 'Wykorzystanie', de: 'Einlösung' },
  'gift.ledger.reversed': { en: 'Reversed', ru: 'Возврат', cs: 'Vrácení', pl: 'Zwrot', de: 'Rückgängigmachung' },
  'gift.ledger.expired': { en: 'Expired', ru: 'Истечение', cs: 'Vypršení', pl: 'Wygaśnięcie', de: 'Ablauf' },
  'gift.remaining': { en: 'Remaining', ru: 'Остаток', cs: 'Zbývá', pl: 'Pozostało', de: 'Verbleibend' },
  'gift.visit': { en: 'Visit', ru: 'Визит', cs: 'Návštěva', pl: 'Wizyta', de: 'Termin' },
  'gift.buyer': { en: 'Buyer', ru: 'Покупатель', cs: 'Kupující', pl: 'Kupujący', de: 'Käufer' },
  'gift.statusFilter.all': { en: 'All statuses', ru: 'Все статусы', cs: 'Všechny stavy', pl: 'Wszystkie statusy', de: 'Alle Status' },
  'gift.servicesHint': {
    en: 'With no services selected the certificate works for every service.',
    ru: 'Если услуги не выбраны, сертификат действует на все услуги.',
    cs: 'Pokud nejsou vybrány služby, certifikát platí na všechny služby.',
    pl: 'Jeśli nie wybrano usług, certyfikat obowiązuje na wszystkie usługi.',
    de: 'Sind keine Leistungen ausgewählt, gilt der Gutschein für alle Leistungen.',
  },
  'gift.payBefore': { en: 'Pay before', ru: 'Оплатить до', cs: 'Zaplatit do', pl: 'Zapłać do', de: 'Zahlen bis' },
  'gift.sandboxBadge': { en: 'Sandbox', ru: 'Тестовый режим', cs: 'Testovací režim', pl: 'Tryb testowy', de: 'Testmodus' },
  'gift.amountTooHigh': {
    en: 'The amount is higher than the available balance.',
    ru: 'Сумма больше доступного баланса.',
    cs: 'Částka je vyšší než dostupný zůstatek.',
    pl: 'Kwota jest wyższa niż dostępne saldo.',
    de: 'Der Betrag übersteigt das verfügbare Guthaben.',
  },
  'gift.scopeMismatch': {
    en: 'This certificate does not cover the services of this visit.',
    ru: 'Этот сертификат не покрывает услуги этого визита.',
    cs: 'Tento certifikát nepokrývá služby této návštěvy.',
    pl: 'Ten certyfikat nie obejmuje usług z tej wizyty.',
    de: 'Dieser Gutschein deckt die Leistungen dieses Termins nicht ab.',
  },
  'gift.amountDue': { en: 'Due after the certificate', ru: 'К оплате после сертификата', cs: 'K úhradě po certifikátu', pl: 'Do zapłaty po uwzględnieniu certyfikatu', de: 'Zu zahlen nach Gutschein' },
  'gift.unusable': {
    en: 'This certificate cannot be used.',
    ru: 'Этот сертификат нельзя использовать.',
    cs: 'Tento certifikát nelze použít.',
    pl: 'Tego certyfikatu nie można użyć.',
    de: 'Dieser Gutschein kann nicht verwendet werden.',
  },

  'nav.campaigns': { en: 'Campaigns', ru: 'Рассылки', cs: 'Kampaně', pl: 'Kampanie', de: 'Kampagnen' },
  'campaigns.title': { en: 'Campaigns', ru: 'Рассылки', cs: 'Kampaně', pl: 'Kampanie', de: 'Kampagnen' },
  'campaigns.description': {
    en: 'Email campaigns to clients who explicitly agreed to marketing. Nothing is sent until you confirm the audience and the text.',
    ru: 'Email-рассылки клиентам, которые явно согласились на маркетинг. Ничего не отправляется, пока вы не подтвердите аудиторию и текст.',
    cs: 'E-mailové kampaně klientům, kteří výslovně souhlasili s marketingem. Nic se neodešle, dokud nepotvrdíte publikum a text.',
    pl: 'Kampanie e-mailowe dla klientów, którzy wyraźnie wyrazili zgodę na marketing. Nic nie zostanie wysłane, dopóki nie potwierdzisz odbiorców i treści.',
    de: 'E-Mail-Kampagnen an Kunden, die ausdrücklich dem Marketing zugestimmt haben. Es wird nichts versendet, bis Sie Zielgruppe und Text bestätigen.',
  },
  'campaigns.noAccess': {
    en: 'You do not have access to campaigns.',
    ru: 'У вас нет доступа к рассылкам.',
    cs: 'K kampaním nemáte přístup.',
    pl: 'Nie masz dostępu do kampanii.',
    de: 'Sie haben keinen Zugriff auf Kampagnen.',
  },
  'campaigns.empty': {
    en: 'No campaigns yet. Save a draft to see who would receive it.',
    ru: 'Рассылок пока нет. Сохраните черновик, чтобы увидеть получателей.',
    cs: 'Zatím žádné kampaně. Uložte koncept a uvidíte příjemce.',
    pl: 'Brak kampanii. Zapisz wersję roboczą, aby zobaczyć odbiorców.',
    de: 'Noch keine Kampagnen. Speichern Sie einen Entwurf, um die Empfänger zu sehen.',
  },
  'campaigns.emptyTitle': {
    en: 'No campaigns yet',
    ru: 'Рассылок пока нет',
    cs: 'Zatím žádné kampaně',
    pl: 'Brak kampanii',
    de: 'Noch keine Kampagnen',
  },
  'campaigns.emptyHint': {
    en: 'Write the first one and save it as a draft - you will see who would receive it before anything is sent.',
    ru: 'Напишите первую и сохраните черновиком — до отправки будет видно, кто её получит.',
    cs: 'Napište první a uložte ji jako koncept – před odesláním uvidíte, kdo ji dostane.',
    pl: 'Napisz pierwszą i zapisz jako wersję roboczą – przed wysyłką zobaczysz, kto ją otrzyma.',
    de: 'Verfassen Sie die erste und speichern Sie sie als Entwurf – vor dem Versand sehen Sie, wer sie erhalten würde.',
  },
  'campaigns.selectPrompt': {
    en: 'Select a campaign on the left or create a new one.',
    ru: 'Выберите рассылку слева или создайте новую.',
    cs: 'Vyberte kampaň vlevo nebo vytvořte novou.',
    pl: 'Wybierz kampanię po lewej lub utwórz nową.',
    de: 'Wählen Sie links eine Kampagne aus oder erstellen Sie eine neue.',
  },
  'campaigns.new': { en: 'New campaign', ru: 'Новая рассылка', cs: 'Nová kampaň', pl: 'Nowa kampania', de: 'Neue Kampagne' },
  'campaigns.edit': { en: 'Edit', ru: 'Изменить', cs: 'Upravit', pl: 'Edytuj', de: 'Bearbeiten' },
  'campaigns.editHint': {
    en: 'Editing a confirmed campaign returns it to a draft and requires a new confirmation.',
    ru: 'Изменение подтверждённой рассылки возвращает её в черновик и требует нового подтверждения.',
    cs: 'Úprava potvrzené kampaně vrátí kampaň do konceptu a vyžaduje nové potvrzení.',
    pl: 'Edycja potwierdzonej kampanii przywraca ją do wersji roboczej i wymaga ponownego potwierdzenia.',
    de: 'Das Bearbeiten einer bestätigten Kampagne setzt sie auf Entwurf zurück und erfordert eine erneute Bestätigung.',
  },
  'campaigns.name': { en: 'Campaign name', ru: 'Название рассылки', cs: 'Název kampaně', pl: 'Nazwa kampanii', de: 'Kampagnenname' },
  'campaigns.subject': { en: 'Email subject', ru: 'Тема письма', cs: 'Předmět e-mailu', pl: 'Temat e-maila', de: 'E-Mail-Betreff' },
  'campaigns.body': { en: 'Message text', ru: 'Текст сообщения', cs: 'Text zprávy', pl: 'Treść wiadomości', de: 'Nachrichtentext' },
  'campaigns.bodyHint': {
    en: 'Use {name} for the client name and {business} for your business name.',
    ru: 'Используйте {name} для имени клиента и {business} для названия бизнеса.',
    cs: 'Použijte {name} pro jméno klienta a {business} pro název firmy.',
    pl: 'Użyj {name} dla imienia klienta i {business} dla nazwy firmy.',
    de: 'Verwenden Sie {name} für den Kundennamen und {business} für den Firmennamen.',
  },
  'campaigns.inactiveDays': { en: 'No visits for, days', ru: 'Нет визитов, дней', cs: 'Bez návštěvy, dní', pl: 'Bez wizyty od, dni', de: 'Ohne Termin seit, Tage' },
  'campaigns.audienceWho': {"en": "Who gets it", "ru": "Кому", "cs": "Komu", "pl": "Do kogo", "de": "Empfänger"},
  'campaigns.audienceNoVisits': {"en": "Clients without a visit for a number of days", "ru": "Клиенты без визита N дней", "cs": "Klienti bez návštěvy N dní", "pl": "Klienci bez wizyty od N dni", "de": "Kunden ohne Termin seit N Tagen"},
  'campaigns.audienceSegment': {"en": "Segment", "ru": "Сегмент", "cs": "Segment", "pl": "Segment", "de": "Segment"},
  'campaigns.inSegment': {"en": "In the segment: {n}", "ru": "В сегменте: {n}", "cs": "V segmentu: {n}", "pl": "W segmencie: {n}", "de": "Im Segment: {n}"},
  'campaigns.leftOut': {"en": "Left out without marketing consent or email: {n}", "ru": "Исключено без согласия на рассылку или почты: {n}", "cs": "Vynecháno bez marketingového souhlasu nebo e-mailu: {n}", "pl": "Pominięto bez zgody marketingowej lub e-maila: {n}", "de": "Ohne Marketing-Einwilligung oder E-Mail ausgelassen: {n}"},
  'campaigns.costFree': {"en": "Cost: free (email)", "ru": "Стоимость: бесплатно (почта)", "cs": "Cena: zdarma (e-mail)", "pl": "Koszt: bezpłatnie (e-mail)", "de": "Kosten: kostenlos (E-Mail)"},
  'clients.tagBulkAllFound': {"en": "All {n} found", "ru": "Все найденные: {n}", "cs": "Všichni nalezení: {n}", "pl": "Wszyscy znalezieni: {n}", "de": "Alle {n} gefundenen"},
  'campaigns.inactiveDaysHint': {
    en: 'Only clients whose last completed visit (or first appearance in the client list) is older than this period are included.',
    ru: 'Включаются клиенты, у которых последний завершённый визит (или появление в списке клиентов) был раньше этого срока.',
    cs: 'Zahrnuti jsou klienti, jejichž poslední dokončená návštěva (nebo první výskyt v seznamu klientů) je starší než toto období.',
    pl: 'Uwzględnieni są tylko klienci, których ostatnia zakończona wizyta (lub pierwsze pojawienie się na liście klientów) jest starsza niż ten okres.',
    de: 'Berücksichtigt werden nur Kunden, deren letzter abgeschlossener Termin (oder erster Eintrag in der Kundenliste) länger zurückliegt als dieser Zeitraum.',
  },
  'campaigns.schedule': { en: 'Send no earlier than', ru: 'Отправить не раньше', cs: 'Odeslat nejdříve', pl: 'Wyślij nie wcześniej niż', de: 'Frühestens senden am' },
  'campaigns.scheduleHint': {
    en: 'Leave empty to queue right after you press Send.',
    ru: 'Оставьте пустым, чтобы поставить в очередь сразу после нажатия «Отправить».',
    cs: 'Ponechte prázdné pro zařazení hned po stisknutí Odeslat.',
    pl: 'Pozostaw puste, aby dodać do kolejki zaraz po kliknięciu Wyślij.',
    de: 'Leer lassen, um die Kampagne direkt nach dem Klick auf Senden einzureihen.',
  },
  'campaigns.create': { en: 'Save draft', ru: 'Сохранить черновик', cs: 'Uložit koncept', pl: 'Zapisz wersję roboczą', de: 'Entwurf speichern' },
  'campaigns.creating': { en: 'Saving...', ru: 'Сохранение...', cs: 'Ukládání...', pl: 'Zapisywanie...', de: 'Wird gespeichert...' },
  'campaigns.save': { en: 'Save changes', ru: 'Сохранить изменения', cs: 'Uložit změny', pl: 'Zapisz zmiany', de: 'Änderungen speichern' },
  'campaigns.saving': { en: 'Saving...', ru: 'Сохранение...', cs: 'Ukládání...', pl: 'Zapisywanie...', de: 'Wird gespeichert...' },
  'campaigns.createError': {
    en: 'Could not save the draft.',
    ru: 'Не удалось сохранить черновик.',
    cs: 'Koncept se nepodařilo uložit.',
    pl: 'Nie udało się zapisać wersji roboczej.',
    de: 'Der Entwurf konnte nicht gespeichert werden.',
  },
  'campaigns.saveError': {
    en: 'Could not save the campaign.',
    ru: 'Не удалось сохранить рассылку.',
    cs: 'Kampaň se nepodařilo uložit.',
    pl: 'Nie udało się zapisać kampanii.',
    de: 'Die Kampagne konnte nicht gespeichert werden.',
  },
  'campaigns.actionError': {
    en: 'Something went wrong. Try again.',
    ru: 'Что-то пошло не так. Повторите попытку.',
    cs: 'Něco se pokazilo. Zkuste to znovu.',
    pl: 'Coś poszło nie tak. Spróbuj ponownie.',
    de: 'Etwas ist schiefgelaufen. Versuchen Sie es erneut.',
  },
  'campaigns.status.draft': { en: 'Draft', ru: 'Черновик', cs: 'Koncept', pl: 'Wersja robocza', de: 'Entwurf' },
  'campaigns.status.confirmed': { en: 'Confirmed', ru: 'Подтверждена', cs: 'Potvrzeno', pl: 'Potwierdzona', de: 'Bestätigt' },
  'campaigns.status.sending': { en: 'Sending', ru: 'Отправляется', cs: 'Odesílá se', pl: 'Wysyłanie', de: 'Wird gesendet' },
  'campaigns.status.sent': { en: 'Sent', ru: 'Отправлена', cs: 'Odesláno', pl: 'Wysłana', de: 'Gesendet' },
  'campaigns.status.cancelled': { en: 'Cancelled', ru: 'Отменена', cs: 'Zrušeno', pl: 'Anulowana', de: 'Storniert' },
  'campaigns.segmentTitle': { en: 'Segment', ru: 'Сегмент', cs: 'Segment', pl: 'Segment', de: 'Segment' },
  'campaigns.audience': { en: 'Audience', ru: 'Аудитория', cs: 'Publikum', pl: 'Odbiorcy', de: 'Zielgruppe' },
  'campaigns.audienceLive': {
    en: 'Live audience. It is recalculated until you confirm the campaign.',
    ru: 'Живая аудитория. Пересчитывается до подтверждения рассылки.',
    cs: 'Živé publikum. Přepočítává se do potvrzení kampaně.',
    pl: 'Odbiorcy na żywo. Są przeliczani do momentu potwierdzenia kampanii.',
    de: 'Live-Zielgruppe. Sie wird bis zur Bestätigung der Kampagne neu berechnet.',
  },
  'campaigns.audienceFrozen': {
    en: 'Audience frozen at confirmation.',
    ru: 'Аудитория зафиксирована при подтверждении.',
    cs: 'Publikum je potvrzením zmrazeno.',
    pl: 'Odbiorcy zostali zamrożeni po potwierdzeniu.',
    de: 'Zielgruppe bei Bestätigung eingefroren.',
  },
  'campaigns.audiencePending': {
    en: 'Audience is counted at confirmation',
    ru: 'Аудитория подсчитается при подтверждении',
    cs: 'Publikum se spočítá při potvrzení',
    pl: 'Odbiorcy zostaną policzeni przy potwierdzeniu',
    de: 'Die Zielgruppe wird bei der Bestätigung berechnet',
  },
  'campaigns.willReceive': { en: 'Will receive: {n}', ru: 'Получат: {n}', cs: 'Obdrží: {n}', pl: 'Otrzymają: {n}', de: 'Erhalten: {n}' },
  'campaigns.queued': { en: 'Queued: {n}', ru: 'В очереди: {n}', cs: 'Ve frontě: {n}', pl: 'W kolejce: {n}', de: 'In der Warteschlange: {n}' },
  'campaigns.sampleHint': {
    en: 'Showing up to {n} masked addresses.',
    ru: 'Показаны до {n} адресов в маскированном виде.',
    cs: 'Zobrazeno až {n} maskovaných adres.',
    pl: 'Wyświetlono do {n} zamaskowanych adresów.',
    de: 'Es werden bis zu {n} maskierte Adressen angezeigt.',
  },
  'campaigns.noRecipients': {
    en: 'No subscribed clients match this segment.',
    ru: 'В этом сегменте нет клиентов с согласием.',
    cs: 'Tomuto segmentu neodpovídá žádný klient se souhlasem.',
    pl: 'Żaden klient ze zgodą nie pasuje do tego segmentu.',
    de: 'Kein angemeldeter Kunde passt zu diesem Segment.',
  },
  'campaigns.overLimit': {
    en: 'The audience exceeds the limit of {n} recipients. Narrow the segment.',
    ru: 'Аудитория превышает лимит в {n} получателей. Сузьте сегмент.',
    cs: 'Publikum překračuje limit {n} příjemců. Zúžte segment.',
    pl: 'Odbiorcy przekraczają limit {n} osób. Zawęź segment.',
    de: 'Die Zielgruppe überschreitet das Limit von {n} Empfängern. Schränken Sie das Segment ein.',
  },
  'campaigns.sendReady': {
    en: 'Provider connected, notifications enabled, audience confirmed.',
    ru: 'Провайдер подключён, уведомления включены, аудитория подтверждена.',
    cs: 'Poskytovatel připojen, oznámení zapnuta, publikum potvrzeno.',
    pl: 'Dostawca połączony, powiadomienia włączone, odbiorcy potwierdzeni.',
    de: 'Anbieter verbunden, Benachrichtigungen aktiviert, Zielgruppe bestätigt.',
  },
  'campaigns.providerNotReady': {
    en: 'Email provider is not connected, sending is disabled.',
    ru: 'Email-провайдер не подключён, отправка недоступна.',
    cs: 'E-mailový poskytovatel není připojen, odesílání je vypnuté.',
    pl: 'Dostawca poczty e-mail nie jest połączony, wysyłka jest wyłączona.',
    de: 'Der E-Mail-Anbieter ist nicht verbunden, der Versand ist deaktiviert.',
  },
  'campaigns.notificationsDisabled': {
    en: 'Client notifications are disabled in settings, sending is disabled.',
    ru: 'Уведомления клиентам выключены в настройках, отправка недоступна.',
    cs: 'Oznámení klientům jsou v nastavení vypnutá, odesílání je vypnuté.',
    pl: 'Powiadomienia dla klientów są wyłączone w ustawieniach, wysyłka jest wyłączona.',
    de: 'Kundenbenachrichtigungen sind in den Einstellungen deaktiviert, der Versand ist deaktiviert.',
  },
  'campaigns.requiresConfirmation': {
    en: 'Confirm the audience and the text before sending.',
    ru: 'Перед отправкой подтвердите аудиторию и текст.',
    cs: 'Před odesláním potvrďte publikum a text.',
    pl: 'Przed wysyłką potwierdź odbiorców i treść.',
    de: 'Bestätigen Sie vor dem Versand Zielgruppe und Text.',
  },
  'campaigns.confirm': {
    en: 'Confirm audience and text',
    ru: 'Подтвердить аудиторию и текст',
    cs: 'Potvrdit publikum a text',
    pl: 'Potwierdź odbiorców i treść',
    de: 'Zielgruppe und Text bestätigen',
  },
  'campaigns.confirmQuestion': {
    en: 'Freeze this audience and text?',
    ru: 'Зафиксировать эту аудиторию и текст?',
    cs: 'Zmrazit toto publikum a text?',
    pl: 'Zamrozić tych odbiorców i treść?',
    de: 'Diese Zielgruppe und diesen Text einfrieren?',
  },
  'campaigns.confirmHint': {
    en: 'Any later edit returns the campaign to draft. Clients who unsubscribe after confirmation are excluded at sending.',
    ru: 'Любое последующее изменение вернёт рассылку в черновик. Клиенты, отписавшиеся после подтверждения, исключаются при отправке.',
    cs: 'Jakákoli pozdější úprava vrátí kampaň do konceptu. Klienti, kteří se po potvrzení odhlásí, budou při odesílání vynecháni.',
    pl: 'Każda późniejsza edycja przywróci kampanię do wersji roboczej. Klienci, którzy zrezygnują z subskrypcji po potwierdzeniu, zostaną pominięci przy wysyłce.',
    de: 'Jede spätere Änderung setzt die Kampagne auf Entwurf zurück. Kunden, die sich nach der Bestätigung abmelden, werden beim Versand ausgeschlossen.',
  },
  'campaigns.confirming': { en: 'Confirming...', ru: 'Подтверждение...', cs: 'Potvrzování...', pl: 'Potwierdzanie...', de: 'Wird bestätigt...' },
  'campaigns.confirmAction': { en: 'Confirm', ru: 'Подтвердить', cs: 'Potvrdit', pl: 'Potwierdź', de: 'Bestätigen' },
  'campaigns.confirmError': {
    en: 'Could not confirm the campaign.',
    ru: 'Не удалось подтвердить рассылку.',
    cs: 'Kampaň se nepodařilo potvrdit.',
    pl: 'Nie udało się potwierdzić kampanii.',
    de: 'Die Kampagne konnte nicht bestätigt werden.',
  },
  'campaigns.send': { en: 'Send campaign', ru: 'Отправить рассылку', cs: 'Odeslat kampaň', pl: 'Wyślij kampanię', de: 'Kampagne senden' },
  'campaigns.sendQuestion': {
    en: 'Queue this campaign for the confirmed recipients?',
    ru: 'Поставить рассылку в очередь для подтверждённых получателей?',
    cs: 'Zařadit kampaň do fronty pro potvrzené příjemce?',
    pl: 'Dodać kampanię do kolejki dla potwierdzonych odbiorców?',
    de: 'Die Kampagne für die bestätigten Empfänger einreihen?',
  },
  'campaigns.sendHint': {
    en: 'Messages go to the connected email provider through the shared outbox. Nothing is sent before you press this button.',
    ru: 'Письма уходят подключённому email-провайдеру через общую очередь. До нажатия этой кнопки ничего не отправляется.',
    cs: 'E-maily odcházejí připojenému poskytovateli přes společnou frontu. Před stisknutím tohoto tlačítka se nic neodešle.',
    pl: 'Wiadomości trafiają do podłączonego dostawcy poczty e-mail przez wspólną kolejkę. Przed kliknięciem tego przycisku nic nie jest wysyłane.',
    de: 'Nachrichten werden über den gemeinsamen Postausgang an den verbundenen E-Mail-Anbieter übergeben. Vor dem Klick auf diese Schaltfläche wird nichts versendet.',
  },
  'campaigns.sending': { en: 'Sending...', ru: 'Отправка...', cs: 'Odesílání...', pl: 'Wysyłanie...', de: 'Wird gesendet...' },
  'campaigns.sendAction': { en: 'Send', ru: 'Отправить', cs: 'Odeslat', pl: 'Wyślij', de: 'Senden' },
  'campaigns.sendError': {
    en: 'Could not send the campaign.',
    ru: 'Не удалось отправить рассылку.',
    cs: 'Kampaň se nepodařilo odeslat.',
    pl: 'Nie udało się wysłać kampanii.',
    de: 'Die Kampagne konnte nicht gesendet werden.',
  },
  'campaigns.cancel': { en: 'Cancel campaign', ru: 'Отменить рассылку', cs: 'Zrušit kampaň', pl: 'Anuluj kampanię', de: 'Kampagne stornieren' },
  'campaigns.cancelQuestion': {
    en: 'Cancel this campaign and stop unsent messages?',
    ru: 'Отменить рассылку и остановить неотправленные письма?',
    cs: 'Zrušit kampaň a zastavit neodeslané zprávy?',
    pl: 'Anulować tę kampanię i zatrzymać niewysłane wiadomości?',
    de: 'Diese Kampagne stornieren und nicht gesendete Nachrichten stoppen?',
  },
  'campaigns.cancelling': { en: 'Cancelling...', ru: 'Отмена...', cs: 'Rušení...', pl: 'Anulowanie...', de: 'Wird storniert...' },
  'campaigns.cancelAction': { en: 'Yes, cancel', ru: 'Да, отменить', cs: 'Ano, zrušit', pl: 'Tak, anuluj', de: 'Ja, stornieren' },
  'campaigns.cancelledNotice': {
    en: 'Campaign cancelled. Unsent messages were stopped.',
    ru: 'Рассылка отменена. Неотправленные письма остановлены.',
    cs: 'Kampaň zrušena. Neodeslané zprávy byly zastaveny.',
    pl: 'Kampania anulowana. Niewysłane wiadomości zostały zatrzymane.',
    de: 'Kampagne storniert. Nicht gesendete Nachrichten wurden gestoppt.',
  },
  'campaigns.cancelError': {
    en: 'Could not cancel the campaign.',
    ru: 'Не удалось отменить рассылку.',
    cs: 'Kampaň se nepodařilo zrušit.',
    pl: 'Nie udało się anulować kampanii.',
    de: 'Die Kampagne konnte nicht storniert werden.',
  },
  'campaigns.statsTitle': { en: 'Delivery summary', ru: 'Сводка доставки', cs: 'Přehled doručení', pl: 'Podsumowanie dostarczenia', de: 'Zustellungsübersicht' },
  'campaigns.stat.audience': { en: 'Audience', ru: 'Аудитория', cs: 'Publikum', pl: 'Odbiorcy', de: 'Zielgruppe' },
  'campaigns.stat.queued': { en: 'Queued', ru: 'В очереди', cs: 'Ve frontě', pl: 'W kolejce', de: 'In der Warteschlange' },
  'campaigns.stat.pending': { en: 'Pending', ru: 'Ожидают', cs: 'Čeká', pl: 'Oczekuje', de: 'Ausstehend' },
  'campaigns.stat.sent': { en: 'Sent', ru: 'Отправлено', cs: 'Odesláno', pl: 'Wysłano', de: 'Gesendet' },
  'campaigns.stat.captured': { en: 'Captured locally', ru: 'Перехвачено локально', cs: 'Zachyceno lokálně', pl: 'Przechwycono lokalnie', de: 'Lokal erfasst' },
  'campaigns.stat.failed': { en: 'Errors', ru: 'Ошибки', cs: 'Chyby', pl: 'Błędy', de: 'Fehler' },
  'campaigns.stat.cancelled': { en: 'Cancelled', ru: 'Отменено', cs: 'Zrušeno', pl: 'Anulowano', de: 'Storniert' },
  'campaigns.stat.unsubscribed': {
    en: 'Unsubscribed after this campaign',
    ru: 'Отписались после рассылки',
    cs: 'Odhlášeno po kampani',
    pl: 'Wypisało się po tej kampanii',
    de: 'Nach dieser Kampagne abgemeldet',
  },
  'campaigns.excluded': {
    en: 'Excluded after confirmation (unsubscribed)',
    ru: 'Исключены после подтверждения (отписка)',
    cs: 'Vynecháni po potvrzení (odhlášeni)',
    pl: 'Pominięci po potwierdzeniu (wypisani)',
    de: 'Nach Bestätigung ausgeschlossen (abgemeldet)',
  },
  'campaigns.noOpens': {
    en: 'Opens and revenue are not tracked, so this summary shows only delivery states.',
    ru: 'Открытия и выручка не отслеживаются, поэтому сводка показывает только состояния доставки.',
    cs: 'Otevření a výnosy se nesledují, přehled proto ukazuje pouze stavy doručení.',
    pl: 'Otwarcia i przychody nie są śledzone, dlatego podsumowanie pokazuje tylko statusy dostarczenia.',
    de: 'Öffnungen und Umsätze werden nicht erfasst, daher zeigt diese Übersicht nur Zustellstatus.',
  },
  'campaigns.fullText': { en: 'Full text', ru: 'Полный текст', cs: 'Celý text', pl: 'Pełna treść', de: 'Vollständiger Text' },
  'campaigns.locked': {
    en: 'This campaign can no longer be edited or sent.',
    ru: 'Эту рассылку больше нельзя изменить или отправить.',
    cs: 'Tuto kampaň už nelze upravit ani odeslat.',
    pl: 'Tej kampanii nie można już edytować ani wysłać.',
    de: 'Diese Kampagne kann nicht mehr bearbeitet oder gesendet werden.',
  },
  'campaigns.previewTitle': { en: 'Preview', ru: 'Предпросмотр', cs: 'Náhled', pl: 'Podgląd', de: 'Vorschau' },
  'campaigns.previewError': {
    en: 'Could not load the preview.',
    ru: 'Не удалось загрузить предпросмотр.',
    cs: 'Náhled se nepodařilo načíst.',
    pl: 'Nie udało się wczytać podglądu.',
    de: 'Die Vorschau konnte nicht geladen werden.',
  },
  'unsubscribe.title': { en: 'Email preferences', ru: 'Настройки рассылки', cs: 'Nastavení e-mailů', pl: 'Ustawienia e-maili', de: 'E-Mail-Einstellungen' },
  'unsubscribe.business': { en: 'Business', ru: 'Бизнес', cs: 'Firma', pl: 'Firma', de: 'Unternehmen' },
  'unsubscribe.address': { en: 'Email address', ru: 'Email-адрес', cs: 'E-mailová adresa', pl: 'Adres e-mail', de: 'E-Mail-Adresse' },
  'unsubscribe.subscribed': {
    en: 'This address is subscribed to marketing emails.',
    ru: 'Этот адрес подписан на маркетинговые письма.',
    cs: 'Tato adresa je přihlášena k marketingovým e-mailům.',
    pl: 'Ten adres jest zapisany na e-maile marketingowe.',
    de: 'Diese Adresse ist für Marketing-E-Mails angemeldet.',
  },
  'unsubscribe.unsubscribed': {
    en: 'This address is unsubscribed from marketing emails.',
    ru: 'Этот адрес отписан от маркетинговых писем.',
    cs: 'Tato adresa je odhlášena z marketingových e-mailů.',
    pl: 'Ten adres jest wypisany z e-maili marketingowych.',
    de: 'Diese Adresse ist von Marketing-E-Mails abgemeldet.',
  },
  'unsubscribe.action': { en: 'Unsubscribe', ru: 'Отписаться', cs: 'Odhlásit odběr', pl: 'Wypisz', de: 'Abmelden' },
  'unsubscribe.working': { en: 'Unsubscribing...', ru: 'Отписываем...', cs: 'Odhlašování...', pl: 'Wypisywanie...', de: 'Abmeldung läuft...' },
  'unsubscribe.done': {
    en: 'You are unsubscribed. This address will not receive marketing emails.',
    ru: 'Вы отписаны. Этот адрес больше не будет получать маркетинговые письма.',
    cs: 'Byli jste odhlášeni. Tato adresa už nebude dostávat marketingové e-maily.',
    pl: 'Wypisano. Ten adres nie będzie już otrzymywać e-maili marketingowych.',
    de: 'Sie wurden abgemeldet. Diese Adresse erhält keine Marketing-E-Mails mehr.',
  },
  'unsubscribe.already': {
    en: 'This address is already unsubscribed.',
    ru: 'Этот адрес уже отписан.',
    cs: 'Tato adresa je již odhlášena.',
    pl: 'Ten adres jest już wypisany.',
    de: 'Diese Adresse ist bereits abgemeldet.',
  },
  'unsubscribe.invalid': {
    en: 'This unsubscribe link is invalid or incomplete.',
    ru: 'Эта ссылка отписки недействительна или неполна.',
    cs: 'Tento odhlašovací odkaz je neplatný nebo neúplný.',
    pl: 'Ten link do wypisania jest nieprawidłowy lub niepełny.',
    de: 'Dieser Abmeldelink ist ungültig oder unvollständig.',
  },
  'unsubscribe.hint': {
    en: 'The change applies immediately. You can close this page.',
    ru: 'Изменение применяется сразу. Страницу можно закрыть.',
    cs: 'Změna platí okamžitě. Stránku můžete zavřít.',
    pl: 'Zmiana obowiązuje natychmiast. Możesz zamknąć tę stronę.',
    de: 'Die Änderung gilt sofort. Sie können diese Seite schließen.',
  },
  'unsubscribe.error': {
    en: 'Could not unsubscribe. Try again.',
    ru: 'Не удалось отписаться. Повторите попытку.',
    cs: 'Odhlášení se nezdařilo. Zkuste to znovu.',
    pl: 'Nie udało się wypisać. Spróbuj ponownie.',
    de: 'Die Abmeldung ist fehlgeschlagen. Versuchen Sie es erneut.',
  },
  'unsubscribe.missing': {
    en: 'Open the link from the email to manage your subscription.',
    ru: 'Откройте ссылку из письма, чтобы управлять подпиской.',
    cs: 'Otevřete odkaz z e-mailu pro správu odběru.',
    pl: 'Otwórz link z e-maila, aby zarządzać subskrypcją.',
    de: 'Öffnen Sie den Link aus der E-Mail, um Ihr Abonnement zu verwalten.',
  },
  'unsubscribe.loading': { en: 'Checking the link...', ru: 'Проверяем ссылку...', cs: 'Kontrola odkazu...', pl: 'Sprawdzanie linku...', de: 'Link wird geprüft...' },
  'unsubscribe.home': { en: 'Go to the website', ru: 'Перейти на сайт', cs: 'Přejít na web', pl: 'Przejdź do strony', de: 'Zur Website' },
  'nav.audit': { en: 'Action log', ru: 'Журнал действий', cs: 'Protokol akcí', pl: 'Dziennik działań', de: 'Aktionsprotokoll' },
  "business.salons.title": {"en": "Your salons", "ru": "Ваши салоны", "cs": "Vaše salony", "pl": "Twoje salony", "de": "Ihre Salons"},
  "accounts.title": {"en": "Accounts and cash desk", "ru": "Счета и касса", "cs": "Účty a pokladna", "pl": "Konta i kasa", "de": "Konten und Kasse"},
  "accounts.hint": {"en": "Completed visits and expenses land on the account of their payment method. Transfers and corrections are recorded here.", "ru": "Завершённые визиты и расходы попадают на счёт своего способа оплаты. Переводы и поправки записываются здесь.", "cs": "Dokončené návštěvy a výdaje se připisují na účet podle způsobu platby. Převody a opravy zapisujete zde.", "pl": "Zakończone wizyty i wydatki trafiają na konto według metody płatności. Przelewy i korekty zapisujesz tutaj.", "de": "Abgeschlossene Termine und Ausgaben landen auf dem Konto ihrer Zahlungsart. Überträge und Korrekturen erfassen Sie hier."},
  "accounts.kind.cash": {"en": "Cash desk", "ru": "Касса", "cs": "Pokladna", "pl": "Kasa", "de": "Kasse"},
  "accounts.kind.bank": {"en": "Bank account", "ru": "Банковский счёт", "cs": "Bankovní účet", "pl": "Konto bankowe", "de": "Bankkonto"},
  "accounts.kind.card": {"en": "Card terminal", "ru": "Терминал", "cs": "Platební terminál", "pl": "Terminal płatniczy", "de": "Kartenterminal"},
  "accounts.kind.other": {"en": "Other", "ru": "Другое", "cs": "Jiné", "pl": "Inne", "de": "Sonstiges"},
  "accounts.method.cash": {"en": "Cash", "ru": "Наличные", "cs": "Hotovost", "pl": "Gotówka", "de": "Bar"},
  "accounts.method.card": {"en": "Card", "ru": "Карта", "cs": "Karta", "pl": "Karta", "de": "Karte"},
  "accounts.method.transfer": {"en": "Bank transfer", "ru": "Перевод", "cs": "Převod", "pl": "Przelew", "de": "Überweisung"},
  "accounts.method.other": {"en": "Other", "ru": "Другое", "cs": "Jiné", "pl": "Inne", "de": "Sonstiges"},
  "accounts.statement": {"en": "Statement", "ru": "Выписка", "cs": "Výpis", "pl": "Wyciąg", "de": "Auszug"},
  "accounts.correction": {"en": "Correction", "ru": "Поправка", "cs": "Oprava", "pl": "Korekta", "de": "Korrektur"},
  "accounts.entryAmount": {"en": "Amount (− for outgoing)", "ru": "Сумма (− для расхода)", "cs": "Částka (− pro výdej)", "pl": "Kwota (− dla wypłaty)", "de": "Betrag (− für Ausgang)"},
  "accounts.reason": {"en": "Reason", "ru": "Причина", "cs": "Důvod", "pl": "Powód", "de": "Grund"},
  "accounts.record": {"en": "Record", "ru": "Записать", "cs": "Zapsat", "pl": "Zapisz", "de": "Erfassen"},
  "accounts.openingDate": {"en": "Count from", "ru": "Считать с", "cs": "Počítat od", "pl": "Liczyć od", "de": "Zählen ab"},
  "accounts.openingDateHint": {"en": "The balance starts on this day with the opening balance. Payments and expenses before this date are not counted.", "ru": "Остаток начинается в этот день с начального остатка. Оплаты и расходы до этой даты не учитываются.", "cs": "Zůstatek začíná tímto dnem počátečním zůstatkem. Platby a výdaje před tímto datem se nepočítají.", "pl": "Saldo zaczyna się tego dnia od salda początkowego. Płatności i wydatki sprzed tej daty nie są liczone.", "de": "Der Saldo beginnt an diesem Tag mit dem Anfangssaldo. Zahlungen und Ausgaben vor diesem Datum werden nicht gezählt."},
  "accounts.since": {"en": "since {date}", "ru": "с {date}", "cs": "od {date}", "pl": "od {date}", "de": "seit {date}"},
  "accounts.openingBalance": {"en": "Opening balance", "ru": "Начальный остаток", "cs": "Počáteční zůstatek", "pl": "Saldo początkowe", "de": "Anfangssaldo"},
  "accounts.new": {"en": "New account", "ru": "Новый счёт", "cs": "Nový účet", "pl": "Nowe konto", "de": "Neues Konto"},
  "accounts.transfer": {"en": "Transfer", "ru": "Перевод", "cs": "Převod", "pl": "Przelew", "de": "Übertrag"},
  "accounts.name": {"en": "Account name", "ru": "Название счёта", "cs": "Název účtu", "pl": "Nazwa konta", "de": "Kontoname"},
  "accounts.kindLabel": {"en": "Kind", "ru": "Вид", "cs": "Druh", "pl": "Rodzaj", "de": "Art"},
  "accounts.methods": {"en": "Payment methods that land here", "ru": "Способы оплаты, которые идут сюда", "cs": "Způsoby platby, které sem patří", "pl": "Metody płatności trafiające tutaj", "de": "Zahlungsarten, die hier landen"},
  "accounts.open": {"en": "Open account", "ru": "Открыть счёт", "cs": "Založit účet", "pl": "Otwórz konto", "de": "Konto anlegen"},
  "accounts.from": {"en": "From", "ru": "Откуда", "cs": "Z účtu", "pl": "Z konta", "de": "Von"},
  "accounts.to": {"en": "To", "ru": "Куда", "cs": "Na účet", "pl": "Na konto", "de": "Nach"},
  "accounts.amount": {"en": "Amount", "ru": "Сумма", "cs": "Částka", "pl": "Kwota", "de": "Betrag"},
  "accounts.note": {"en": "Note", "ru": "Комментарий", "cs": "Poznámka", "pl": "Notatka", "de": "Notiz"},
  "accounts.move": {"en": "Move money", "ru": "Перевести", "cs": "Převést", "pl": "Przelej", "de": "Übertragen"},
  "accounts.failed": {"en": "Could not save", "ru": "Не удалось сохранить", "cs": "Nepodařilo se uložit", "pl": "Nie udało się zapisać", "de": "Konnte nicht gespeichert werden"},
  "accounts.line.visit": {"en": "Visit #{id}", "ru": "Визит №{id}", "cs": "Návštěva č. {id}", "pl": "Wizyta nr {id}", "de": "Termin Nr. {id}"},
  "accounts.line.expense": {"en": "Expense #{id}", "ru": "Расход №{id}", "cs": "Výdaj č. {id}", "pl": "Wydatek nr {id}", "de": "Ausgabe Nr. {id}"},
  "accounts.line.transfer": {"en": "Transfer", "ru": "Перевод", "cs": "Převod", "pl": "Przelew", "de": "Übertrag"},
  "accounts.line.entry": {"en": "Correction", "ru": "Поправка", "cs": "Oprava", "pl": "Korekta", "de": "Korrektur"},
  "plan.title": {"en": "Plan and fact", "ru": "План и факт", "cs": "Plán a skutečnost", "pl": "Plan i wykonanie", "de": "Plan und Ist"},
  "plan.revenue": {"en": "Revenue", "ru": "Выручка", "cs": "Tržby", "pl": "Przychód", "de": "Umsatz"},
  "plan.visits": {"en": "Completed visits", "ru": "Пришедшие визиты", "cs": "Uskutečněné návštěvy", "pl": "Zrealizowane wizyty", "de": "Durchgeführte Termine"},
  "plan.otherCurrency": {"en": "{n} visit(s) in another currency are not in the revenue", "ru": "Визитов в другой валюте: {n} — в выручку не входят", "cs": "Návštěvy v jiné měně: {n} — nejsou v tržbách", "pl": "Wizyty w innej walucie: {n} — nie wliczone w przychód", "de": "{n} Termin(e) in anderer Währung sind nicht im Umsatz"},
  "plan.revenueTarget": {"en": "Revenue plan", "ru": "План выручки", "cs": "Plán tržeb", "pl": "Plan przychodu", "de": "Umsatzplan"},
  "plan.visitsTarget": {"en": "Visits plan", "ru": "План визитов", "cs": "Plán návštěv", "pl": "Plan wizyt", "de": "Terminplan"},
  "plan.save": {"en": "Save plan", "ru": "Сохранить план", "cs": "Uložit plán", "pl": "Zapisz plan", "de": "Plan speichern"},
  "plan.failed": {"en": "Could not save the plan", "ru": "Не удалось сохранить план", "cs": "Plán se nepodařilo uložit", "pl": "Nie udało się zapisać planu", "de": "Plan konnte nicht gespeichert werden"},
  "sources.title": {"en": "Where visits came from", "ru": "Откуда пришли визиты", "cs": "Odkud přišly návštěvy", "pl": "Skąd przyszły wizyty", "de": "Woher die Termine kamen"},
  "funnel.title": {"en": "Online booking funnel", "ru": "Воронка онлайн-записи", "cs": "Trychtýř online rezervací", "pl": "Lejek rezerwacji online", "de": "Online-Buchungstrichter"},
  "funnel.hint": {"en": "How many guests opened the booking page, picked a service, a time and booked. Counters only, nothing about the guest.", "ru": "Сколько гостей открыли страницу записи, выбрали услугу, время и записались. Только счётчики, ничего о самом госте.", "cs": "Kolik hostů otevřelo stránku rezervace, vybralo službu, čas a rezervovalo. Jen počty, nic o hostovi.", "pl": "Ilu gości otworzyło stronę rezerwacji, wybrało usługę, termin i zarezerwowało. Tylko liczniki, nic o gościu.", "de": "Wie viele Gäste die Buchungsseite geöffnet, eine Leistung und eine Zeit gewählt und gebucht haben. Nur Zähler, nichts über den Gast."},
  "funnel.opened": {"en": "Opened the page", "ru": "Открыли страницу", "cs": "Otevřeli stránku", "pl": "Otworzyli stronę", "de": "Seite geöffnet"},
  "funnel.service": {"en": "Picked a service", "ru": "Выбрали услугу", "cs": "Vybrali službu", "pl": "Wybrali usługę", "de": "Leistung gewählt"},
  "funnel.time": {"en": "Picked a time", "ru": "Выбрали время", "cs": "Vybrali čas", "pl": "Wybrali termin", "de": "Zeit gewählt"},
  "funnel.booked": {"en": "Booked", "ru": "Записались", "cs": "Rezervovali", "pl": "Zarezerwowali", "de": "Gebucht"},
  "funnel.bySource": {"en": "Funnel by link source", "ru": "Воронка по источнику ссылки", "cs": "Trychtýř podle zdroje odkazu", "pl": "Lejek według źródła linku", "de": "Trichter nach Linkquelle"},
  "funnel.byDay": {"en": "Funnel by day", "ru": "Воронка по дням", "cs": "Trychtýř po dnech", "pl": "Lejek według dni", "de": "Trichter nach Tagen"},
  "funnel.source": {"en": "Source (utm_source)", "ru": "Источник (utm_source)", "cs": "Zdroj (utm_source)", "pl": "Źródło (utm_source)", "de": "Quelle (utm_source)"},
  "funnel.day": {"en": "Day", "ru": "День", "cs": "Den", "pl": "Dzień", "de": "Tag"},
  "funnel.direct": {"en": "Direct link", "ru": "Прямая ссылка", "cs": "Přímý odkaz", "pl": "Link bezpośredni", "de": "Direkter Link"},
  "funnel.empty": {"en": "Nobody opened the booking page in these days yet.", "ru": "За эти дни страницу записи ещё никто не открывал.", "cs": "V těchto dnech zatím nikdo stránku rezervace neotevřel.", "pl": "W tych dniach nikt jeszcze nie otworzył strony rezerwacji.", "de": "In diesen Tagen hat noch niemand die Buchungsseite geöffnet."},
  "sources.tab": {"en": "Sources and plan", "ru": "Источники и план", "cs": "Zdroje a plán", "pl": "Źródła i plan", "de": "Quellen und Plan"},
  "sources.source": {"en": "Source", "ru": "Источник", "cs": "Zdroj", "pl": "Źródło", "de": "Quelle"},
  "sources.campaign": {"en": "Campaign (UTM)", "ru": "Кампания (UTM)", "cs": "Kampaň (UTM)", "pl": "Kampania (UTM)", "de": "Kampagne (UTM)"},
  "sources.visits": {"en": "Booked", "ru": "Записано", "cs": "Rezervováno", "pl": "Zarezerwowano", "de": "Gebucht"},
  "sources.completed": {"en": "Came", "ru": "Пришли", "cs": "Přišli", "pl": "Przyszli", "de": "Gekommen"},
  "sources.lost": {"en": "Cancelled or no-show", "ru": "Отмены и неявки", "cs": "Zrušeno nebo nepřišli", "pl": "Odwołane lub nieobecni", "de": "Storniert oder nicht erschienen"},
  "sources.revenue": {"en": "Revenue", "ru": "Выручка", "cs": "Tržby", "pl": "Przychód", "de": "Umsatz"},
  "sources.review": {"en": "needs review", "ru": "нужна проверка", "cs": "nutná kontrola", "pl": "do sprawdzenia", "de": "prüfen"},
  "sources.kind.online": {"en": "Online booking", "ru": "Онлайн-запись", "cs": "Online rezervace", "pl": "Rezerwacja online", "de": "Online-Buchung"},
  "sources.kind.staff": {"en": "Made in the CRM", "ru": "Заведено в CRM", "cs": "Zadáno v CRM", "pl": "Dodane w CRM", "de": "Im CRM angelegt"},
  "sources.kind.import": {"en": "Imported", "ru": "Импорт", "cs": "Import", "pl": "Import", "de": "Import"},
  "sources.kind.unknown": {"en": "Unknown", "ru": "Неизвестно", "cs": "Neznámé", "pl": "Nieznane", "de": "Unbekannt"},
  "accounts.line.tip": {"en": "Tip for visit #{id}", "ru": "Чаевые за визит №{id}", "cs": "Spropitné k návštěvě č. {id}", "pl": "Napiwek za wizytę nr {id}", "de": "Trinkgeld zu Termin Nr. {id}"},
  "accounts.line.sale": {"en": "Product sale #{id}", "ru": "Продажа товара №{id}", "cs": "Prodej zboží č. {id}", "pl": "Sprzedaż produktu nr {id}", "de": "Produktverkauf Nr. {id}"},
  "stock.title": {"en": "Stock by location", "ru": "Склад по местам", "cs": "Sklad podle míst", "pl": "Magazyn według miejsc", "de": "Lager nach Orten"},
  "stock.hint": {"en": "The main location holds whatever the other locations do not. Receipts, transfers, counts and sales go to the journal.", "ru": "На основном складе — всё, что не лежит на других. Приходы, перемещения, пересчёты и продажи попадают в журнал.", "cs": "Na hlavním skladu je vše, co není na ostatních. Příjmy, přesuny, inventury a prodeje jdou do deníku.", "pl": "W głównym magazynie jest wszystko, czego nie ma w innych. Przyjęcia, przesunięcia, inwentaryzacje i sprzedaż trafiają do dziennika.", "de": "Im Hauptlager liegt alles, was nicht in anderen Lagern ist. Eingänge, Umlagerungen, Inventuren und Verkäufe kommen ins Journal."},
  "stock.locations": {"en": "Locations", "ru": "Склады", "cs": "Sklady", "pl": "Magazyny", "de": "Lager"},
  "stock.main": {"en": "Main location", "ru": "Основной склад", "cs": "Hlavní sklad", "pl": "Magazyn główny", "de": "Hauptlager"},
  "stock.newLocation": {"en": "New location", "ru": "Новый склад", "cs": "Nový sklad", "pl": "Nowy magazyn", "de": "Neues Lager"},
  "stock.addLocation": {"en": "Add location", "ru": "Добавить склад", "cs": "Přidat sklad", "pl": "Dodaj magazyn", "de": "Lager hinzufügen"},
  "stock.removeLocation": {"en": "Remove location", "ru": "Убрать склад", "cs": "Odebrat sklad", "pl": "Usuń magazyn", "de": "Lager entfernen"},
  "stock.byLocation": {"en": "Stock of a product", "ru": "Остаток товара", "cs": "Zásoba zboží", "pl": "Stan produktu", "de": "Bestand eines Produkts"},
  "stock.product": {"en": "Product", "ru": "Товар", "cs": "Zboží", "pl": "Produkt", "de": "Produkt"},
  "stock.operation": {"en": "Operation", "ru": "Операция", "cs": "Operace", "pl": "Operacja", "de": "Vorgang"},
  "stock.op.receipt": {"en": "Receipt", "ru": "Приход", "cs": "Příjem", "pl": "Przyjęcie", "de": "Eingang"},
  "stock.op.transfer": {"en": "Transfer", "ru": "Перемещение", "cs": "Přesun", "pl": "Przesunięcie", "de": "Umlagerung"},
  "stock.op.count": {"en": "Count", "ru": "Пересчёт", "cs": "Inventura", "pl": "Inwentaryzacja", "de": "Inventur"},
  "stock.op.sale": {"en": "Sale", "ru": "Продажа", "cs": "Prodej", "pl": "Sprzedaż", "de": "Verkauf"},
  "stock.kind.receipt": {"en": "Receipt", "ru": "Приход", "cs": "Příjem", "pl": "Przyjęcie", "de": "Eingang"},
  "stock.kind.transfer": {"en": "Transfer", "ru": "Перемещение", "cs": "Přesun", "pl": "Przesunięcie", "de": "Umlagerung"},
  "stock.kind.count": {"en": "Count", "ru": "Пересчёт", "cs": "Inventura", "pl": "Inwentaryzacja", "de": "Inventur"},
  "stock.kind.sale": {"en": "Sale", "ru": "Продажа", "cs": "Prodej", "pl": "Sprzedaż", "de": "Verkauf"},
  "stock.kind.return": {"en": "Sale voided", "ru": "Отмена продажи", "cs": "Zrušený prodej", "pl": "Anulowana sprzedaż", "de": "Storno"},
  "stock.from": {"en": "From", "ru": "Откуда", "cs": "Odkud", "pl": "Skąd", "de": "Von"},
  "stock.to": {"en": "To", "ru": "Куда", "cs": "Kam", "pl": "Dokąd", "de": "Nach"},
  "stock.location": {"en": "Location", "ru": "Склад", "cs": "Sklad", "pl": "Magazyn", "de": "Lager"},
  "stock.quantity": {"en": "Quantity", "ru": "Количество", "cs": "Množství", "pl": "Ilość", "de": "Menge"},
  "stock.counted": {"en": "Counted", "ru": "Насчитано", "cs": "Napočítáno", "pl": "Policzono", "de": "Gezählt"},
  "stock.unitCost": {"en": "Price per unit", "ru": "Цена за единицу", "cs": "Cena za jednotku", "pl": "Cena za jednostkę", "de": "Preis pro Einheit"},
  "stock.salePrice": {"en": "Sale price per unit (empty = product price)", "ru": "Цена продажи за единицу (пусто — цена товара)", "cs": "Prodejní cena za jednotku (prázdné = cena zboží)", "pl": "Cena sprzedaży za jednostkę (puste = cena produktu)", "de": "Verkaufspreis pro Einheit (leer = Produktpreis)"},
  "stock.supplier": {"en": "Supplier", "ru": "Поставщик", "cs": "Dodavatel", "pl": "Dostawca", "de": "Lieferant"},
  "stock.paymentMethod": {"en": "Payment method", "ru": "Способ оплаты", "cs": "Způsob platby", "pl": "Metoda płatności", "de": "Zahlungsart"},
  "stock.specialist": {"en": "Counts for the master", "ru": "Засчитать мастеру", "cs": "Započítat mistrovi", "pl": "Zaliczyć mistrzowi", "de": "Dem Meister anrechnen"},
  "stock.specialistNone": {"en": "Nobody", "ru": "Никому", "cs": "Nikomu", "pl": "Nikomu", "de": "Niemandem"},
  "stock.save": {"en": "Save", "ru": "Сохранить", "cs": "Uložit", "pl": "Zapisz", "de": "Speichern"},
  "stock.sales": {"en": "Sales", "ru": "Продажи", "cs": "Prodeje", "pl": "Sprzedaż", "de": "Verkäufe"},
  "stock.void": {"en": "Void", "ru": "Отменить", "cs": "Zrušit", "pl": "Anuluj", "de": "Stornieren"},
  "stock.voidReason": {"en": "Why is the sale voided?", "ru": "Почему отменяется продажа?", "cs": "Proč se prodej ruší?", "pl": "Dlaczego sprzedaż jest anulowana?", "de": "Warum wird der Verkauf storniert?"},
  "stock.journal": {"en": "Stock journal", "ru": "Журнал склада", "cs": "Skladový deník", "pl": "Dziennik magazynu", "de": "Lagerjournal"},
  "stock.failed": {"en": "Could not save", "ru": "Не удалось сохранить", "cs": "Nepodařilo se uložit", "pl": "Nie udało się zapisać", "de": "Konnte nicht gespeichert werden"},
  "accounts.line.import": {"en": "Bank line", "ru": "Строка банка", "cs": "Řádek z banky", "pl": "Pozycja z banku", "de": "Bankzeile"},
  "accounts.import": {"en": "Import statement", "ru": "Загрузить выписку", "cs": "Nahrát výpis", "pl": "Wczytaj wyciąg", "de": "Auszug importieren"},
  "accounts.importFile": {"en": "Statement file (CSV or ABO/GPC)", "ru": "Файл выписки (CSV или ABO/GPC)", "cs": "Soubor výpisu (CSV nebo ABO/GPC)", "pl": "Plik wyciągu (CSV lub ABO/GPC)", "de": "Auszugsdatei (CSV oder ABO/GPC)"},
  "accounts.importHint": {"en": "Lines that match a visit, expense or entry already on the account are not added again.", "ru": "Строки, совпавшие с визитом, расходом или записью на счёте, повторно не добавляются.", "cs": "Řádky, které odpovídají návštěvě, výdaji nebo záznamu na účtu, se znovu nepřidají.", "pl": "Pozycje zgodne z wizytą, wydatkiem lub wpisem na koncie nie są dodawane ponownie.", "de": "Zeilen, die zu einem Termin, einer Ausgabe oder einer Buchung auf dem Konto passen, werden nicht erneut hinzugefügt."},
  "accounts.importStatus.matched": {"en": "Matches {what}", "ru": "Совпало: {what}", "cs": "Odpovídá: {what}", "pl": "Pasuje: {what}", "de": "Passt zu: {what}"},
  "accounts.importStatus.new": {"en": "New", "ru": "Новое", "cs": "Nové", "pl": "Nowe", "de": "Neu"},
  "accounts.importStatus.duplicate": {"en": "Already imported", "ru": "Уже загружено", "cs": "Už nahráno", "pl": "Już wczytane", "de": "Bereits importiert"},
  "accounts.importStatus.other_currency": {"en": "Another currency", "ru": "Другая валюта", "cs": "Jiná měna", "pl": "Inna waluta", "de": "Andere Währung"},
  "accounts.importApply": {"en": "Add {n} new line(s)", "ru": "Добавить новых строк: {n}", "cs": "Přidat nové řádky: {n}", "pl": "Dodaj nowe pozycje: {n}", "de": "{n} neue Zeile(n) hinzufügen"},
  "accounts.importNothing": {"en": "Nothing new to add", "ru": "Нового нет", "cs": "Nic nového", "pl": "Nic nowego", "de": "Nichts Neues"},
  "roles.title": {"en": "Roles", "ru": "Роли", "cs": "Role", "pl": "Role", "de": "Rollen"},
  "roles.hint": {"en": "What staff may do, by section. Give a staff member a role in their card; without one the old checkboxes decide.", "ru": "Что сотрудникам можно, по разделам. Роль назначается в карточке сотрудника; без роли решают прежние галочки.", "cs": "Co smějí zaměstnanci, po sekcích. Roli přidělíte v kartě zaměstnance; bez role rozhodují dosavadní zaškrtávátka.", "pl": "Co mogą pracownicy, według sekcji. Rolę przypisujesz w karcie pracownika; bez roli decydują dotychczasowe pola wyboru.", "de": "Was Mitarbeiter dürfen, nach Bereichen. Die Rolle vergeben Sie in der Mitarbeiterkarte; ohne Rolle entscheiden die bisherigen Häkchen."},
  "roles.role": {"en": "Role", "ru": "Роль", "cs": "Role", "pl": "Rola", "de": "Rolle"},
  "roles.none": {"en": "No role — the checkboxes below", "ru": "Без роли — галочки ниже", "cs": "Bez role — zaškrtávátka níže", "pl": "Bez roli — pola wyboru poniżej", "de": "Keine Rolle — die Häkchen unten"},
  "roles.decides": {"en": "The role decides what this staff member may do.", "ru": "Что можно сотруднику, решает роль.", "cs": "Co zaměstnanec smí, určuje role.", "pl": "O tym, co może pracownik, decyduje rola.", "de": "Die Rolle bestimmt, was dieser Mitarbeiter darf."},
  "roles.ready.admin": {"en": "Administrator", "ru": "Администратор", "cs": "Administrátor", "pl": "Administrator", "de": "Administrator"},
  "roles.ready.master": {"en": "Master", "ru": "Мастер", "cs": "Specialista", "pl": "Specjalista", "de": "Fachkraft"},
  "roles.ready.accountant": {"en": "Accountant", "ru": "Бухгалтер", "cs": "Účetní", "pl": "Księgowy", "de": "Buchhalter"},
  "roles.ready.readonly": {"en": "Read only", "ru": "Только чтение", "cs": "Jen čtení", "pl": "Tylko odczyt", "de": "Nur lesen"},
  "roles.section.visits": {"en": "Visits", "ru": "Визиты", "cs": "Návštěvy", "pl": "Wizyty", "de": "Termine"},
  "roles.section.clients": {"en": "Clients", "ru": "Клиенты", "cs": "Klienti", "pl": "Klienci", "de": "Kunden"},
  "roles.section.contacts": {"en": "Contacts", "ru": "Контакты", "cs": "Kontakty", "pl": "Kontakty", "de": "Kontakte"},
  "roles.section.money": {"en": "Money", "ru": "Деньги", "cs": "Peníze", "pl": "Pieniądze", "de": "Geld"},
  "roles.section.payroll": {"en": "Payroll", "ru": "Зарплата", "cs": "Mzdy", "pl": "Wynagrodzenia", "de": "Gehälter"},
  "roles.section.reports": {"en": "Reports", "ru": "Отчёты", "cs": "Přehledy", "pl": "Raporty", "de": "Berichte"},
  "roles.section.export": {"en": "Export", "ru": "Экспорт", "cs": "Export", "pl": "Eksport", "de": "Export"},
  "roles.section.campaigns": {"en": "Campaigns", "ru": "Рассылки", "cs": "Kampaně", "pl": "Kampanie", "de": "Kampagnen"},
  "roles.section.settings": {"en": "Settings", "ru": "Настройки", "cs": "Nastavení", "pl": "Ustawienia", "de": "Einstellungen"},
  "roles.section.stock": {"en": "Stock", "ru": "Склад", "cs": "Sklad", "pl": "Magazyn", "de": "Lager"},
  "roles.level.none": {"en": "none", "ru": "нет", "cs": "žádný", "pl": "brak", "de": "keine"},
  "roles.level.view": {"en": "view", "ru": "смотреть", "cs": "zobrazit", "pl": "podgląd", "de": "ansehen"},
  "roles.level.edit": {"en": "edit", "ru": "менять", "cs": "upravit", "pl": "edycja", "de": "bearbeiten"},
  "roles.nothing": {"en": "Nothing", "ru": "Ничего", "cs": "Nic", "pl": "Nic", "de": "Nichts"},
  "roles.new": {"en": "New role", "ru": "Новая роль", "cs": "Nová role", "pl": "Nowa rola", "de": "Neue Rolle"},
  "roles.name": {"en": "Role name", "ru": "Название роли", "cs": "Název role", "pl": "Nazwa roli", "de": "Name der Rolle"},
  "roles.save": {"en": "Save role", "ru": "Сохранить роль", "cs": "Uložit roli", "pl": "Zapisz rolę", "de": "Rolle speichern"},
  "roles.edit": {"en": "Edit", "ru": "Изменить", "cs": "Upravit", "pl": "Edytuj", "de": "Bearbeiten"},
  "roles.remove": {"en": "Remove", "ru": "Удалить", "cs": "Odebrat", "pl": "Usuń", "de": "Entfernen"},
  "roles.hideContacts": {"en": "Hide phone and e-mail", "ru": "Скрыть телефон и почту", "cs": "Skrýt telefon a e-mail", "pl": "Ukryj telefon i e-mail", "de": "Telefon und E-Mail verbergen"},
  "roles.hideAmounts": {"en": "Hide amounts", "ru": "Скрыть суммы", "cs": "Skrýt částky", "pl": "Ukryj kwoty", "de": "Beträge verbergen"},
  "roles.contactsHidden": {"en": "Phone and e-mail hidden", "ru": "Телефон и почта скрыты", "cs": "Telefon a e-mail skryté", "pl": "Telefon i e-mail ukryte", "de": "Telefon und E-Mail verborgen"},
  "roles.amountsHidden": {"en": "Amounts hidden", "ru": "Суммы скрыты", "cs": "Částky skryté", "pl": "Kwoty ukryte", "de": "Beträge verborgen"},
  "roles.saveFailed": {"en": "Could not save the role", "ru": "Не удалось сохранить роль", "cs": "Roli se nepodařilo uložit", "pl": "Nie udało się zapisać roli", "de": "Die Rolle konnte nicht gespeichert werden"},
  "roles.confirmRemove": {"en": "Remove the role {name}?", "ru": "Удалить роль {name}?", "cs": "Odebrat roli {name}?", "pl": "Usunąć rolę {name}?", "de": "Rolle {name} entfernen?"},
  "business.owners.title": {"en": "Owners", "ru": "Владельцы", "cs": "Majitelé", "pl": "Właściciele", "de": "Inhaber"},
  "business.owners.hint": {"en": "Co-owners work in the salon with the same rights as you. Only you, the main owner, add and remove owners and pay for the subscription. A co-owner needs their own owner account first.", "ru": "Совладельцы работают в салоне с теми же правами, что и вы. Добавлять и убирать владельцев и платить за подписку можете только вы, главный владелец. Совладельцу сначала нужен свой аккаунт владельца.", "cs": "Spolumajitelé pracují v salonu se stejnými právy jako vy. Majitele přidáváte a odebíráte a předplatné platíte jen vy jako hlavní majitel. Spolumajitel si nejdřív musí založit vlastní účet majitele.", "pl": "Współwłaściciele pracują w salonie z takimi samymi prawami jak Ty. Tylko Ty, główny właściciel, dodajesz i usuwasz właścicieli oraz płacisz za subskrypcję. Współwłaściciel potrzebuje najpierw własnego konta właściciela.", "de": "Mitinhaber arbeiten im Salon mit denselben Rechten wie Sie. Nur Sie als Hauptinhaber fügen Inhaber hinzu, entfernen sie und bezahlen das Abo. Ein Mitinhaber braucht zuerst ein eigenes Inhaberkonto."},
  "business.owners.hintCoOwner": {"en": "You are a co-owner. Only the main owner manages the owners and the subscription.", "ru": "Вы совладелец. Владельцами и подпиской управляет только главный владелец.", "cs": "Jste spolumajitel. Majitele a předplatné spravuje jen hlavní majitel.", "pl": "Jesteś współwłaścicielem. Tylko główny właściciel zarządza właścicielami i subskrypcją.", "de": "Sie sind Mitinhaber. Nur der Hauptinhaber verwaltet die Inhaber und das Abo."},
  "business.owners.main": {"en": "Main owner", "ru": "Главный владелец", "cs": "Hlavní majitel", "pl": "Główny właściciel", "de": "Hauptinhaber"},
  "business.owners.you": {"en": "(you)", "ru": "(вы)", "cs": "(vy)", "pl": "(Ty)", "de": "(Sie)"},
  "business.owners.email": {"en": "Owner e-mail", "ru": "Почта владельца", "cs": "E-mail majitele", "pl": "E-mail właściciela", "de": "E-Mail des Inhabers"},
  "business.owners.add": {"en": "Add owner", "ru": "Добавить владельца", "cs": "Přidat majitele", "pl": "Dodaj właściciela", "de": "Inhaber hinzufügen"},
  "business.owners.addFailed": {"en": "Could not add the owner", "ru": "Не удалось добавить владельца", "cs": "Majitele se nepodařilo přidat", "pl": "Nie udało się dodać właściciela", "de": "Der Inhaber konnte nicht hinzugefügt werden"},
  "business.owners.changeFailed": {"en": "Could not change the owners", "ru": "Не удалось изменить владельцев", "cs": "Majitele se nepodařilo změnit", "pl": "Nie udało się zmienić właścicieli", "de": "Die Inhaber konnten nicht geändert werden"},
  "business.owners.remove": {"en": "Remove", "ru": "Убрать", "cs": "Odebrat", "pl": "Usuń", "de": "Entfernen"},
  "business.owners.makeMain": {"en": "Make main owner", "ru": "Сделать главным", "cs": "Udělat hlavním", "pl": "Ustaw jako głównego", "de": "Zum Hauptinhaber machen"},
  "business.owners.confirmRemove": {"en": "Remove {name} from the owners? They lose access to the salon.", "ru": "Убрать {name} из владельцев? Доступ к салону пропадёт.", "cs": "Odebrat {name} z majitelů? Ztratí přístup k salonu.", "pl": "Usunąć {name} z właścicieli? Straci dostęp do salonu.", "de": "{name} als Inhaber entfernen? Der Zugang zum Salon geht verloren."},
  "business.owners.confirmSuper": {"en": "Make {name} the main owner? From then on only they manage the owners and pay; you stay a co-owner.", "ru": "Сделать {name} главным владельцем? Дальше владельцами и оплатой управляет только он(а), вы остаётесь совладельцем.", "cs": "Udělat z {name} hlavního majitele? Pak majitele a platby spravuje jen on(a), vy zůstanete spolumajitelem.", "pl": "Ustawić {name} jako głównego właściciela? Od tej chwili tylko ta osoba zarządza właścicielami i płatnościami; Ty pozostajesz współwłaścicielem.", "de": "{name} zum Hauptinhaber machen? Danach verwaltet nur diese Person die Inhaber und die Zahlungen; Sie bleiben Mitinhaber."},
  "business.salons.hint": {"en": "Everything in Xtrix is about the salon you are in. Clients and staff stay with their salon.", "ru": "Всё в Xtrix — про салон, в котором вы сейчас. Клиенты и сотрудники остаются в своём салоне.", "cs": "Vše v Xtrix se týká salonu, ve kterém právě jste. Klienti a zaměstnanci zůstávají ve svém salonu.", "pl": "Wszystko w Xtrix dotyczy salonu, w którym aktualnie jesteś. Klienci i personel pozostają w swoim salonie.", "de": "Alles in Xtrix bezieht sich auf den Salon, in dem Sie sich gerade befinden. Kunden und Mitarbeiter bleiben ihrem Salon zugeordnet."},
  "business.salons.current": {"en": "You are here", "ru": "Вы здесь", "cs": "Jste zde", "pl": "Jesteś tutaj", "de": "Sie sind hier"},
  "business.salons.switch": {"en": "Switch", "ru": "Перейти", "cs": "Přepnout", "pl": "Przełącz", "de": "Wechseln"},
  "business.salons.add": {"en": "Open another salon", "ru": "Открыть ещё салон", "cs": "Otevřít další salon", "pl": "Otwórz kolejny salon", "de": "Weiteren Salon eröffnen"},
  "business.salons.newName": {"en": "Name of the new salon", "ru": "Название нового салона", "cs": "Název nového salonu", "pl": "Nazwa nowego salonu", "de": "Name des neuen Salons"},
  "business.salons.create": {"en": "Open salon", "ru": "Открыть салон", "cs": "Otevřít salon", "pl": "Otwórz salon", "de": "Salon eröffnen"},
  "business.salons.switchFailed": {"en": "Could not switch the salon", "ru": "Не удалось перейти в салон", "cs": "Salon se nepodařilo přepnout", "pl": "Nie udało się przełączyć salonu", "de": "Der Salon konnte nicht gewechselt werden"},
  "business.salons.openFailed": {"en": "Could not open the salon", "ru": "Не удалось открыть салон", "cs": "Salon se nepodařilo otevřít", "pl": "Nie udało się otworzyć salonu", "de": "Der Salon konnte nicht eröffnet werden"},
  "business.sharedClients.title": {"en": "Shared client base", "ru": "Общая база клиентов", "cs": "Sdílená databáze klientů", "pl": "Wspólna baza klientów", "de": "Gemeinsame Kundendatenbank"},
  "business.sharedClients.hint": {"en": "When this salon and another of your salons both share, you can bring a client card over. Visits, notes, loyalty and consents stay in the salon where they happened. If your salons are separate companies, make sure you may share client data.", "ru": "Если этот и другой ваш салон оба делятся, карточку клиента можно перенести сюда. Визиты, заметки, лояльность и согласия остаются в салоне, где они были. Если салоны — разные юрлица, убедитесь, что вправе делиться данными клиентов.", "cs": "Když tento a jiný váš salon sdílejí, můžete sem převzít kartu klienta. Návštěvy, poznámky, věrnostní program a souhlasy zůstávají v salonu, kde vznikly. Pokud jsou vaše salony různé firmy, ověřte si, že smíte údaje klientů sdílet.", "pl": "Gdy ten salon i inny Twój salon udostępniają bazę, możesz przenieść tutaj kartę klienta. Wizyty, notatki, program lojalnościowy i zgody pozostają w salonie, w którym powstały. Jeśli Twoje salony to osobne firmy, upewnij się, że możesz udostępniać dane klientów.", "de": "Wenn dieser und ein anderer Ihrer Salons die Kundendaten teilen, können Sie eine Kundenkarte hierher übernehmen. Termine, Notizen, Treueprogramm und Einwilligungen bleiben in dem Salon, in dem sie entstanden sind. Wenn Ihre Salons getrennte Unternehmen sind, stellen Sie sicher, dass Sie Kundendaten teilen dürfen."},
  "business.sharedClients.switch": {"en": "Share client cards with my other salons", "ru": "Делиться карточками клиентов с моими другими салонами", "cs": "Sdílet karty klientů s mými dalšími salony", "pl": "Udostępniaj karty klientów moim pozostałym salonom", "de": "Kundenkarten mit meinen anderen Salons teilen"},
  "business.sharedClients.on": {"en": "Turn on", "ru": "Включить", "cs": "Zapnout", "pl": "Włącz", "de": "Aktivieren"},
  "business.sharedClients.off": {"en": "Turn off", "ru": "Выключить", "cs": "Vypnout", "pl": "Wyłącz", "de": "Deaktivieren"},
  "business.sharedClients.search": {"en": "Find a client of your other salons", "ru": "Найти клиента ваших других салонов", "cs": "Najít klienta vašich dalších salonů", "pl": "Znajdź klienta z Twoich pozostałych salonów", "de": "Kunden aus Ihren anderen Salons suchen"},
  "business.sharedClients.none": {"en": "Nobody found in the salons that share.", "ru": "В салонах, которые делятся, никого не нашлось.", "cs": "V salonech, které sdílejí, se nikdo nenašel.", "pl": "Nie znaleziono nikogo w salonach, które udostępniają bazę.", "de": "In den Salons, die Daten teilen, wurde niemand gefunden."},
  "business.sharedClients.bring": {"en": "Bring here", "ru": "Добавить сюда", "cs": "Přidat sem", "pl": "Dodaj tutaj", "de": "Hierher übernehmen"},
  "business.sharedClients.added": {"en": "{name} is now a client here", "ru": "{name} теперь клиент этого салона", "cs": "{name} je teď klientem tohoto salonu", "pl": "{name} jest teraz klientem tego salonu", "de": "{name} ist jetzt Kunde dieses Salons"},
  "business.sharedClients.failed": {"en": "Could not change the shared client base", "ru": "Не удалось изменить общую базу клиентов", "cs": "Sdílenou databázi klientů se nepodařilo změnit", "pl": "Nie udało się zmienić wspólnej bazy klientów", "de": "Die gemeinsame Kundendatenbank konnte nicht geändert werden"},
  "subscription.invoices.title": {"en": "Invoices", "ru": "Счета-фактуры", "cs": "Faktury", "pl": "Faktury", "de": "Rechnungen"},
  "subscription.invoices.empty": {"en": "No invoices yet. One comes with every payment.", "ru": "Фактур пока нет. Она выставляется на каждую оплату.", "cs": "Zatím žádné faktury. Ke každé platbě přijde jedna.", "pl": "Brak faktur. Każda płatność generuje jedną.", "de": "Noch keine Rechnungen. Zu jeder Zahlung wird eine erstellt."},
  "subscription.invoices.download": {"en": "Download PDF", "ru": "Скачать PDF", "cs": "Stáhnout PDF", "pl": "Pobierz PDF", "de": "PDF herunterladen"},
  "subscription.invoices.downloadFailed": {"en": "Could not download the invoice", "ru": "Не удалось скачать фактуру", "cs": "Fakturu se nepodařilo stáhnout", "pl": "Nie udało się pobrać faktury", "de": "Die Rechnung konnte nicht heruntergeladen werden"},
  "subscription.invoiceDetails.title": {"en": "Details for invoices", "ru": "Реквизиты для фактур", "cs": "Údaje pro faktury", "pl": "Dane do faktur", "de": "Rechnungsdaten"},
  "subscription.invoiceDetails.hint": {"en": "How your salon appears on invoices for the subscription. Empty fields use the salon name and address. Invoices already issued stay as they are.", "ru": "Как ваш салон указан в фактурах за подписку. Пустые поля — название и адрес салона. Уже выставленные фактуры не меняются.", "cs": "Jak je váš salon uveden na fakturách za předplatné. Prázdná pole použijí název a adresu salonu. Již vystavené faktury se nemění.", "pl": "Jak Twój salon jest wskazany na fakturach za subskrypcję. Puste pola używają nazwy i adresu salonu. Już wystawione faktury się nie zmieniają.", "de": "Wie Ihr Salon auf den Rechnungen für das Abonnement erscheint. Leere Felder verwenden Name und Adresse des Salons. Bereits ausgestellte Rechnungen bleiben unverändert."},
  "subscription.invoiceDetails.name": {"en": "Company name", "ru": "Название компании", "cs": "Název firmy", "pl": "Nazwa firmy", "de": "Firmenname"},
  "subscription.invoiceDetails.address": {"en": "Billing address", "ru": "Адрес для фактур", "cs": "Fakturační adresa", "pl": "Adres rozliczeniowy", "de": "Rechnungsadresse"},
  "subscription.invoiceDetails.ico": {"en": "Company ID (IČO)", "ru": "Рег. номер (IČO)", "cs": "IČO", "pl": "Numer firmy (IČO)", "de": "Firmennummer (IČO)"},
  "subscription.invoiceDetails.dic": {"en": "VAT ID (DIČ)", "ru": "Налоговый номер (DIČ)", "cs": "DIČ", "pl": "Numer VAT (DIČ)", "de": "USt-IdNr. (DIČ)"},
  "subscription.invoiceDetails.save": {"en": "Save details", "ru": "Сохранить реквизиты", "cs": "Uložit údaje", "pl": "Zapisz dane", "de": "Daten speichern"},
  "subscription.invoiceDetails.saved": {"en": "Saved. New invoices will carry these details.", "ru": "Сохранено. Новые фактуры будут с этими реквизитами.", "cs": "Uloženo. Nové faktury ponesou tyto údaje.", "pl": "Zapisano. Nowe faktury będą zawierać te dane.", "de": "Gespeichert. Neue Rechnungen enthalten diese Daten."},
  "subscription.invoiceDetails.failed": {"en": "Could not save the details", "ru": "Не удалось сохранить реквизиты", "cs": "Údaje se nepodařilo uložit", "pl": "Nie udało się zapisać danych", "de": "Die Daten konnten nicht gespeichert werden"},
  "subscription.bankTransfer.ask": {"en": "Pay by invoice", "ru": "Оплатить по фактуре", "cs": "Zaplatit na fakturu", "pl": "Zapłać na podstawie faktury", "de": "Per Rechnung zahlen"},
  "subscription.bankTransfer.issued": {"en": "Invoice issued. The plan works now; pay by the due date, after it Xtrix is read-only until the money arrives.", "ru": "Фактура выставлена. Тариф уже работает; оплатите до срока, после него Xtrix только для чтения, пока не придут деньги.", "cs": "Faktura je vystavena. Tarif už funguje; zaplaťte do splatnosti, potom je Xtrix jen pro čtení, dokud peníze nepřijdou.", "pl": "Faktura wystawiona. Plan już działa; zapłać do terminu płatności, po nim Xtrix będzie tylko do odczytu, dopóki pieniądze nie wpłyną.", "de": "Rechnung ausgestellt. Der Tarif ist bereits aktiv; zahlen Sie bis zum Fälligkeitsdatum, danach ist Xtrix schreibgeschützt, bis das Geld eingeht."},
  "subscription.bankTransfer.account": {"en": "Account", "ru": "Счёт", "cs": "Účet", "pl": "Konto", "de": "Konto"},
  "subscription.bankTransfer.reference": {"en": "Reference (variable symbol)", "ru": "Назначение платежа (VS)", "cs": "Variabilní symbol", "pl": "Numer referencyjny (symbol zmienny)", "de": "Verwendungszweck (variables Symbol)"},
  "subscription.bankTransfer.amount": {"en": "Amount", "ru": "Сумма", "cs": "Částka", "pl": "Kwota", "de": "Betrag"},
  "subscription.bankTransfer.due": {"en": "Due", "ru": "Оплатить до", "cs": "Splatnost", "pl": "Termin płatności", "de": "Fällig am"},
  "subscription.bankTransfer.openInvoice": {"en": "Pay the open invoice first", "ru": "Сначала оплатите открытую фактуру", "cs": "Nejdřív zaplaťte otevřenou fakturu", "pl": "Najpierw zapłać otwartą fakturę", "de": "Bezahlen Sie zuerst die offene Rechnung"},
  "subscription.bankTransfer.unavailable": {"en": "Paying by invoice is not available now", "ru": "Оплата по фактуре сейчас недоступна", "cs": "Platba na fakturu teď není k dispozici", "pl": "Płatność na podstawie faktury jest teraz niedostępna", "de": "Die Zahlung per Rechnung ist derzeit nicht verfügbar"},
  "subscription.bankTransfer.failed": {"en": "Could not issue the invoice", "ru": "Не удалось выставить фактуру", "cs": "Fakturu se nepodařilo vystavit", "pl": "Nie udało się wystawić faktury", "de": "Die Rechnung konnte nicht ausgestellt werden"},
  "subscription.invoices.unpaid": {"en": "unpaid, due {date}", "ru": "не оплачена, срок {date}", "cs": "nezaplaceno, splatnost {date}", "pl": "niezapłacona, termin {date}", "de": "unbezahlt, fällig am {date}"},
  "platform.unpaid.title": {"en": "Invoices waiting for a transfer", "ru": "Фактуры, ждущие перевода", "cs": "Faktury čekající na převod", "pl": "Faktury oczekujące na przelew", "de": "Rechnungen mit ausstehender Überweisung"},
  "platform.unpaid.hint": {"en": "Check the bank statement first: the reference is the invoice number. Marking it paid opens the plan for its full period.", "ru": "Сначала проверьте выписку: назначение платежа — номер фактуры. Отметка открывает тариф на весь период.", "cs": "Nejdřív zkontrolujte výpis: variabilní symbol je číslo faktury. Označení otevře tarif na celé období.", "pl": "Najpierw sprawdź wyciąg bankowy: numer referencyjny to numer faktury. Oznaczenie jako zapłacona otwiera plan na cały okres.", "de": "Prüfen Sie zuerst den Kontoauszug: Der Verwendungszweck ist die Rechnungsnummer. Die Markierung als bezahlt schaltet den Tarif für den gesamten Zeitraum frei."},
  "platform.unpaid.empty": {"en": "No invoices are waiting.", "ru": "Неоплаченных фактур нет.", "cs": "Žádné faktury nečekají.", "pl": "Żadne faktury nie oczekują.", "de": "Keine Rechnungen ausstehend."},
  "platform.unpaid.due": {"en": "due", "ru": "срок", "cs": "splatnost", "pl": "termin", "de": "fällig"},
  "platform.unpaid.markPaid": {"en": "Money arrived", "ru": "Деньги пришли", "cs": "Peníze přišly", "pl": "Pieniądze wpłynęły", "de": "Geld eingegangen"},
  "platform.unpaid.failed": {"en": "Could not mark the invoice paid", "ru": "Не удалось отметить оплату", "cs": "Platbu se nepodařilo označit", "pl": "Nie udało się oznaczyć faktury jako zapłaconej", "de": "Die Rechnung konnte nicht als bezahlt markiert werden"},
  "payments.connect.title": {"en": "Card payments (Stripe)", "ru": "Оплата картой (Stripe)", "cs": "Platby kartou (Stripe)", "pl": "Płatności kartą (Stripe)", "de": "Kartenzahlungen (Stripe)"},
  "payments.connect.hint": {"en": "Connect the salon's Stripe account to take deposits and prepayments from clients online. Stripe asks for the salon's details and bank account on its own pages.", "ru": "Подключите Stripe-аккаунт салона, чтобы принимать от клиентов депозиты и предоплату онлайн. Реквизиты и счёт Stripe спросит на своих страницах.", "cs": "Připojte účet Stripe salonu a přijímejte od klientů zálohy a platby předem online. Údaje salonu a bankovní účet si Stripe vyžádá na svých stránkách.", "pl": "Połącz konto Stripe salonu, aby przyjmować od klientów zaliczki i płatności z góry online. Dane salonu i konto bankowe Stripe poprosi podać na swoich stronach.", "de": "Verbinden Sie das Stripe-Konto des Salons, um online Anzahlungen und Vorauszahlungen von Kunden anzunehmen. Die Daten des Salons und das Bankkonto fragt Stripe auf seinen eigenen Seiten ab."},
  "payments.connect.pending": {"en": "Stripe is still checking the account or needs more details.", "ru": "Stripe ещё проверяет аккаунт или просит дополнительные данные.", "cs": "Stripe účet ještě ověřuje nebo potřebuje další údaje.", "pl": "Stripe nadal weryfikuje konto lub potrzebuje dodatkowych danych.", "de": "Stripe prüft das Konto noch oder benötigt weitere Angaben."},
  "payments.connect.ready": {"en": "Deposits go to the salon's Stripe account. Payouts and receipts are in Stripe.", "ru": "Депозиты идут на Stripe-аккаунт салона. Выплаты и чеки — в Stripe.", "cs": "Zálohy jdou na účet Stripe salonu. Výplaty a doklady jsou ve Stripe.", "pl": "Zaliczki trafiają na konto Stripe salonu. Wypłaty i dokumenty są w Stripe.", "de": "Anzahlungen gehen auf das Stripe-Konto des Salons. Auszahlungen und Belege finden Sie in Stripe."},
  "payments.connect.on": {"en": "Connected", "ru": "Подключено", "cs": "Připojeno", "pl": "Połączono", "de": "Verbunden"},
  "payments.connect.start": {"en": "Connect Stripe", "ru": "Подключить Stripe", "cs": "Připojit Stripe", "pl": "Połącz Stripe", "de": "Stripe verbinden"},
  "payments.connect.continue": {"en": "Continue in Stripe", "ru": "Продолжить в Stripe", "cs": "Pokračovat ve Stripe", "pl": "Kontynuuj w Stripe", "de": "Weiter in Stripe"},
  "payments.connect.failed": {"en": "Could not open Stripe. Try again.", "ru": "Не удалось открыть Stripe. Попробуйте ещё раз.", "cs": "Stripe se nepodařilo otevřít. Zkuste to znovu.", "pl": "Nie udało się otworzyć Stripe. Spróbuj ponownie.", "de": "Stripe konnte nicht geöffnet werden. Versuchen Sie es erneut."},
  "platform.title": {"en": "Platform statistics", "ru": "Статистика платформы", "cs": "Statistiky platformy", "pl": "Statystyki platformy", "de": "Plattformstatistiken"},
  "platform.adminsOnly": {"en": "Only platform admins can see this page.", "ru": "Эта страница только для администраторов платформы.", "cs": "Tuto stránku vidí jen administrátoři platformy.", "pl": "Tę stronę widzą tylko administratorzy platformy.", "de": "Diese Seite können nur Plattform-Administratoren sehen."},
  "platform.period": {"en": "Period", "ru": "Период", "cs": "Období", "pl": "Okres", "de": "Zeitraum"},
  "platform.days": {"en": "Last {n} days", "ru": "Последние {n} дн.", "cs": "Posledních {n} dní", "pl": "Ostatnie {n} dni", "de": "Letzte {n} Tage"},
  "platform.sort": {"en": "Sort by", "ru": "Сортировка", "cs": "Řadit podle", "pl": "Sortuj według", "de": "Sortieren nach"},
  "platform.hint": {"en": "Visits booked, messages and AI requests made in the period; sent / failed. Files and clients are all-time.", "ru": "Визиты, сообщения и запросы ИИ, созданные за период; отправлено / с ошибкой. Файлы и клиенты — за всё время.", "cs": "Návštěvy, zprávy a dotazy na AI vytvořené v období; odesláno / s chybou. Soubory a klienti za celou dobu.", "pl": "Wizyty, wiadomości i zapytania do AI utworzone w okresie; wysłane / z błędem. Pliki i klienci za cały czas.", "de": "Im Zeitraum gebuchte Termine, Nachrichten und KI-Anfragen; gesendet / fehlgeschlagen. Dateien und Kunden insgesamt."},
  "platform.totals.salons": {"en": "Salons", "ru": "Салоны", "cs": "Salony", "pl": "Salony", "de": "Salons"},
  "platform.col.salon": {"en": "Salon", "ru": "Салон", "cs": "Salon", "pl": "Salon", "de": "Salon"},
  "platform.col.owner": {"en": "Owner", "ru": "Владелец", "cs": "Majitel", "pl": "Właściciel", "de": "Inhaber"},
  "platform.col.staff": {"en": "Staff", "ru": "Сотрудники", "cs": "Personál", "pl": "Personel", "de": "Mitarbeiter"},
  "platform.col.clients": {"en": "Clients", "ru": "Клиенты", "cs": "Klienti", "pl": "Klienci", "de": "Kunden"},
  "platform.col.visits": {"en": "Visits", "ru": "Визиты", "cs": "Návštěvy", "pl": "Wizyty", "de": "Termine"},
  "platform.col.messages": {"en": "Messages", "ru": "Сообщения", "cs": "Zprávy", "pl": "Wiadomości", "de": "Nachrichten"},
  "platform.col.ai": {"en": "AI requests", "ru": "Запросы ИИ", "cs": "Dotazy na AI", "pl": "Zapytania do AI", "de": "KI-Anfragen"},
  "platform.col.files": {"en": "Files", "ru": "Файлы", "cs": "Soubory", "pl": "Pliki", "de": "Dateien"},
  "platform.col.errors": {"en": "Errors", "ru": "Ошибки", "cs": "Chyby", "pl": "Błędy", "de": "Fehler"},
  "platform.col.created": {"en": "Newest", "ru": "Новые", "cs": "Nejnovější", "pl": "Najnowsze", "de": "Neueste"},
  "platform.demo": {"en": "demo", "ru": "демо", "cs": "demo", "pl": "demo", "de": "Demo"},
  "platform.visitsTotal": {"en": "{n} visits all-time", "ru": "{n} визитов за всё время", "cs": "{n} návštěv celkem", "pl": "{n} wizyt łącznie", "de": "{n} Termine insgesamt"},
  "platform.filesCount": {"en": "{n} files", "ru": "{n} файлов", "cs": "{n} souborů", "pl": "{n} plików", "de": "{n} Dateien"},
  "platform.growth.title": {"en": "Growth", "ru": "Рост", "cs": "Růst", "pl": "Wzrost", "de": "Wachstum"},
  "platform.growth.signups": {"en": "New salons", "ru": "Новые салоны", "cs": "Nové salony", "pl": "Nowe salony", "de": "Neue Salons"},
  "platform.growth.trials": {"en": "Trials started", "ru": "Начали пробный", "cs": "Zahájené zkušební", "pl": "Rozpoczęte okresy próbne", "de": "Gestartete Testphasen"},
  "platform.growth.conversion": {"en": "Trial → paid", "ru": "Пробный → платный", "cs": "Zkušební → placené", "pl": "Próbny → płatny", "de": "Test → bezahlt"},
  "platform.growth.of": {"en": "{n} of {total}", "ru": "{n} из {total}", "cs": "{n} z {total}", "pl": "{n} z {total}", "de": "{n} von {total}"},
  "platform.growth.paying": {"en": "Paying now", "ru": "Платят сейчас", "cs": "Platí nyní", "pl": "Płacą teraz", "de": "Zahlen jetzt"},
  "platform.growth.churn": {"en": "Churn", "ru": "Отток", "cs": "Odchod", "pl": "Odpływ", "de": "Abwanderung"},
  "platform.growth.revenue": {"en": "Subscription revenue", "ru": "Выручка подписок", "cs": "Tržby z předplatného", "pl": "Przychód z subskrypcji", "de": "Abo-Umsatz"},
  "platform.growth.byDay": {"en": "New salons by day", "ru": "Новые салоны по дням", "cs": "Nové salony po dnech", "pl": "Nowe salony według dni", "de": "Neue Salons pro Tag"},
  "platform.growth.hint": {"en": "New salons leave out demo salons. Trial → paid: of the trials that ended in the period, how many owners pay. Churn: owners whose paid plan ended in the period and who pay no more. Revenue is per currency, never converted.", "ru": "Новые салоны — без демо. «Пробный → платный»: из пробных, закончившихся за период, сколько владельцев платят. Отток: владельцы, чья платная подписка закончилась за период и больше не платят. Выручка — в своей валюте, без пересчёта.", "cs": "Nové salony bez demo salonů. „Zkušební → placené“: kolik majitelů ze zkušebních období ukončených v období platí. Odchod: majitelé, jejichž placené předplatné v období skončilo a už neplatí. Tržby v původní měně, bez přepočtu.", "pl": "Nowe salony bez salonów demo. „Próbny → płatny”: ilu właścicieli z okresów próbnych zakończonych w tym okresie płaci. Odpływ: właściciele, których płatna subskrypcja skończyła się w tym okresie i już nie płacą. Przychód w swojej walucie, bez przeliczania.", "de": "Neue Salons ohne Demo-Salons. „Test → bezahlt“: wie viele Inhaber aus im Zeitraum beendeten Testphasen zahlen. Abwanderung: Inhaber, deren bezahltes Abo im Zeitraum endete und die nicht mehr zahlen. Umsatz pro Währung, ohne Umrechnung."},
  "nav.platform": {"en": "Platform", "ru": "Платформа", "cs": "Platforma", "pl": "Platforma", "de": "Plattform"},
  'audit.title': { en: 'Action log', ru: 'Журнал действий', cs: 'Protokol akcí', pl: 'Dziennik działań', de: 'Aktionsprotokoll' },
  'audit.description': {
    en: 'Who changed what in your business, and when. The log is read-only and never stores personal data, questionnaire answers or payment details.',
    ru: 'Кто, когда и что изменил в вашем бизнесе. Журнал доступен только для чтения и не содержит персональных данных, ответов на анкеты и платёжных реквизитов.',
    cs: 'Kdo, kdy a co změnil ve vaší firmě. Protokol je pouze pro čtení a neobsahuje osobní údaje, odpovědi z dotazníků ani platební údaje.',
    pl: 'Kto, kiedy i co zmienił w Twojej firmie. Dziennik jest tylko do odczytu i nie zawiera danych osobowych, odpowiedzi z ankiet ani danych płatniczych.',
    de: 'Wer hat was in Ihrem Unternehmen wann geändert. Das Protokoll ist schreibgeschützt und enthält keine personenbezogenen Daten, Fragebogenantworten oder Zahlungsdaten.',
  },
  'audit.readOnly': { en: 'Read-only history', ru: 'История только для чтения', cs: 'Historie jen pro čtení', pl: 'Historia tylko do odczytu', de: 'Schreibgeschützter Verlauf' },
  'audit.noAccess': {
    en: 'You do not have access to the action log.',
    ru: 'У вас нет доступа к журналу действий.',
    cs: 'K protokolu akcí nemáte přístup.',
    pl: 'Nie masz dostępu do dziennika działań.',
    de: 'Sie haben keinen Zugriff auf das Aktionsprotokoll.',
  },
  'audit.filters': { en: 'Filters', ru: 'Фильтры', cs: 'Filtry', pl: 'Filtry', de: 'Filter' },
  'audit.action': { en: 'Action', ru: 'Действие', cs: 'Akce', pl: 'Akcja', de: 'Aktion' },
  'audit.allActions': { en: 'All actions', ru: 'Все действия', cs: 'Všechny akce', pl: 'Wszystkie akcje', de: 'Alle Aktionen' },
  'audit.entity': { en: 'Record type', ru: 'Тип записи', cs: 'Typ záznamu', pl: 'Typ rekordu', de: 'Datensatztyp' },
  'audit.allEntities': { en: 'All records', ru: 'Все записи', cs: 'Všechny záznamy', pl: 'Wszystkie rekordy', de: 'Alle Datensätze' },
  'audit.actor': { en: 'Actor', ru: 'Автор', cs: 'Autor', pl: 'Autor', de: 'Urheber' },
  'audit.allActors': { en: 'Everyone', ru: 'Все', cs: 'Všichni', pl: 'Wszyscy', de: 'Alle' },
  'audit.dateFrom': { en: 'From date', ru: 'С даты', cs: 'Od data', pl: 'Od daty', de: 'Ab Datum' },
  'audit.dateTo': { en: 'To date', ru: 'По дату', cs: 'Do data', pl: 'Do daty', de: 'Bis Datum' },
  'audit.dateRangeInvalid': {
    en: 'The start date is after the end date.',
    ru: 'Дата начала позже даты окончания.',
    cs: 'Datum začátku je po datu konce.',
    pl: 'Data początkowa jest późniejsza niż data końcowa.',
    de: 'Das Startdatum liegt nach dem Enddatum.',
  },
  'audit.apply': { en: 'Apply', ru: 'Применить', cs: 'Použít', pl: 'Zastosuj', de: 'Anwenden' },
  'audit.reset': { en: 'Reset', ru: 'Сбросить', cs: 'Zrušit filtry', pl: 'Wyczyść filtry', de: 'Filter zurücksetzen' },
  'audit.export': { en: 'Export CSV', ru: 'Экспорт CSV', cs: 'Export CSV', pl: 'Eksportuj CSV', de: 'CSV exportieren' },
  'audit.exporting': { en: 'Exporting...', ru: 'Экспортируем...', cs: 'Exportuji...', pl: 'Eksportowanie...', de: 'Wird exportiert...' },
  'audit.exportError': {
    en: 'Could not download the CSV file.',
    ru: 'Не удалось скачать CSV.',
    cs: 'CSV se nepodařilo stáhnout.',
    pl: 'Nie udało się pobrać pliku CSV.',
    de: 'Die CSV-Datei konnte nicht heruntergeladen werden.',
  },
  'audit.empty': {
    en: 'No entries match the selected filters.',
    ru: 'Записей по выбранным фильтрам нет.',
    cs: 'Podle zvolených filtrů nejsou žádné záznamy.',
    pl: 'Brak wpisów pasujących do wybranych filtrów.',
    de: 'Keine Einträge entsprechen den gewählten Filtern.',
  },
  'audit.when': { en: 'When', ru: 'Когда', cs: 'Kdy', pl: 'Kiedy', de: 'Wann' },
  'audit.who': { en: 'Who', ru: 'Кто', cs: 'Kdo', pl: 'Kto', de: 'Wer' },
  'audit.what': { en: 'What', ru: 'Что', cs: 'Co', pl: 'Co', de: 'Was' },
  'audit.details': { en: 'Details', ru: 'Детали', cs: 'Podrobnosti', pl: 'Szczegóły', de: 'Details' },
  'audit.requestId': { en: 'Request ID', ru: 'ID запроса', cs: 'ID požadavku', pl: 'ID żądania', de: 'Anfrage-ID' },
  'audit.fieldsChanged': { en: 'Changed: {fields}', ru: 'Изменено: {fields}', cs: 'Změněno: {fields}', pl: 'Zmieniono: {fields}', de: 'Geändert: {fields}' },
  'audit.createdFields': { en: 'Fields: {fields}', ru: 'Поля: {fields}', cs: 'Pole: {fields}', pl: 'Pola: {fields}', de: 'Felder: {fields}' },
  'audit.noDetails': { en: 'No details', ru: 'Без деталей', cs: 'Bez podrobností', pl: 'Brak szczegółów', de: 'Keine Details' },
  'audit.unknownActor': { en: 'Unknown user', ru: 'Неизвестный пользователь', cs: 'Neznámý uživatel', pl: 'Nieznany użytkownik', de: 'Unbekannter Benutzer' },
  'audit.role.admin': { en: 'Administrator', ru: 'Администратор', cs: 'Administrátor', pl: 'Administrator', de: 'Administrator' },
  'audit.role.businessOwner': { en: 'Business owner', ru: 'Владелец бизнеса', cs: 'Majitel firmy', pl: 'Właściciel firmy', de: 'Unternehmensinhaber' },
  'audit.role.specialist': { en: 'Specialist', ru: 'Специалист', cs: 'Specialista', pl: 'Specjalista', de: 'Spezialist' },
  'audit.role.employee': { en: 'Employee', ru: 'Сотрудник', cs: 'Zaměstnanec', pl: 'Pracownik', de: 'Mitarbeiter' },
  'audit.role.system': { en: 'System', ru: 'Система', cs: 'Systém', pl: 'System', de: 'System' },
  'audit.role.guest': { en: 'Guest', ru: 'Гость', cs: 'Host', pl: 'Gość', de: 'Gast' },
  'audit.action.visitCreated': { en: 'Visit created', ru: 'Визит создан', cs: 'Návštěva vytvořena', pl: 'Wizyta utworzona', de: 'Termin erstellt' },
  'audit.action.visitUpdated': { en: 'Visit updated', ru: 'Визит изменён', cs: 'Návštěva upravena', pl: 'Wizyta zmieniona', de: 'Termin geändert' },
  'audit.action.visitMoved': { en: 'Visit moved', ru: 'Визит перенесён', cs: 'Návštěva přesunuta', pl: 'Wizyta przeniesiona', de: 'Termin verschoben' },
  'audit.action.visitCancelled': { en: 'Visit cancelled', ru: 'Визит отменён', cs: 'Návštěva zrušena', pl: 'Wizyta anulowana', de: 'Termin storniert' },
  'audit.action.visitRescheduled': { en: 'Visit moved by the client', ru: 'Визит перенесён клиентом', cs: 'Návštěvu přesunul klient', pl: 'Wizyta przeniesiona przez klienta', de: 'Termin vom Kunden verschoben' },
  'audit.action.paymentPaid': { en: 'Payment received', ru: 'Платёж получен', cs: 'Platba přijata', pl: 'Płatność przyjęta', de: 'Zahlung erhalten' },
  'audit.action.paymentFailed': { en: 'Payment failed', ru: 'Платёж не прошёл', cs: 'Platba selhala', pl: 'Płatność nie powiodła się', de: 'Zahlung fehlgeschlagen' },
  'audit.action.paymentRefunded': { en: 'Refund issued', ru: 'Возврат выполнен', cs: 'Vrácení provedeno', pl: 'Zwrot zrealizowany', de: 'Rückerstattung erfolgt' },
  'audit.action.questionnaireSubmitted': {
    en: 'Questionnaire submitted',
    ru: 'Анкета заполнена',
    cs: 'Dotazník vyplněn',
    pl: 'Ankieta wypełniona',
    de: 'Fragebogen ausgefüllt',
  },
  'audit.action.clientUpdated': {
    en: 'Client card updated',
    ru: 'Карточка клиента изменена',
    cs: 'Karta klienta upravena',
    pl: 'Karta klienta zaktualizowana',
    de: 'Kundenkarte aktualisiert',
  },
  'audit.entity.visit': { en: 'Visit', ru: 'Визит', cs: 'Návštěva', pl: 'Wizyta', de: 'Termin' },
  'audit.entity.payment': { en: 'Payment', ru: 'Платёж', cs: 'Platba', pl: 'Płatność', de: 'Zahlung' },
  'audit.entity.questionnaire': { en: 'Questionnaire', ru: 'Анкета', cs: 'Dotazník', pl: 'Ankieta', de: 'Fragebogen' },
  'audit.entity.client': { en: 'Client', ru: 'Клиент', cs: 'Klient', pl: 'Klient', de: 'Kunde' },
  'audit.field.status': { en: 'Status', ru: 'Статус', cs: 'Stav', pl: 'Status', de: 'Status' },
  'audit.field.dateStart': { en: 'Start', ru: 'Начало', cs: 'Začátek', pl: 'Początek', de: 'Beginn' },
  'audit.field.dateEnd': { en: 'End', ru: 'Окончание', cs: 'Konec', pl: 'Koniec', de: 'Ende' },
  'audit.field.serviceId': { en: 'Service', ru: 'Услуга', cs: 'Služba', pl: 'Usługa', de: 'Leistung' },
  'audit.field.serviceName': { en: 'Service name', ru: 'Название услуги', cs: 'Název služby', pl: 'Nazwa usługi', de: 'Name der Leistung' },
  'audit.field.specialistId': { en: 'Specialist', ru: 'Специалист', cs: 'Specialista', pl: 'Specjalista', de: 'Spezialist' },
  'audit.field.price': { en: 'Price', ru: 'Цена', cs: 'Cena', pl: 'Cena', de: 'Preis' },
  'audit.field.paymentMethod': { en: 'Payment method', ru: 'Способ оплаты', cs: 'Způsob platby', pl: 'Metoda płatności', de: 'Zahlungsmethode' },
  'audit.field.items': { en: 'Items', ru: 'Позиции', cs: 'Položky', pl: 'Pozycje', de: 'Positionen' },
  'audit.field.itemsCount': { en: 'Item count', ru: 'Количество позиций', cs: 'Počet položek', pl: 'Liczba pozycji', de: 'Anzahl der Positionen' },
  'audit.field.fullName': { en: 'Name', ru: 'Имя', cs: 'Jméno', pl: 'Imię i nazwisko', de: 'Name' },
  'audit.field.birthDate': { en: 'Birth date', ru: 'Дата рождения', cs: 'Datum narození', pl: 'Data urodzenia', de: 'Geburtsdatum' },
  'audit.field.gender': { en: 'Gender', ru: 'Пол', cs: 'Pohlaví', pl: 'Płeć', de: 'Geschlecht' },
  'audit.field.contactPhone': { en: 'Phone', ru: 'Телефон', cs: 'Telefon', pl: 'Telefon', de: 'Telefon' },
  'audit.field.contactEmail': { en: 'Email', ru: 'Email', cs: 'E-mail', pl: 'E-mail', de: 'E-Mail' },
  'audit.field.locationLat': { en: 'Latitude', ru: 'Широта', cs: 'Zeměpisná šířka', pl: 'Szerokość geograficzna', de: 'Breitengrad' },
  'audit.field.locationLon': { en: 'Longitude', ru: 'Долгота', cs: 'Zeměpisná délka', pl: 'Długość geograficzna', de: 'Längengrad' },
  'audit.field.language': { en: 'Language', ru: 'Язык', cs: 'Jazyk', pl: 'Język', de: 'Sprache' },
  'audit.field.amount': { en: 'Amount', ru: 'Сумма', cs: 'Částka', pl: 'Kwota', de: 'Betrag' },
  'audit.field.currency': { en: 'Currency', ru: 'Валюта', cs: 'Měna', pl: 'Waluta', de: 'Währung' },
  'audit.field.provider': { en: 'Provider', ru: 'Провайдер', cs: 'Poskytovatel', pl: 'Dostawca', de: 'Anbieter' },
  'audit.field.providerEventId': {
    en: 'Provider event ID',
    ru: 'ID события провайдера',
    cs: 'ID události poskytovatele',
    pl: 'ID zdarzenia dostawcy',
    de: 'Ereignis-ID des Anbieters',
  },
  'audit.field.refundId': { en: 'Refund ID', ru: 'ID возврата', cs: 'ID vrácení', pl: 'ID zwrotu', de: 'Rückerstattungs-ID' },
  'audit.field.version': { en: 'Version', ru: 'Версия', cs: 'Verze', pl: 'Wersja', de: 'Version' },
  'audit.field.fieldsCount': { en: 'Field count', ru: 'Количество полей', cs: 'Počet polí', pl: 'Liczba pól', de: 'Anzahl der Felder' },
  'audit.field.answeredCount': { en: 'Answered count', ru: 'Количество ответов', cs: 'Počet odpovědí', pl: 'Liczba odpowiedzi', de: 'Anzahl der Antworten' },
  "audit.action.questionnaireViewed": {"en": "Questionnaire answers opened", "ru": "Открыты ответы анкеты", "cs": "Otevřeny odpovědi dotazníku", "pl": "Otwarto odpowiedzi ankiety", "de": "Fragebogenantworten geöffnet"},
  "audit.action.questionnaireDownloaded": {"en": "Questionnaire file downloaded", "ru": "Скачан файл анкеты", "cs": "Stažen soubor dotazníku", "pl": "Pobrano plik ankiety", "de": "Fragebogendatei heruntergeladen"},
  "audit.field.visitId": {"en": "Visit", "ru": "Визит", "cs": "Návštěva", "pl": "Wizyta", "de": "Termin"},
  "audit.field.file": {"en": "File", "ru": "Файл", "cs": "Soubor", "pl": "Plik", "de": "Datei"},
  "audit.field.attachmentId": {"en": "Attachment", "ru": "Вложение", "cs": "Příloha", "pl": "Załącznik", "de": "Anhang"},
  "audit.value.filePdf": {"en": "PDF of the answers", "ru": "PDF с ответами", "cs": "PDF s odpověďmi", "pl": "PDF z odpowiedziami", "de": "PDF mit den Antworten"},
  "audit.value.fileAttachment": {"en": "Attached file", "ru": "Приложенный файл", "cs": "Přiložený soubor", "pl": "Załączony plik", "de": "Angehängte Datei"},
  'audit.field.photoUrl': { en: 'Photo', ru: 'Фотография', cs: 'Fotografie', pl: 'Zdjęcie', de: 'Foto' },
  'audit.field.note': { en: 'Note', ru: 'Заметка', cs: 'Poznámka', pl: 'Notatka', de: 'Notiz' },
  'audit.action.visitDeleted': { en: 'Visit deleted', ru: 'Визит удалён', cs: 'Návštěva smazána', pl: 'Wizyta usunięta', de: 'Termin gelöscht' },
  'audit.action.visitRestored': { en: 'Visit restored', ru: 'Визит восстановлен', cs: 'Návštěva obnovena', pl: 'Wizyta przywrócona', de: 'Termin wiederhergestellt' },
  'audit.action.visitRepriced': { en: 'Visit price changed', ru: 'Цена визита изменена', cs: 'Cena návštěvy změněna', pl: 'Cena wizyty zmieniona', de: 'Terminpreis geändert' },
  'audit.action.visitPriceCorrected': {
    en: 'Visit price corrected',
    ru: 'Цена визита исправлена',
    cs: 'Cena návštěvy opravena',
    pl: 'Cena wizyty poprawiona',
    de: 'Terminpreis korrigiert',
  },
  'audit.action.visitSettlementEntryRecorded': {
    en: 'Visit payment entry recorded',
    ru: 'Записана оплата по визиту',
    cs: 'Zaznamenána platba k návštěvě',
    pl: 'Zapisano płatność do wizyty',
    de: 'Zahlungseintrag zum Termin erfasst',
  },
  'audit.action.legacyVisitCurrencyConfirmed': {
    en: 'Old visit currency confirmed',
    ru: 'Валюта старых визитов подтверждена',
    cs: 'Měna starých návštěv potvrzena',
    pl: 'Waluta starych wizyt potwierdzona',
    de: 'Währung alter Termine bestätigt',
  },
  'audit.entity.business': { en: 'Business', ru: 'Бизнес', cs: 'Firma', pl: 'Firma', de: 'Unternehmen' },
  'audit.field.correctionId': { en: 'Correction ID', ru: 'ID исправления', cs: 'ID opravy', pl: 'ID korekty', de: 'Korrektur-ID' },
  'audit.field.priorPaymentAction': {
    en: 'Earlier payment',
    ru: 'Прежняя оплата',
    cs: 'Dřívější platba',
    pl: 'Wcześniejsza płatność',
    de: 'Frühere Zahlung',
  },
  'audit.field.entryId': { en: 'Entry ID', ru: 'ID записи', cs: 'ID záznamu', pl: 'ID wpisu', de: 'Eintrags-ID' },
  'audit.field.entryKind': { en: 'Entry type', ru: 'Тип записи', cs: 'Typ záznamu', pl: 'Typ wpisu', de: 'Eintragstyp' },
  'audit.field.updatedVisits': { en: 'Updated visits', ru: 'Обновлено визитов', cs: 'Upravené návštěvy', pl: 'Zaktualizowane wizyty', de: 'Aktualisierte Termine' },
  'audit.value.charge': { en: 'Charge', ru: 'Начисление', cs: 'Poplatek', pl: 'Obciążenie', de: 'Belastung' },
  'audit.value.manualReceipt': { en: 'Manual receipt', ru: 'Ручная оплата', cs: 'Ruční příjem', pl: 'Wpłata ręczna', de: 'Manuelle Einnahme' },
  'audit.value.manualRefund': { en: 'Manual refund', ru: 'Ручной возврат', cs: 'Ruční vrácení', pl: 'Zwrot ręczny', de: 'Manuelle Rückerstattung' },
  'audit.value.refundDue': { en: 'Refund due', ru: 'Нужен возврат', cs: 'Nutné vrácení', pl: 'Wymagany zwrot', de: 'Rückerstattung fällig' },
  'audit.value.retained': { en: 'Kept', ru: 'Оставлена', cs: 'Ponechána', pl: 'Zatrzymana', de: 'Einbehalten' },
  'audit.action.visitTipChanged': {"en": "Tip changed", "ru": "Чаевые изменены", "cs": "Spropitné změněno", "pl": "Napiwek zmieniony", "de": "Trinkgeld geändert"},
  'audit.action.clientErased': {"en": "Client data erased", "ru": "Данные клиента удалены", "cs": "Údaje klienta vymazány", "pl": "Dane klienta usunięte", "de": "Kundendaten gelöscht"},
  'audit.action.ownerAdded': {"en": "Co-owner added", "ru": "Совладелец добавлен", "cs": "Spoluvlastník přidán", "pl": "Współwłaściciel dodany", "de": "Mitinhaber hinzugefügt"},
  'audit.action.ownerRemoved': {"en": "Co-owner removed", "ru": "Совладелец удалён", "cs": "Spoluvlastník odebrán", "pl": "Współwłaściciel usunięty", "de": "Mitinhaber entfernt"},
  'audit.action.superOwnerChanged': {"en": "Main owner changed", "ru": "Главный владелец сменился", "cs": "Hlavní vlastník změněn", "pl": "Główny właściciel zmieniony", "de": "Hauptinhaber geändert"},
  'audit.field.tipAmount': {"en": "Tip", "ru": "Чаевые", "cs": "Spropitné", "pl": "Napiwek", "de": "Trinkgeld"},
  'audit.field.contacts': {"en": "Contacts", "ru": "Контакты", "cs": "Kontakty", "pl": "Kontakty", "de": "Kontakte"},
  'audit.field.anonymised': {"en": "Anonymised", "ru": "Обезличен", "cs": "Anonymizováno", "pl": "Zanonimizowano", "de": "Anonymisiert"},
  'audit.field.filesRemoved': {"en": "Files removed", "ru": "Удалено файлов", "cs": "Odstraněno souborů", "pl": "Usunięte pliki", "de": "Entfernte Dateien"},
  'audit.field.ownerUserId': {"en": "Owner", "ru": "Владелец", "cs": "Vlastník", "pl": "Właściciel", "de": "Inhaber"},
  'audit.field.previousOwnerUserId': {"en": "Previous owner", "ru": "Прежний владелец", "cs": "Předchozí vlastník", "pl": "Poprzedni właściciel", "de": "Vorheriger Inhaber"},
  'nav.import': { en: 'Import', ru: 'Импорт', cs: 'Import', pl: 'Import', de: 'Import' },
  'importWizard.title': {
    en: 'Import clients and visit history',
    ru: 'Импорт клиентов и истории визитов',
    cs: 'Import klientů a historie návštěv',
    pl: 'Import klientów i historii wizyt',
    de: 'Import von Kunden und Terminverlauf',
  },
  'importWizard.description': {
    en: 'Upload a CSV or XLSX file, match its columns and check the read-only preview. The CRM changes only after you confirm.',
    ru: 'Загрузите CSV или XLSX, сопоставьте колонки и проверьте предпросмотр. CRM изменится только после подтверждения.',
    cs: 'Nahrajte CSV nebo XLSX, přiřaďte sloupce a zkontrolujte náhled. CRM se změní až po potvrzení.',
    pl: 'Prześlij plik CSV lub XLSX, dopasuj kolumny i sprawdź podgląd. CRM zmieni się dopiero po potwierdzeniu.',
    de: 'Laden Sie eine CSV- oder XLSX-Datei hoch, ordnen Sie die Spalten zu und prüfen Sie die Vorschau. Das CRM wird erst nach Ihrer Bestätigung geändert.',
  },
  'importWizard.noAccess': {
    en: 'You do not have access to imports.',
    ru: 'У вас нет доступа к импорту.',
    cs: 'K importu nemáte přístup.',
    pl: 'Nie masz dostępu do importu.',
    de: 'Sie haben keinen Zugriff auf den Import.',
  },
  'importWizard.uploadTitle': { en: 'Upload a file', ru: 'Загрузка файла', cs: 'Nahrání souboru', pl: 'Przesyłanie pliku', de: 'Datei hochladen' },
  'importWizard.uploadHint': {
    en: 'CSV or XLSX up to 10 MB and 5000 rows. The first row must contain column names.',
    ru: 'CSV или XLSX до 10 МБ и 5000 строк. Первая строка должна содержать названия колонок.',
    cs: 'CSV nebo XLSX do 10 MB a 5000 řádků. První řádek musí obsahovat názvy sloupců.',
    pl: 'CSV lub XLSX do 10 MB i 5000 wierszy. Pierwszy wiersz musi zawierać nazwy kolumn.',
    de: 'CSV oder XLSX bis 10 MB und 5000 Zeilen. Die erste Zeile muss die Spaltennamen enthalten.',
  },
  'importWizard.selectFile': { en: 'Choose CSV or XLSX', ru: 'Выбрать CSV или XLSX', cs: 'Vybrat CSV nebo XLSX', pl: 'Wybierz CSV lub XLSX', de: 'CSV oder XLSX auswählen' },
  'importWizard.replaceFile': { en: 'Choose another file', ru: 'Выбрать другой файл', cs: 'Vybrat jiný soubor', pl: 'Wybierz inny plik', de: 'Andere Datei auswählen' },
  'importWizard.upload': { en: 'Upload file', ru: 'Загрузить файл', cs: 'Nahrát soubor', pl: 'Prześlij plik', de: 'Datei hochladen' },
  'importWizard.uploading': { en: 'Uploading...', ru: 'Загружаем...', cs: 'Nahrávám...', pl: 'Przesyłanie...', de: 'Wird hochgeladen...' },
  'importWizard.uploadError': { en: 'Could not upload the file.', ru: 'Не удалось загрузить файл.', cs: 'Soubor se nepodařilo nahrát.', pl: 'Nie udało się przesłać pliku.', de: 'Die Datei konnte nicht hochgeladen werden.' },
  'importWizard.fileTooLarge': { en: 'The file is larger than 10 MB.', ru: 'Файл больше 10 МБ.', cs: 'Soubor je větší než 10 MB.', pl: 'Plik jest większy niż 10 MB.', de: 'Die Datei ist größer als 10 MB.' },
  'importWizard.fileEmpty': { en: 'The file is empty.', ru: 'Файл пуст.', cs: 'Soubor je prázdný.', pl: 'Plik jest pusty.', de: 'Die Datei ist leer.' },
  'importWizard.fileType': { en: 'Choose a CSV or XLSX file.', ru: 'Выберите файл CSV или XLSX.', cs: 'Vyberte soubor CSV nebo XLSX.', pl: 'Wybierz plik CSV lub XLSX.', de: 'Wählen Sie eine CSV- oder XLSX-Datei aus.' },
  'importWizard.recent': { en: 'Recent imports', ru: 'Последние импорты', cs: 'Poslední importy', pl: 'Ostatnie importy', de: 'Letzte Importe' },
  'importWizard.recentEmpty': { en: 'No imports yet.', ru: 'Импортов пока нет.', cs: 'Zatím žádné importy.', pl: 'Brak importów.', de: 'Noch keine Importe.' },
  'importWizard.file': { en: 'File', ru: 'Файл', cs: 'Soubor', pl: 'Plik', de: 'Datei' },
  'importWizard.statusLabel': { en: 'Status', ru: 'Статус', cs: 'Stav', pl: 'Status', de: 'Status' },
  'importWizard.rowsLabel': { en: 'Rows', ru: 'Строк', cs: 'Řádků', pl: 'Wierszy', de: 'Zeilen' },
  'importWizard.createdLabel': { en: 'Created', ru: 'Создано', cs: 'Vytvořeno', pl: 'Utworzono', de: 'Erstellt' },
  'importWizard.open': { en: 'Open', ru: 'Открыть', cs: 'Otevřít', pl: 'Otwórz', de: 'Öffnen' },
  'importWizard.batchNotFound': { en: 'This import was not found.', ru: 'Этот импорт не найден.', cs: 'Tento import nebyl nalezen.', pl: 'Nie znaleziono tego importu.', de: 'Dieser Import wurde nicht gefunden.' },
  'importWizard.startOver': { en: 'Start a new import', ru: 'Начать новый импорт', cs: 'Začít nový import', pl: 'Rozpocznij nowy import', de: 'Neuen Import starten' },
  'importWizard.refresh': { en: 'Refresh status', ru: 'Обновить статус', cs: 'Obnovit stav', pl: 'Odśwież status', de: 'Status aktualisieren' },
  'importWizard.steps': { en: 'Import steps', ru: 'Этапы импорта', cs: 'Kroky importu', pl: 'Kroki importu', de: 'Importschritte' },
  'importWizard.step.upload': { en: 'Upload', ru: 'Загрузка', cs: 'Nahrání', pl: 'Przesłanie', de: 'Upload' },
  'importWizard.step.mapping': { en: 'Columns', ru: 'Колонки', cs: 'Sloupce', pl: 'Kolumny', de: 'Spalten' },
  'importWizard.step.preview': { en: 'Preview', ru: 'Предпросмотр', cs: 'Náhled', pl: 'Podgląd', de: 'Vorschau' },
  'importWizard.step.result': { en: 'Result', ru: 'Результат', cs: 'Výsledek', pl: 'Wynik', de: 'Ergebnis' },
  'importWizard.mappingTitle': { en: 'Match the file columns', ru: 'Сопоставьте колонки файла', cs: 'Přiřaďte sloupce souboru', pl: 'Dopasuj kolumny pliku', de: 'Spalten der Datei zuordnen' },
  'importWizard.mappingHint': {
    en: 'The client name is required. Only matched columns are copied; everything else stays in the file.',
    ru: 'Имя клиента обязательно. Копируются только сопоставленные колонки, остальное остаётся в файле.',
    cs: 'Jméno klienta je povinné. Kopírují se jen přiřazené sloupce, ostatní zůstávají v souboru.',
    pl: 'Imię i nazwisko klienta jest wymagane. Kopiowane są tylko dopasowane kolumny, reszta zostaje w pliku.',
    de: 'Der Kundenname ist erforderlich. Nur zugeordnete Spalten werden übernommen, alles andere bleibt in der Datei.',
  },
  'importWizard.clientFields': { en: 'Client fields', ru: 'Поля клиента', cs: 'Pole klienta', pl: 'Pola klienta', de: 'Kundenfelder' },
  'importWizard.visitFields': { en: 'Visit history', ru: 'История визитов', cs: 'Historie návštěv', pl: 'Historia wizyt', de: 'Terminverlauf' },
  'importWizard.visitHint': {
    en: 'Optional. Leave the date empty if the file has no visit history.',
    ru: 'Необязательно. Оставьте дату пустой, если истории визитов нет.',
    cs: 'Nepovinné. Pokud soubor historii návštěv nemá, nechte datum prázdné.',
    pl: 'Opcjonalne. Jeśli plik nie zawiera historii wizyt, pozostaw datę pustą.',
    de: 'Optional. Lassen Sie das Datum leer, wenn die Datei keinen Terminverlauf enthält.',
  },
  'importWizard.notImported': { en: 'Do not import', ru: 'Не импортировать', cs: 'Neimportovat', pl: 'Nie importuj', de: 'Nicht importieren' },
  'importWizard.target.fullName': { en: 'Name', ru: 'Имя', cs: 'Jméno', pl: 'Imię i nazwisko', de: 'Name' },
  'importWizard.target.phone': { en: 'Phone', ru: 'Телефон', cs: 'Telefon', pl: 'Telefon', de: 'Telefon' },
  'importWizard.target.email': { en: 'Email', ru: 'Email', cs: 'E-mail', pl: 'E-mail', de: 'E-Mail' },
  'importWizard.target.phone2': { en: 'Phone 2', ru: 'Телефон 2', cs: 'Telefon 2', pl: 'Telefon 2', de: 'Telefon 2' },
  'importWizard.target.phone3': { en: 'Phone 3', ru: 'Телефон 3', cs: 'Telefon 3', pl: 'Telefon 3', de: 'Telefon 3' },
  'importWizard.target.phone4': { en: 'Phone 4', ru: 'Телефон 4', cs: 'Telefon 4', pl: 'Telefon 4', de: 'Telefon 4' },
  'importWizard.target.phone5': { en: 'Phone 5', ru: 'Телефон 5', cs: 'Telefon 5', pl: 'Telefon 5', de: 'Telefon 5' },
  'importWizard.target.birthDate': { en: 'Birth date', ru: 'Дата рождения', cs: 'Datum narození', pl: 'Data urodzenia', de: 'Geburtsdatum' },
  'importWizard.target.gender': { en: 'Gender', ru: 'Пол', cs: 'Pohlaví', pl: 'Płeć', de: 'Geschlecht' },
  'importWizard.target.language': { en: 'Language', ru: 'Язык', cs: 'Jazyk', pl: 'Język', de: 'Sprache' },
  'importWizard.target.visitDate': { en: 'Visit date', ru: 'Дата визита', cs: 'Datum návštěvy', pl: 'Data wizyty', de: 'Termindatum' },
  'importWizard.target.visitService': { en: 'Service', ru: 'Услуга', cs: 'Služba', pl: 'Usługa', de: 'Leistung' },
  'importWizard.target.visitSpecialist': { en: 'Specialist', ru: 'Специалист', cs: 'Specialista', pl: 'Specjalista', de: 'Spezialist' },
  'importWizard.target.visitPrice': { en: 'Price', ru: 'Цена', cs: 'Cena', pl: 'Cena', de: 'Preis' },
  'importWizard.target.visitStatus': { en: 'Visit status', ru: 'Статус визита', cs: 'Stav návštěvy', pl: 'Status wizyty', de: 'Terminstatus' },
  'importWizard.target.visitPaymentMethod': { en: 'Payment method', ru: 'Способ оплаты', cs: 'Způsob platby', pl: 'Metoda płatności', de: 'Zahlungsmethode' },
  'importWizard.target.visitDuration': { en: 'Duration', ru: 'Длительность', cs: 'Délka', pl: 'Czas trwania', de: 'Dauer' },
  'importWizard.target.lastName': { en: 'Surname', ru: 'Фамилия', cs: 'Příjmení', pl: 'Nazwisko', de: 'Nachname' },
  'importWizard.target.clientTags': { en: 'Tags', ru: 'Теги', cs: 'Štítky', pl: 'Tagi', de: 'Tags' },
  'importWizard.error.invalidTag': { en: 'Invalid tag', ru: 'Недопустимый тег', cs: 'Neplatný štítek', pl: 'Nieprawidłowy tag', de: 'Ungültiger Tag' },
  'importWizard.error.tooManyTags': { en: 'Too many tags (at most 20 per client)', ru: 'Слишком много тегов (не больше 20 у клиента)', cs: 'Příliš mnoho štítků (nejvýše 20 u klienta)', pl: 'Za dużo tagów (najwyżej 20 na klienta)', de: 'Zu viele Tags (höchstens 20 pro Kunde)' },
  'importWizard.target.clientNote': { en: 'Note about the client', ru: 'Заметка о клиенте', cs: 'Poznámka ke klientovi', pl: 'Notatka o kliencie', de: 'Notiz zum Kunden' },
  'importWizard.target.visitNote': { en: 'Visit comment', ru: 'Комментарий визита', cs: 'Poznámka k návštěvě', pl: 'Komentarz do wizyty', de: 'Kommentar zum Termin' },
  'importWizard.duplicatePolicy': {
    en: 'If the phone or email already exists',
    ru: 'Если телефон или email уже существует',
    cs: 'Pokud telefon nebo e-mail již existuje',
    pl: 'Jeśli telefon lub e-mail już istnieje',
    de: 'Wenn Telefon oder E-Mail bereits vorhanden ist',
  },
  'importWizard.policy.skip': { en: 'Skip the row', ru: 'Пропустить строку', cs: 'Přeskočit řádek', pl: 'Pomiń wiersz', de: 'Zeile überspringen' },
  'importWizard.policy.update': { en: 'Update the existing client', ru: 'Обновить существующего клиента', cs: 'Aktualizovat stávajícího klienta', pl: 'Zaktualizuj istniejącego klienta', de: 'Vorhandenen Kunden aktualisieren' },
  'importWizard.policy.create': { en: 'Create a separate client', ru: 'Создать отдельного клиента', cs: 'Vytvořit samostatného klienta', pl: 'Utwórz osobnego klienta', de: 'Separaten Kunden anlegen' },
  'importWizard.mappingRequired': {
    en: 'Match the client name column before continuing.',
    ru: 'Сопоставьте колонку с именем клиента.',
    cs: 'Přiřaďte sloupec s jménem klienta.',
    pl: 'Dopasuj kolumnę z imieniem i nazwiskiem klienta.',
    de: 'Ordnen Sie die Spalte mit dem Kundennamen zu.',
  },
  'importWizard.duplicateColumns': {
    en: 'Each file column can be matched only once.',
    ru: 'Каждую колонку файла можно сопоставить только один раз.',
    cs: 'Každý sloupec souboru lze přiřadit jen jednou.',
    pl: 'Każdą kolumnę pliku można dopasować tylko raz.',
    de: 'Jede Spalte der Datei kann nur einmal zugeordnet werden.',
  },
  'importWizard.buildPreview': { en: 'Build preview', ru: 'Построить предпросмотр', cs: 'Vytvořit náhled', pl: 'Utwórz podgląd', de: 'Vorschau erstellen' },
  'importWizard.previewing': { en: 'Building preview...', ru: 'Строим предпросмотр...', cs: 'Vytvářím náhled...', pl: 'Tworzenie podglądu...', de: 'Vorschau wird erstellt...' },
  'importWizard.saveError': {
    en: 'Could not save the mapping or build the preview.',
    ru: 'Не удалось сохранить сопоставление или построить предпросмотр.',
    cs: 'Přiřazení nebo náhled se nepodařilo uložit.',
    pl: 'Nie udało się zapisać dopasowania ani utworzyć podglądu.',
    de: 'Die Zuordnung konnte nicht gespeichert oder die Vorschau nicht erstellt werden.',
  },
  'importWizard.previewTitle': { en: 'Check the preview', ru: 'Проверьте предпросмотр', cs: 'Zkontrolujte náhled', pl: 'Sprawdź podgląd', de: 'Vorschau prüfen' },
  'importWizard.previewHint': {
    en: 'The preview is read-only. Nothing has been imported yet.',
    ru: 'Предпросмотр ничего не записывает: данные ещё не импортированы.',
    cs: 'Náhled je pouze pro čtení. Zatím nebylo nic importováno.',
    pl: 'Podgląd jest tylko do odczytu. Nic jeszcze nie zostało zaimportowane.',
    de: 'Die Vorschau ist schreibgeschützt. Es wurde noch nichts importiert.',
  },
  'importWizard.valid': { en: 'Valid', ru: 'Корректных', cs: 'Platných', pl: 'Poprawnych', de: 'Gültig' },
  'importWizard.errors': { en: 'Errors', ru: 'Ошибок', cs: 'Chyb', pl: 'Błędów', de: 'Fehler' },
  'importWizard.create': { en: 'Create', ru: 'Создать', cs: 'Vytvořit', pl: 'Utwórz', de: 'Erstellen' },
  'importWizard.update': { en: 'Update', ru: 'Обновить', cs: 'Aktualizovat', pl: 'Zaktualizuj', de: 'Aktualisieren' },
  'importWizard.skip': { en: 'Skip', ru: 'Пропустить', cs: 'Přeskočit', pl: 'Pomiń', de: 'Überspringen' },
  'importWizard.rebuildPreview': { en: 'Rebuild preview', ru: 'Перестроить предпросмотр', cs: 'Obnovit náhled', pl: 'Odśwież podgląd', de: 'Vorschau neu erstellen' },
  'importWizard.filterAll': { en: 'All rows', ru: 'Все строки', cs: 'Všechny řádky', pl: 'Wszystkie wiersze', de: 'Alle Zeilen' },
  'importWizard.filterErrors': { en: 'Errors only', ru: 'Только ошибки', cs: 'Jen chyby', pl: 'Tylko błędy', de: 'Nur Fehler' },
  'importWizard.row': { en: 'Row', ru: 'Строка', cs: 'Řádek', pl: 'Wiersz', de: 'Zeile' },
  'importWizard.actionLabel': { en: 'Action', ru: 'Действие', cs: 'Akce', pl: 'Akcja', de: 'Aktion' },
  'importWizard.details': { en: 'Details', ru: 'Детали', cs: 'Podrobnosti', pl: 'Szczegóły', de: 'Details' },
  'importWizard.error': { en: 'Error', ru: 'Ошибка', cs: 'Chyba', pl: 'Błąd', de: 'Fehler' },
  'importWizard.noRows': { en: 'No rows to show.', ru: 'Нет строк для показа.', cs: 'Žádné řádky k zobrazení.', pl: 'Brak wierszy do wyświetlenia.', de: 'Keine Zeilen zum Anzeigen.' },
  'importWizard.rowStatus.pending': { en: 'Pending', ru: 'Ожидает', cs: 'Čeká', pl: 'Oczekuje', de: 'Ausstehend' },
  'importWizard.rowStatus.valid': { en: 'Valid', ru: 'Корректна', cs: 'Platný', pl: 'Poprawny', de: 'Gültig' },
  'importWizard.rowStatus.error': { en: 'Error', ru: 'Ошибка', cs: 'Chyba', pl: 'Błąd', de: 'Fehler' },
  'importWizard.rowStatus.imported': { en: 'Imported', ru: 'Импортирована', cs: 'Importován', pl: 'Zaimportowano', de: 'Importiert' },
  'importWizard.rowStatus.skipped': { en: 'Skipped', ru: 'Пропущена', cs: 'Přeskočen', pl: 'Pominięto', de: 'Übersprungen' },
  'importWizard.rowStatus.failed': { en: 'Failed', ru: 'Не удалась', cs: 'Selhal', pl: 'Niepowodzenie', de: 'Fehlgeschlagen' },
  'importWizard.action.create': { en: 'Create', ru: 'Создать', cs: 'Vytvořit', pl: 'Utwórz', de: 'Erstellen' },
  'importWizard.action.update': { en: 'Update', ru: 'Обновить', cs: 'Aktualizovat', pl: 'Zaktualizuj', de: 'Aktualisieren' },
  'importWizard.action.skip': { en: 'Skip', ru: 'Пропустить', cs: 'Přeskočit', pl: 'Pomiń', de: 'Überspringen' },
  'importWizard.confirmHint': {
    en: 'Confirmation imports exactly this previewed file. A repeated click will not create duplicates.',
    ru: 'Подтверждение импортирует именно этот проверенный файл. Повторное нажатие не создаст дубли.',
    cs: 'Potvrzení importuje právě tento zkontrolovaný soubor. Opakované kliknutí nevytvoří duplicity.',
    pl: 'Potwierdzenie zaimportuje dokładnie ten sprawdzony plik. Wielokrotne kliknięcie nie utworzy duplikatów.',
    de: 'Die Bestätigung importiert genau diese geprüfte Datei. Mehrfaches Klicken erzeugt keine Duplikate.',
  },
  'importWizard.confirm': { en: 'Confirm import', ru: 'Подтвердить импорт', cs: 'Potvrdit import', pl: 'Potwierdź import', de: 'Import bestätigen' },
  'importWizard.confirming': { en: 'Importing...', ru: 'Импортируем...', cs: 'Importuji...', pl: 'Importowanie...', de: 'Wird importiert...' },
  'importWizard.confirmError': { en: 'Could not import the file.', ru: 'Не удалось выполнить импорт.', cs: 'Import se nepodařilo provést.', pl: 'Nie udało się zaimportować pliku.', de: 'Die Datei konnte nicht importiert werden.' },
  'importWizard.outdated': {
    en: 'The file, mapping or duplicate policy changed. Build a new preview.',
    ru: 'Файл, сопоставление или политика дублей изменились. Постройте новый предпросмотр.',
    cs: 'Soubor, přiřazení nebo pravidlo duplicit se změnilo. Vytvořte nový náhled.',
    pl: 'Plik, dopasowanie lub reguła duplikatów uległy zmianie. Utwórz nowy podgląd.',
    de: 'Datei, Zuordnung oder Duplikatregel wurden geändert. Erstellen Sie eine neue Vorschau.',
  },
  'importWizard.importingTitle': { en: 'Import paused', ru: 'Импорт приостановлен', cs: 'Import pozastaven', pl: 'Import wstrzymany', de: 'Import angehalten' },
  'importWizard.importingHint': {
    en: 'The previous run stopped before finishing. Continue from the last saved row; already imported rows are not repeated.',
    ru: 'Предыдущий запуск прервался. Продолжите с последней сохранённой строки, уже импортированные строки не повторяются.',
    cs: 'Předchozí běh se přerušil. Pokračujte od posledního uloženého řádku, importované řádky se neopakují.',
    pl: 'Poprzednie uruchomienie zostało przerwane. Kontynuuj od ostatnio zapisanego wiersza; zaimportowane wiersze nie są powtarzane.',
    de: 'Der vorherige Lauf wurde vor dem Abschluss abgebrochen. Fahren Sie ab der zuletzt gespeicherten Zeile fort; bereits importierte Zeilen werden nicht wiederholt.',
  },
  'importWizard.lastCheckpoint': { en: 'Last saved row: {row}', ru: 'Последняя сохранённая строка: {row}', cs: 'Poslední uložený řádek: {row}', pl: 'Ostatni zapisany wiersz: {row}', de: 'Zuletzt gespeicherte Zeile: {row}' },
  'importWizard.importedSoFar': { en: 'Created {created}, updated {updated}', ru: 'Создано {created}, обновлено {updated}', cs: 'Vytvořeno {created}, aktualizováno {updated}', pl: 'Utworzono {created}, zaktualizowano {updated}', de: 'Erstellt: {created}, aktualisiert: {updated}' },
  'importWizard.continueImport': { en: 'Continue import', ru: 'Продолжить импорт', cs: 'Pokračovat v importu', pl: 'Kontynuuj import', de: 'Import fortsetzen' },
  'importWizard.resultTitle': { en: 'Import finished', ru: 'Импорт завершён', cs: 'Import dokončen', pl: 'Import zakończony', de: 'Import abgeschlossen' },
  'importWizard.completedWithErrors': {
    en: 'Some rows could not be imported. They are listed with their errors; the rest was saved.',
    ru: 'Некоторые строки не удалось импортировать. Они перечислены с ошибками, остальное сохранено.',
    cs: 'Některé řádky se nepodařilo importovat. Jsou uvedeny s chybami, zbytek byl uložen.',
    pl: 'Nie udało się zaimportować niektórych wierszy. Są wymienione wraz z błędami; reszta została zapisana.',
    de: 'Einige Zeilen konnten nicht importiert werden. Sie sind mit ihren Fehlern aufgeführt; der Rest wurde gespeichert.',
  },
  'importWizard.resultSummary': {
    en: 'Created {created}, updated {updated}, skipped {skipped}, failed {failed}.',
    ru: 'Создано {created}, обновлено {updated}, пропущено {skipped}, с ошибкой {failed}.',
    cs: 'Vytvořeno {created}, aktualizováno {updated}, přeskočeno {skipped}, selhalo {failed}.',
    pl: 'Utworzono {created}, zaktualizowano {updated}, pominięto {skipped}, niepowodzeń {failed}.',
    de: 'Erstellt: {created}, aktualisiert: {updated}, übersprungen: {skipped}, fehlgeschlagen: {failed}.',
  },
  'importWizard.finishedAt': { en: 'Finished {when}', ru: 'Завершено {when}', cs: 'Dokončeno {when}', pl: 'Zakończono {when}', de: 'Abgeschlossen {when}' },
  'importWizard.downloadReport': { en: 'Download CSV report', ru: 'Скачать CSV-отчёт', cs: 'Stáhnout CSV report', pl: 'Pobierz raport CSV', de: 'CSV-Bericht herunterladen' },
  'importWizard.downloading': { en: 'Downloading...', ru: 'Скачиваем...', cs: 'Stahuji...', pl: 'Pobieranie...', de: 'Wird heruntergeladen...' },
  'importWizard.reportError': { en: 'Could not download the report.', ru: 'Не удалось скачать отчёт.', cs: 'Report se nepodařilo stáhnout.', pl: 'Nie udało się pobrać raportu.', de: 'Der Bericht konnte nicht heruntergeladen werden.' },
  'importWizard.skipLosesVisits': { en: 'With "Skip the row", visits of clients who are already in Xtrix will not be imported. To add their history, choose "Update the existing client".', ru: 'При «Пропустить строку» визиты клиентов, которые уже есть в Xtrix, не загрузятся. Чтобы добавить их историю, выберите «Обновить существующего клиента».', cs: 'Při „Přeskočit řádek“ se návštěvy klientů, kteří už v Xtrixu jsou, nenahrají. Chcete-li přidat jejich historii, zvolte „Aktualizovat stávajícího klienta“.', pl: 'Przy „Pomiń wiersz” wizyty klientów, którzy są już w Xtrix, nie zostaną zaimportowane. Aby dodać ich historię, wybierz „Zaktualizuj istniejącego klienta”.', de: 'Bei „Zeile überspringen“ werden Termine von Kunden, die schon in Xtrix sind, nicht importiert. Um ihren Verlauf zu übernehmen, wählen Sie „Vorhandenen Kunden aktualisieren“.' },
  'importWizard.visitExists': { en: 'visit already in Xtrix, not added again', ru: 'визит уже есть в Xtrix, повторно не добавится', cs: 'návštěva už v Xtrixu je, znovu se nepřidá', pl: 'wizyta jest już w Xtrix, nie zostanie dodana ponownie', de: 'Termin ist schon in Xtrix, wird nicht erneut angelegt' },
  'importWizard.createsService': { en: 'new service will be created', ru: 'будет создана новая услуга', cs: 'bude vytvořena nová služba', pl: 'zostanie utworzona nowa usługa', de: 'neue Leistung wird angelegt' },
  'importWizard.timezoneHint': { en: 'Dates use {timezone}', ru: 'Даты читаются в {timezone}', cs: 'Datumy se čtou v {timezone}', pl: 'Daty są odczytywane w strefie {timezone}', de: 'Datumsangaben werden in {timezone} gelesen' },
  'importWizard.currencyHint': { en: 'Prices are saved in {currency}', ru: 'Цены сохраняются в {currency}', cs: 'Ceny se ukládají v {currency}', pl: 'Ceny są zapisywane w walucie {currency}', de: 'Preise werden in {currency} gespeichert' },
  'importWizard.status.uploaded': { en: 'Uploaded', ru: 'Загружен', cs: 'Nahráno', pl: 'Przesłano', de: 'Hochgeladen' },
  'importWizard.status.mapped': { en: 'Columns matched', ru: 'Колонки сопоставлены', cs: 'Sloupce přiřazeny', pl: 'Kolumny dopasowane', de: 'Spalten zugeordnet' },
  'importWizard.status.previewed': { en: 'Preview ready', ru: 'Предпросмотр готов', cs: 'Náhled připraven', pl: 'Podgląd gotowy', de: 'Vorschau bereit' },
  'importWizard.status.importing': { en: 'Importing', ru: 'Импортируется', cs: 'Importuje se', pl: 'Trwa import', de: 'Import läuft' },
  'importWizard.status.completed': { en: 'Completed', ru: 'Завершён', cs: 'Dokončen', pl: 'Zakończono', de: 'Abgeschlossen' },
  'importWizard.status.completedWithErrors': { en: 'Completed with errors', ru: 'Завершён с ошибками', cs: 'Dokončen s chybami', pl: 'Zakończono z błędami', de: 'Mit Fehlern abgeschlossen' },
  'importWizard.status.failed': { en: 'Failed', ru: 'Ошибка', cs: 'Selhal', pl: 'Niepowodzenie', de: 'Fehlgeschlagen' },
  'importWizard.error.requiredField': { en: 'Required value is missing', ru: 'Не заполнено обязательное поле', cs: 'Chybí povinná hodnota', pl: 'Brak wymaganej wartości', de: 'Pflichtwert fehlt' },
  'importWizard.error.tooLong': { en: 'Value is too long', ru: 'Значение слишком длинное', cs: 'Hodnota je příliš dlouhá', pl: 'Wartość jest zbyt długa', de: 'Wert ist zu lang' },
  'importWizard.error.invalidPhone': { en: 'Invalid phone', ru: 'Неверный телефон', cs: 'Neplatný telefon', pl: 'Nieprawidłowy telefon', de: 'Ungültige Telefonnummer' },
  'importWizard.error.invalidEmail': { en: 'Invalid email', ru: 'Неверный email', cs: 'Neplatný e-mail', pl: 'Nieprawidłowy e-mail', de: 'Ungültige E-Mail-Adresse' },
  'importWizard.error.invalidDate': { en: 'Invalid date', ru: 'Неверная дата', cs: 'Neplatné datum', pl: 'Nieprawidłowa data', de: 'Ungültiges Datum' },
  'importWizard.error.invalidChoice': { en: 'Unknown value', ru: 'Неизвестное значение', cs: 'Neznámá hodnota', pl: 'Nieznana wartość', de: 'Unbekannter Wert' },
  'importWizard.error.invalidPrice': { en: 'Invalid price', ru: 'Неверная цена', cs: 'Neplatná cena', pl: 'Nieprawidłowa cena', de: 'Ungültiger Preis' },
  'importWizard.error.invalidDuration': { en: 'Invalid duration', ru: 'Неверная длительность', cs: 'Neplatná délka', pl: 'Nieprawidłowy czas trwania', de: 'Ungültige Dauer' },
  'importWizard.error.tooManyServices': { en: 'Too many services in one visit (at most 20)', ru: 'Слишком много услуг в одном визите (не больше 20)', cs: 'Příliš mnoho služeb v jedné návštěvě (nejvýše 20)', pl: 'Za dużo usług w jednej wizycie (maks. 20)', de: 'Zu viele Leistungen in einem Termin (höchstens 20)' },
  'importWizard.minutes': { en: '{minutes} min', ru: '{minutes} мин', cs: '{minutes} min', pl: '{minutes} min', de: '{minutes} Min.' },
  'importWizard.error.ambiguousMatch': {
    en: 'Several clients match this phone or email',
    ru: 'Несколько клиентов совпадают по телефону или email',
    cs: 'Několik klientů odpovídá telefonu nebo e-mailu',
    pl: 'Telefon lub e-mail pasuje do kilku klientów',
    de: 'Telefonnummer oder E-Mail passt zu mehreren Kunden',
  },
  'importWizard.error.contactConflict': {
    en: 'Phone and email belong to different clients',
    ru: 'Телефон и email принадлежат разным клиентам',
    cs: 'Telefon a e-mail patří různým klientům',
    pl: 'Telefon i e-mail należą do różnych klientów',
    de: 'Telefonnummer und E-Mail gehören zu verschiedenen Kunden',
  },
  'importWizard.error.unknownSpecialist': { en: 'Specialist not found in this business', ru: 'Специалист не найден в этом бизнесе', cs: 'Specialista v této firmě nebyl nalezen', pl: 'Nie znaleziono specjalisty w tej firmie', de: 'Spezialist in diesem Unternehmen nicht gefunden' },
  'importWizard.error.ambiguousSpecialist': { en: 'Several specialists match', ru: 'Несколько специалистов подходят', cs: 'Odpovídá několik specialistů', pl: 'Pasuje kilku specjalistów', de: 'Mehrere Spezialisten passen' },
  'importWizard.error.unknownService': { en: 'This row has no service and no service name', ru: 'В строке нет услуги и названия услуги', cs: 'Řádek nemá službu ani název služby', pl: 'Wiersz nie zawiera usługi ani jej nazwy', de: 'Die Zeile enthält weder eine Leistung noch einen Leistungsnamen' },
  'importWizard.error.ambiguousService': { en: 'Several services match', ru: 'Несколько услуг подходят', cs: 'Odpovídá několik služeb', pl: 'Pasuje kilka usług', de: 'Mehrere Leistungen passen' },
  'importWizard.error.clientMissing': { en: 'Client was not created for this row', ru: 'Клиент для строки не создан', cs: 'Klient pro tento řádek nebyl vytvořen', pl: 'Dla tego wiersza nie utworzono klienta', de: 'Für diese Zeile wurde kein Kunde angelegt' },
  'importWizard.error.extraColumns': { en: 'The row has more values than columns', ru: 'В строке больше значений, чем колонок', cs: 'Řádek má více hodnot než sloupců', pl: 'Wiersz ma więcej wartości niż kolumn', de: 'Die Zeile hat mehr Werte als Spalten' },
  'importWizard.error.cellTooLong': { en: 'A cell is longer than 2000 characters', ru: 'Ячейка длиннее 2000 символов', cs: 'Buňka je delší než 2000 znaků', pl: 'Komórka jest dłuższa niż 2000 znaków', de: 'Eine Zelle ist länger als 2000 Zeichen' },
  'importWizard.error.formulaNotAllowed': { en: 'Formulas are not imported', ru: 'Формулы не импортируются', cs: 'Vzorce se neimportují', pl: 'Formuły nie są importowane', de: 'Formeln werden nicht importiert' },
  'importWizard.error.malformedRow': { en: 'The row could not be read', ru: 'Строку не удалось прочитать', cs: 'Řádek se nepodařilo přečíst', pl: 'Nie udało się odczytać wiersza', de: 'Die Zeile konnte nicht gelesen werden' },
  'importWizard.error.rowFailed': { en: 'The row could not be saved', ru: 'Строку не удалось сохранить', cs: 'Řádek se nepodařilo uložit', pl: 'Nie udało się zapisać wiersza', de: 'Die Zeile konnte nicht gespeichert werden' },

  'landing.hero.trial_note': {"en":"7 days of CRM and AI free · No card required","ru":"7 дней CRM и ИИ бесплатно · Без карты","cs":"7 dní CRM a AI zdarma · Bez karty", "pl": "7 dni CRM i AI za darmo · Bez karty", "de": "7 Tage CRM und KI kostenlos · Ohne Karte"},
  'landing.hero.tour_link': {"en":"See how it works","ru":"Посмотреть, как это работает","cs":"Podívejte se, jak to funguje", "pl": "Zobacz, jak to działa", "de": "So funktioniert es"},
  'landing.mock.today': {"en":"Today","ru":"Сегодня","cs":"Dnes", "pl": "Dziś", "de": "Heute"},
  'landing.mock.greeting': {"en":"Good morning","ru":"Доброе утро","cs":"Dobré ráno", "pl": "Dzień dobry", "de": "Guten Morgen"},
  'landing.mock.visits': {"en":"Visits today","ru":"Визитов сегодня","cs":"Návštěvy dnes", "pl": "Wizyty dziś", "de": "Termine heute"},
  'landing.mock.revenue': {"en":"Revenue","ru":"Выручка","cs":"Tržby", "pl": "Przychód", "de": "Umsatz"},
  'landing.mock.occupancy': {"en":"Occupancy","ru":"Загрузка","cs":"Vytížení", "pl": "Obłożenie", "de": "Auslastung"},
  'landing.mock.upcoming': {"en":"Up next","ru":"Далее","cs":"Následuje", "pl": "Następne", "de": "Als Nächstes"},
  'landing.mock.new_booking': {"en":"New online booking","ru":"Новая онлайн-запись","cs":"Nová online rezervace", "pl": "Nowa rezerwacja online", "de": "Neue Online-Buchung"},
  'landing.mock.new_booking_detail': {"en":"Brows & lashes · 14:30","ru":"Брови и ресницы · 14:30","cs":"Obočí a řasy · 14:30", "pl": "Brwi i rzęsy · 14:30", "de": "Augenbrauen & Wimpern · 14:30"},
  'landing.mock.svc_haircut': {"en":"Haircut","ru":"Стрижка","cs":"Střih", "pl": "Strzyżenie", "de": "Haarschnitt"},
  'landing.mock.svc_manicure': {"en":"Manicure","ru":"Маникюр","cs":"Manikúra", "pl": "Manicure", "de": "Maniküre"},
  'landing.mock.svc_coloring': {"en":"Coloring","ru":"Окрашивание","cs":"Barvení", "pl": "Koloryzacja", "de": "Färben"},
  'landing.mock.svc_pedicure': {"en":"Pedicure","ru":"Педикюр","cs":"Pedikúra", "pl": "Pedicure", "de": "Pediküre"},
  'landing.mock.svc_massage': {"en":"Massage","ru":"Массаж","cs":"Masáž", "pl": "Masaż", "de": "Massage"},
  'landing.mock.svc_brows': {"en":"Brows & lashes","ru":"Брови и ресницы","cs":"Obočí a řasy", "pl": "Brwi i rzęsy", "de": "Augenbrauen & Wimpern"},
  'landing.mock.staff1': {"en":"Anna","ru":"Анна","cs":"Anna", "pl": "Anna", "de": "Anna"},
  'landing.mock.staff2': {"en":"Elena","ru":"Елена","cs":"Elena", "pl": "Elena", "de": "Elena"},
  'landing.mock.staff3': {"en":"Maria","ru":"Мария","cs":"Marie", "pl": "Maria", "de": "Maria"},
  'landing.mock.client_visits': {"en":"Visits","ru":"Визиты","cs":"Návštěvy", "pl": "Wizyty", "de": "Termine"},
  'landing.mock.client_last': {"en":"Last visit","ru":"Последний визит","cs":"Poslední návštěva", "pl": "Ostatnia wizyta", "de": "Letzter Termin"},
  'landing.mock.client_last_value': {"en":"2 weeks ago","ru":"2 недели назад","cs":"před 2 týdny", "pl": "2 tygodnie temu", "de": "vor 2 Wochen"},
  'landing.mock.client_bonus': {"en":"Bonuses","ru":"Бонусы","cs":"Bonusy", "pl": "Bonusy", "de": "Bonuspunkte"},
  'landing.mock.client_tags': {"en":"Regular · Prefers mornings","ru":"Постоянная · Любит утро","cs":"Stálá · Preferuje ráno", "pl": "Stała klientka · Woli poranki", "de": "Stammkundin · Bevorzugt vormittags"},
  'landing.stats.trial_value': {"en":"7 days","ru":"7 дней","cs":"7 dní", "pl": "7 dni", "de": "7 Tage"},
  'landing.stats.trial_label': {"en":"free trial of CRM and AI, no card","ru":"бесплатно CRM и ИИ, без карты","cs":"zdarma CRM a AI, bez karty", "pl": "bezpłatny okres próbny CRM i AI, bez karty", "de": "kostenlose Testphase für CRM und KI, ohne Karte"},
  'landing.stats.booking_value': {"en":"24/7","ru":"24/7","cs":"24/7", "pl": "24/7", "de": "24/7"},
  'landing.stats.booking_label': {"en":"online booking for your clients","ru":"онлайн-запись для ваших клиентов","cs":"online rezervace pro vaše klienty", "pl": "rezerwacje online dla Twoich klientów", "de": "Online-Buchung für Ihre Kunden"},
  'landing.stats.lang_value': {"en":"3 languages","ru":"3 языка","cs":"3 jazyky", "pl": "3 języki", "de": "3 Sprachen"},
  'landing.stats.lang_label': {"en":"Czech, Russian and English","ru":"чешский, русский и английский","cs":"čeština, ruština a angličtina", "pl": "czeski, rosyjski i angielski", "de": "Tschechisch, Russisch und Englisch"},
  'landing.stats.devices_value': {"en":"1 workspace","ru":"1 пространство","cs":"1 prostor", "pl": "1 przestrzeń", "de": "1 Arbeitsbereich"},
  'landing.stats.devices_label': {"en":"on your phone and computer","ru":"на телефоне и компьютере","cs":"v mobilu i na počítači", "pl": "w telefonie i na komputerze", "de": "auf Smartphone und Computer"},
  'landing.features.eyebrow': {"en":"Everything in one place","ru":"Всё в одном месте","cs":"Vše na jednom místě", "pl": "Wszystko w jednym miejscu", "de": "Alles an einem Ort"},
  'landing.more.title': {"en":"And everything around it","ru":"И всё, что вокруг","cs":"A vše kolem toho", "pl": "I wszystko wokół", "de": "Und alles drumherum"},
  'landing.more.waitlist_title': {"en":"Waitlist","ru":"Лист ожидания","cs":"Pořadník", "pl": "Lista oczekujących", "de": "Warteliste"},
  'landing.more.waitlist_desc': {"en":"Offer freed-up slots to clients who are waiting.","ru":"Предлагайте освободившееся время ожидающим клиентам.","cs":"Nabídněte uvolněné termíny čekajícím klientům.", "pl": "Oferuj zwolnione terminy oczekującym klientom.", "de": "Bieten Sie freigewordene Termine wartenden Kunden an."},
  'landing.more.loyalty_title': {"en":"Loyalty & gift cards","ru":"Лояльность и сертификаты","cs":"Věrnost a dárkové poukazy", "pl": "Lojalność i karty podarunkowe", "de": "Treueprogramm & Geschenkgutscheine"},
  'landing.more.loyalty_desc': {"en":"Bonuses, discounts and gift packages that bring clients back.","ru":"Бонусы, скидки и подарочные пакеты, которые возвращают клиентов.","cs":"Bonusy, slevy a dárkové balíčky, které vracejí klienty.", "pl": "Bonusy, rabaty i pakiety prezentowe, które przyciągają klientów z powrotem.", "de": "Bonuspunkte, Rabatte und Geschenkpakete, die Kunden zurückbringen."},
  'landing.more.campaigns_title': {"en":"Campaigns","ru":"Рассылки","cs":"Kampaně", "pl": "Kampanie", "de": "Kampagnen"},
  'landing.more.campaigns_desc': {"en":"Remind clients about yourself and share news in a few clicks.","ru":"Напоминайте о себе и делитесь новостями в пару кликов.","cs":"Připomeňte se klientům a sdílejte novinky pár kliknutími.", "pl": "Przypomnij się klientom i dziel się nowościami w kilku kliknięciach.", "de": "Erinnern Sie Ihre Kunden an sich und teilen Sie Neuigkeiten mit wenigen Klicks."},
  'landing.more.inventory_title': {"en":"Inventory","ru":"Склад","cs":"Sklad", "pl": "Magazyn", "de": "Lager"},
  'landing.more.inventory_desc': {"en":"Keep track of materials and stock levels.","ru":"Учёт материалов и остатков.","cs":"Evidence materiálu a zásob.", "pl": "Ewidencja materiałów i zapasów.", "de": "Übersicht über Material und Bestände."},
  'landing.more.import_title': {"en":"Import from spreadsheets","ru":"Импорт из таблиц","cs":"Import z tabulek", "pl": "Import z arkuszy", "de": "Import aus Tabellen"},
  'landing.more.import_desc': {"en":"Bring clients and visits over from your spreadsheets.","ru":"Перенесите клиентов и визиты из своих таблиц.","cs":"Přeneste klienty a návštěvy ze svých tabulek.", "pl": "Przenieś klientów i wizyty ze swoich arkuszy.", "de": "Übernehmen Sie Kunden und Termine aus Ihren Tabellen."},
  'landing.more.exports_title': {"en":"Reports & exports","ru":"Отчёты и выгрузки","cs":"Reporty a exporty", "pl": "Raporty i eksporty", "de": "Berichte & Exporte"},
  'landing.more.exports_desc': {"en":"Download PDF and Excel reports whenever you need them.","ru":"Выгружайте отчёты в PDF и Excel, когда нужно.","cs":"Stahujte reporty v PDF a Excelu, kdykoli je potřebujete.", "pl": "Pobieraj raporty w PDF i Excelu, kiedy tylko potrzebujesz.", "de": "Laden Sie Berichte als PDF und Excel herunter, wann immer Sie möchten."},
  'landing.ai.eyebrow': {"en":"AI assistant","ru":"AI-ассистент","cs":"AI asistentka", "pl": "Asystent AI", "de": "KI-Assistentin"},
  'landing.ai.title': {"en":"Just say it. Sashenka handles the rest.","ru":"Просто скажите. Остальное сделает Сашенька.","cs":"Stačí to říct. O zbytek se postará Saška.", "pl": "Wystarczy powiedzieć. Resztą zajmie się Saszeńka.", "de": "Einfach sagen. Den Rest erledigt Saschenka."},
  'landing.ai.subtitle': {"en":"Ask about today’s schedule, find a client or book a visit — by voice or by text. Every step is shown as a clear plan you can follow.","ru":"Спросите о расписании, найдите клиента или запишите на визит — голосом или текстом. Каждый шаг виден в понятном плане.","cs":"Zeptejte se na rozvrh, najděte klienta nebo zapište návštěvu — hlasem nebo textem. Každý krok uvidíte v přehledném plánu.", "pl": "Zapytaj o grafik, znajdź klienta lub zapisz wizytę — głosem albo tekstem. Każdy krok zobaczysz w przejrzystym planie.", "de": "Fragen Sie nach dem Terminplan, finden Sie einen Kunden oder buchen Sie einen Termin – per Sprache oder Text. Jeden Schritt sehen Sie in einem übersichtlichen Plan."},
  'landing.ai.p1': {"en":"Voice and text","ru":"Голос и текст","cs":"Hlas i text", "pl": "Głos i tekst", "de": "Sprache und Text"},
  'landing.ai.p2': {"en":"Books visits for you","ru":"Записывает клиентов на визиты","cs":"Zapisuje klienty na návštěvy", "pl": "Zapisuje klientów na wizyty", "de": "Bucht Kunden für Termine"},
  'landing.ai.p3': {"en":"Knows your schedule and clients","ru":"Знает расписание и клиентов","cs":"Zná rozvrh i klienty", "pl": "Zna grafik i klientów", "de": "Kennt Terminplan und Kunden"},
  'landing.ai.chat_q1': {"en":"Who’s coming in today after 15:00?","ru":"Кто придёт сегодня после 15:00?","cs":"Kdo dnes přijde po 15:00?", "pl": "Kto przychodzi dziś po 15:00?", "de": "Wer kommt heute nach 15:00 Uhr?"},
  'landing.ai.chat_a1': {"en":"Two visits: a manicure with Elena at 15:30 and coloring with Anna at 17:00.","ru":"Два визита: маникюр у Елены в 15:30 и окрашивание у Анны в 17:00.","cs":"Dvě návštěvy: manikúra u Eleny v 15:30 a barvení u Anny v 17:00.", "pl": "Dwie wizyty: manicure u Eleny o 15:30 i koloryzacja u Anny o 17:00.", "de": "Zwei Termine: Maniküre bei Elena um 15:30 Uhr und Färben bei Anna um 17:00 Uhr."},
  'landing.ai.chat_q2': {"en":"Book Maria for a massage tomorrow at 10.","ru":"Запиши Марию на массаж завтра в 10.","cs":"Zapiš Marii na masáž zítra v 10.", "pl": "Zapisz Marię na masaż jutro na 10.", "de": "Buche Maria für morgen um 10 Uhr zur Massage."},
  'landing.ai.plan_step': {"en":"Sashenka booked the visit","ru":"Сашенька записала на визит","cs":"Saška zapsala návštěvu", "pl": "Saszeńka zapisała wizytę", "de": "Saschenka hat den Termin gebucht"},
  'landing.ai.plan_detail': {"en":"Massage · tomorrow, 10:00","ru":"Массаж · завтра, 10:00","cs":"Masáž · zítra, 10:00", "pl": "Masaż · jutro, 10:00", "de": "Massage · morgen, 10:00"},
  'landing.ai.listening': {"en":"Listening…","ru":"Слушаю…","cs":"Poslouchám…", "pl": "Słucham…", "de": "Ich höre zu…"},
  'landing.steps.eyebrow': {"en":"How it works","ru":"Как это работает","cs":"Jak to funguje", "pl": "Jak to działa", "de": "So funktioniert es"},
  'landing.steps.title': {"en":"Up and running in one evening.","ru":"Запуск за один вечер.","cs":"Spuštění za jeden večer.", "pl": "Start w jeden wieczór.", "de": "In einem Abend startklar."},
  'landing.steps.s1_title': {"en":"Create a workspace","ru":"Создайте пространство","cs":"Vytvořte pracovní prostor", "pl": "Utwórz przestrzeń roboczą", "de": "Arbeitsbereich erstellen"},
  'landing.steps.s1_desc': {"en":"Register as a business or a solo specialist — the trial starts right away.","ru":"Зарегистрируйтесь как компания или частный специалист — пробный период начнётся сразу.","cs":"Zaregistrujte se jako firma nebo samostatný specialista — zkušební období začne hned.", "pl": "Zarejestruj się jako firma lub samodzielny specjalista — okres próbny rusza od razu.", "de": "Registrieren Sie sich als Unternehmen oder Einzelspezialist – die Testphase beginnt sofort."},
  'landing.steps.s2_title': {"en":"Add services and your team","ru":"Добавьте услуги и команду","cs":"Přidejte služby a tým", "pl": "Dodaj usługi i zespół", "de": "Leistungen und Team hinzufügen"},
  'landing.steps.s2_desc': {"en":"Set prices, durations and working hours, invite specialists — or import clients from a spreadsheet.","ru":"Задайте цены, длительность и рабочие часы, пригласите мастеров — или импортируйте клиентов из таблицы.","cs":"Nastavte ceny, délku a pracovní dobu, pozvěte specialisty — nebo importujte klienty z tabulky.", "pl": "Ustaw ceny, czas trwania i godziny pracy, zaproś specjalistów — albo zaimportuj klientów z arkusza.", "de": "Legen Sie Preise, Dauer und Arbeitszeiten fest, laden Sie Spezialisten ein – oder importieren Sie Kunden aus einer Tabelle."},
  'landing.steps.s3_title': {"en":"Share your booking link","ru":"Поделитесь ссылкой на запись","cs":"Sdílejte rezervační odkaz", "pl": "Udostępnij link do rezerwacji", "de": "Buchungslink teilen"},
  'landing.steps.s3_desc': {"en":"Put it on Instagram or your website — new bookings land straight in the calendar.","ru":"Разместите её в Instagram или на сайте — новые записи сразу попадают в календарь.","cs":"Vložte ho na Instagram nebo web — nové rezervace se hned objeví v kalendáři.", "pl": "Umieść go na Instagramie lub stronie — nowe rezerwacje trafią prosto do kalendarza.", "de": "Fügen Sie ihn auf Instagram oder Ihrer Website ein – neue Buchungen landen direkt im Kalender."},
  'landing.audience.title': {"en":"Made for the way you work.","ru":"Под ваш формат работы.","cs":"Pro váš způsob práce.", "pl": "Stworzone pod Twój sposób pracy.", "de": "Gemacht für Ihre Arbeitsweise."},
  'landing.audience.salon_title': {"en":"Salons, clinics & workshops","ru":"Салоны, клиники и сервисы","cs":"Salony, kliniky a servisy", "pl": "Salony, kliniki i serwisy", "de": "Salons, Kliniken & Werkstätten"},
  'landing.audience.salon_desc': {"en":"Several specialists, a shared calendar, roles and payroll.","ru":"Несколько мастеров, общий календарь, роли и расчёт зарплат.","cs":"Více specialistů, sdílený kalendář, role a mzdy.", "pl": "Wielu specjalistów, wspólny kalendarz, role i wynagrodzenia.", "de": "Mehrere Spezialisten, gemeinsamer Kalender, Rollen und Gehaltsabrechnung."},
  'landing.audience.solo_title': {"en":"Solo specialists","ru":"Частные мастера","cs":"Samostatní specialisté", "pl": "Samodzielni specjaliści", "de": "Einzelspezialisten"},
  'landing.audience.solo_desc': {"en":"Your own clients, services and booking page — nothing extra.","ru":"Свои клиенты, услуги и страница записи — ничего лишнего.","cs":"Vlastní klienti, služby a rezervační stránka — nic navíc.", "pl": "Własni klienci, usługi i strona rezerwacji — nic ponad to.", "de": "Eigene Kunden, Leistungen und Buchungsseite – nichts Überflüssiges."},
  'landing.audience.owner_title': {"en":"Owners & managers","ru":"Владельцы и управляющие","cs":"Majitelé a manažeři", "pl": "Właściciele i menedżerowie", "de": "Inhaber & Manager"},
  'landing.audience.owner_desc': {"en":"Revenue, occupancy and team results at a glance.","ru":"Выручка, загрузка и результаты команды — с одного взгляда.","cs":"Tržby, vytížení a výsledky týmu na první pohled.", "pl": "Przychody, obłożenie i wyniki zespołu na pierwszy rzut oka.", "de": "Umsatz, Auslastung und Teamergebnisse auf einen Blick."},
  'landing.audience.kinds': {"en":"Salons · Clinics · Car services · Physiotherapy · Psychologists · Tattoo studios · Vets · Personal trainers · Tutors · Photo studios · Repair shops · Advisors","ru":"Салоны · Клиники · Автосервисы · Физиотерапия · Психологи · Тату-студии · Ветеринары · Тренеры · Репетиторы · Фотостудии · Мастерские · Консультанты","cs":"Salony · Kliniky · Autoservisy · Fyzioterapie · Psychologové · Tetovací studia · Veterináři · Osobní trenéři · Lektoři · Fotoateliéry · Opravny · Poradci", "pl": "Salony · Kliniki · Warsztaty samochodowe · Fizjoterapia · Psycholodzy · Studia tatuażu · Weterynarze · Trenerzy personalni · Instruktorzy · Studia fotograficzne · Serwisy · Doradcy", "de": "Salons · Kliniken · Autowerkstätten · Physiotherapie · Psychologen · Tattoo-Studios · Tierärzte · Personal Trainer · Dozenten · Fotostudios · Reparaturwerkstätten · Berater"},
  'landing.nav.industries': {"en": "Industries", "ru": "Отрасли", "cs": "Obory", "pl": "Branże", "de": "Branchen"},
  'landing.industries.eyebrow': {"en": "Who it's for", "ru": "Для кого", "cs": "Pro koho", "pl": "Dla kogo", "de": "Für wen"},
  'landing.industries.title': {"en": "One system for every business that runs on appointments", "ru": "Одна система для любого бизнеса по записи", "cs": "Jeden systém pro každé podnikání na objednávku", "pl": "Jeden system dla każdej firmy pracującej na umówione wizyty", "de": "Ein System für jedes Unternehmen, das mit Terminen arbeitet"},
  'landing.industries.subtitle': {"en": "A salon, a car service, a clinic or a tutor — it always comes down to the same thing: the right person at the right time and a happy client. Xtrix keeps track of it.", "ru": "Салон, автосервис, клиника или репетитор — везде одно и то же: нужный специалист в нужное время и довольный клиент. Xtrix за этим следит.", "cs": "Salon, autoservis, klinika nebo lektor — všude jde o totéž: správný člověk ve správný čas a spokojený klient. Xtrix to pohlídá.", "pl": "Salon, warsztat, klinika czy korepetytor — wszędzie chodzi o to samo: właściwa osoba we właściwym czasie i zadowolony klient. Xtrix tego dopilnuje.", "de": "Ob Salon, Autowerkstatt, Klinik oder Dozent – überall geht es um dasselbe: die richtige Person zur richtigen Zeit und zufriedene Kunden. Xtrix behält es im Blick."},
  'landing.industries.more_title': {"en": "And many more", "ru": "И многое другое", "cs": "A mnoho dalších", "pl": "I wiele innych", "de": "Und viele weitere"},
  'landing.industries.more': {"en": "Car washes & detailing · Speech therapists · Nutritionists · Opticians · Stylists · Tailors · Music lessons · Language schools · Real estate viewings · Accountants · Job interviews", "ru": "Автомойки и детейлинг · Логопеды · Диетологи · Оптики · Стилисты · Ателье · Уроки музыки · Языковые школы · Показы недвижимости · Бухгалтеры · Собеседования", "cs": "Myčky a detailing · Logopedi · Výživoví poradci · Optiky · Stylisté · Švadleny · Hudební lekce · Jazykové školy · Prohlídky nemovitostí · Účetní · Pohovory", "pl": "Myjnie i detailing · Logopedzi · Dietetycy · Optycy · Styliści · Krawcowe · Lekcje muzyki · Szkoły językowe · Prezentacje nieruchomości · Księgowi · Rozmowy rekrutacyjne", "de": "Autowäschen & Detailing · Logopäden · Ernährungsberater · Optiker · Stylisten · Schneider · Musikunterricht · Sprachschulen · Immobilienbesichtigungen · Buchhalter · Vorstellungsgespräche"},
  'landing.industries.note': {"en": "Xtrix handles appointments, clients and payments. It is not a medical records system — keep health records in your clinical software.", "ru": "Xtrix ведёт записи, клиентов и оплаты. Это не медицинская информационная система — медицинскую документацию храните в своей системе.", "cs": "Xtrix řeší objednávky, klienty a platby. Není to zdravotnický informační systém — zdravotní dokumentaci veďte ve svém systému.", "pl": "Xtrix obsługuje wizyty, klientów i płatności. To nie jest system dokumentacji medycznej — dokumentację zdrowotną prowadź w swoim oprogramowaniu medycznym.", "de": "Xtrix verwaltet Termine, Kunden und Zahlungen. Es ist kein System für Patientenakten – führen Sie Gesundheitsdaten in Ihrer Praxissoftware."},
  'landing.industries.missing': {"en": "Don't see your field? If you work by appointment, Xtrix will fit.", "ru": "Не нашли свою сферу? Если вы работаете по записи, Xtrix подойдёт.", "cs": "Nenašli jste svůj obor? Pokud pracujete na objednávku, Xtrix se vám hodí.", "pl": "Nie widzisz swojej branży? Jeśli pracujesz na umówione wizyty, Xtrix się sprawdzi.", "de": "Ihre Branche fehlt? Wenn Sie mit Terminen arbeiten, passt Xtrix zu Ihnen."},
  'landing.industries.pricing_link': {"en": "See pricing", "ru": "Посмотреть цены", "cs": "Podívat se na ceník", "pl": "Zobacz cennik", "de": "Preise ansehen"},
  'landing.industries.beauty_title': {"en": "Beauty & hair salons", "ru": "Салоны красоты и парикмахерские", "cs": "Kosmetika a kadeřnictví", "pl": "Salony kosmetyczne i fryzjerskie", "de": "Kosmetik- und Friseursalons"},
  'landing.industries.beauty_desc': {"en": "Several specialists in one calendar, deposits against no-shows and gift vouchers.", "ru": "Несколько мастеров в одном календаре, депозиты от неявок и подарочные сертификаты.", "cs": "Více specialistů v jednom kalendáři, zálohy proti nedorazivším a dárkové poukazy.", "pl": "Wielu specjalistów w jednym kalendarzu, zaliczki chroniące przed nieobecnościami i vouchery podarunkowe.", "de": "Mehrere Spezialisten in einem Kalender, Anzahlungen gegen Nichterscheinen und Geschenkgutscheine."},
  'landing.industries.beauty_example': {"en": "Colouring · Fri 14:00 · Anna", "ru": "Окрашивание · Пт 14:00 · Анна", "cs": "Barvení · Pá 14:00 · Anna", "pl": "Koloryzacja · pt 14:00 · Anna", "de": "Färben · Fr 14:00 · Anna"},
  'landing.industries.clinic_title': {"en": "Private clinics & practices", "ru": "Частные клиники и кабинеты", "cs": "Soukromé kliniky a ordinace", "pl": "Prywatne kliniki i gabinety", "de": "Private Kliniken & Praxen"},
  'landing.industries.clinic_desc': {"en": "Patients book online, fill in a form before the visit and get a reminder. A waitlist fills freed-up slots.", "ru": "Пациенты записываются онлайн, заполняют анкету перед визитом и получают напоминание. Освободившиеся окна заполняет лист ожидания.", "cs": "Pacienti se objednají online, předem vyplní dotazník a dostanou připomínku. Uvolněné termíny zaplní čekací listina.", "pl": "Pacjenci rezerwują online, przed wizytą wypełniają formularz i dostają przypomnienie. Lista oczekujących wypełnia zwolnione terminy.", "de": "Patienten buchen online, füllen vor dem Termin einen Fragebogen aus und erhalten eine Erinnerung. Die Warteliste füllt freigewordene Termine."},
  'landing.industries.clinic_example': {"en": "Dermatology check-up · Tue 9:30 · Dr. Novák", "ru": "Приём дерматолога · Вт 9:30 · д-р Новак", "cs": "Dermatologická kontrola · Út 9:30 · MUDr. Novák", "pl": "Kontrola dermatologiczna · wt 9:30 · dr Novák", "de": "Hautkontrolle · Di 9:30 · Dr. Novák"},
  'landing.industries.auto_title': {"en": "Car & tyre services", "ru": "Автосервисы и шиномонтаж", "cs": "Autoservisy a pneuservisy", "pl": "Warsztaty samochodowe i wulkanizacje", "de": "Autowerkstätten & Reifenservice"},
  'landing.industries.auto_desc': {"en": "Customers book a tyre change or a service online, each mechanic has a schedule and parts stay in stock records.", "ru": "Клиенты записываются на замену шин или ТО онлайн, у каждого механика своё расписание, запчасти учтены на складе.", "cs": "Zákazníci si online zarezervují přezutí nebo servis, každý mechanik má svůj rozvrh a díly hlídá sklad.", "pl": "Klienci rezerwują online wymianę opon lub serwis, każdy mechanik ma swój grafik, a części pilnuje magazyn.", "de": "Kunden buchen Reifenwechsel oder Service online, jeder Mechaniker hat seinen Terminplan, und das Lager behält die Teile im Blick."},
  'landing.industries.auto_example': {"en": "Tyre change · Tue 8:00 · Tomáš", "ru": "Замена шин · Вт 8:00 · Томаш", "cs": "Přezutí pneu · Út 8:00 · Tomáš", "pl": "Wymiana opon · wt 8:00 · Tomáš", "de": "Reifenwechsel · Di 8:00 · Tomáš"},
  'landing.industries.physio_title': {"en": "Physiotherapy & massage", "ru": "Физиотерапия и массаж", "cs": "Fyzioterapie a masáže", "pl": "Fizjoterapia i masaże", "de": "Physiotherapie & Massagen"},
  'landing.industries.physio_desc': {"en": "Series of sessions, an intake form before the first visit and loyalty for regulars.", "ru": "Курсы процедур, анкета перед первым визитом и бонусы для постоянных клиентов.", "cs": "Série terapií, vstupní dotazník před první návštěvou a věrnostní program pro stálé klienty.", "pl": "Serie terapii, formularz wstępny przed pierwszą wizytą i program lojalnościowy dla stałych klientów.", "de": "Behandlungsserien, ein Anamnesebogen vor dem ersten Termin und ein Treueprogramm für Stammkunden."},
  'landing.industries.physio_example': {"en": "Sports massage · Wed 17:00 · Petr", "ru": "Спортивный массаж · Ср 17:00 · Петр", "cs": "Sportovní masáž · St 17:00 · Petr", "pl": "Masaż sportowy · śr 17:00 · Petr", "de": "Sportmassage · Mi 17:00 · Petr"},
  'landing.industries.therapy_title': {"en": "Psychologists & coaches", "ru": "Психологи и коучи", "cs": "Psychologové a kouči", "pl": "Psycholodzy i coachowie", "de": "Psychologen & Coaches"},
  'landing.industries.therapy_desc': {"en": "Regular sessions, a waitlist for new clients and a deposit that protects your time.", "ru": "Регулярные сессии, лист ожидания для новых клиентов и депозит, который бережёт ваше время.", "cs": "Pravidelná sezení, čekací listina pro nové klienty a záloha, která chrání váš čas.", "pl": "Regularne sesje, lista oczekujących dla nowych klientów i zaliczka, która chroni Twój czas.", "de": "Regelmäßige Sitzungen, eine Warteliste für neue Kunden und eine Anzahlung, die Ihre Zeit schützt."},
  'landing.industries.therapy_example': {"en": "Session · Thu 18:00 · Mgr. Dvořáková", "ru": "Сессия · Чт 18:00 · Дворжакова", "cs": "Sezení · Čt 18:00 · Mgr. Dvořáková", "pl": "Sesja · czw 18:00 · mgr Dvořáková", "de": "Sitzung · Do 18:00 · Mgr. Dvořáková"},
  'landing.industries.tattoo_title': {"en": "Tattoo & piercing studios", "ru": "Тату и пирсинг-студии", "cs": "Tetovací a piercing studia", "pl": "Studia tatuażu i piercingu", "de": "Tattoo- & Piercing-Studios"},
  'landing.industries.tattoo_desc': {"en": "Deposits up front, long sessions in the calendar, a consent form and gift vouchers.", "ru": "Предоплата заранее, длинные сеансы в календаре, анкета-согласие и подарочные сертификаты.", "cs": "Záloha předem, dlouhá sezení v kalendáři, souhlas v dotazníku a dárkové poukazy.", "pl": "Zaliczka z góry, długie sesje w kalendarzu, zgoda w formularzu i vouchery podarunkowe.", "de": "Anzahlung im Voraus, lange Sitzungen im Kalender, Einverständniserklärung im Fragebogen und Geschenkgutscheine."},
  'landing.industries.tattoo_example': {"en": "Tattoo session · Sat 11:00 · Kuba", "ru": "Тату-сеанс · Сб 11:00 · Куба", "cs": "Tetování · So 11:00 · Kuba", "pl": "Sesja tatuażu · sob 11:00 · Kuba", "de": "Tattoo-Sitzung · Sa 11:00 · Kuba"},
  'landing.industries.vet_title': {"en": "Vets & pet grooming", "ru": "Ветеринары и груминг", "cs": "Veterináři a psí salony", "pl": "Weterynarze i salony dla zwierząt", "de": "Tierärzte & Hundesalons"},
  'landing.industries.vet_desc': {"en": "Owners book for their pets, get reminders and see the visit history in their account.", "ru": "Владельцы записывают питомцев, получают напоминания и видят историю визитов в кабинете.", "cs": "Majitelé objednávají své mazlíčky, dostávají připomínky a historii návštěv vidí ve svém účtu.", "pl": "Właściciele umawiają swoje zwierzaki, dostają przypomnienia i widzą historię wizyt na swoim koncie.", "de": "Besitzer buchen für ihre Tiere, erhalten Erinnerungen und sehen die Terminhistorie in ihrem Konto."},
  'landing.industries.vet_example': {"en": "Dog grooming · Mon 10:00 · Lucie", "ru": "Груминг · Пн 10:00 · Люция", "cs": "Stříhání psa · Po 10:00 · Lucie", "pl": "Strzyżenie psa · pon 10:00 · Lucie", "de": "Hundefrisur · Mo 10:00 · Lucie"},
  'landing.industries.trainer_title': {"en": "Personal trainers", "ru": "Персональные тренеры", "cs": "Osobní trenéři", "pl": "Trenerzy personalni", "de": "Personal Trainer"},
  'landing.industries.trainer_desc': {"en": "One-on-one sessions, loyalty points for regulars and a booking link right on Instagram.", "ru": "Индивидуальные тренировки, бонусы для постоянных клиентов и ссылка на запись прямо в Instagram.", "cs": "Individuální tréninky, věrnostní body pro stálé klienty a rezervační odkaz přímo na Instagramu.", "pl": "Treningi indywidualne, punkty lojalnościowe dla stałych klientów i link do rezerwacji prosto na Instagramie.", "de": "Einzeltraining, Treuepunkte für Stammkunden und ein Buchungslink direkt auf Instagram."},
  'landing.industries.trainer_example': {"en": "Personal training · Mon 7:00 · Martin", "ru": "Тренировка · Пн 7:00 · Мартин", "cs": "Osobní trénink · Po 7:00 · Martin", "pl": "Trening personalny · pon 7:00 · Martin", "de": "Personal Training · Mo 7:00 · Martin"},
  'landing.industries.tutor_title': {"en": "Tutors & driving schools", "ru": "Репетиторы и автошколы", "cs": "Lektoři a autoškoly", "pl": "Instruktorzy i szkoły jazdy", "de": "Dozenten & Fahrschulen"},
  'landing.industries.tutor_desc': {"en": "Lessons with each instructor, regular slots and payments tracked in one place.", "ru": "Занятия у каждого инструктора, постоянные слоты и оплаты в одном месте.", "cs": "Lekce u každého lektora, pravidelné termíny a platby na jednom místě.", "pl": "Zajęcia u każdego instruktora, stałe terminy i płatności w jednym miejscu.", "de": "Unterricht bei jedem Dozenten, feste Termine und Zahlungen an einem Ort."},
  'landing.industries.tutor_example': {"en": "Driving lesson · Wed 15:00 · Jana", "ru": "Урок вождения · Ср 15:00 · Яна", "cs": "Jízda autoškoly · St 15:00 · Jana", "pl": "Jazda · śr 15:00 · Jana", "de": "Fahrstunde · Mi 15:00 · Jana"},
  'landing.industries.photo_title': {"en": "Photo studios", "ru": "Фотостудии", "cs": "Fotoateliéry", "pl": "Studia fotograficzne", "de": "Fotostudios"},
  'landing.industries.photo_desc': {"en": "Shoots on a schedule, a deposit when booking and vouchers as gifts.", "ru": "Съёмки по расписанию, предоплата при записи и сертификаты в подарок.", "cs": "Focení na termín, záloha při rezervaci a poukazy jako dárek.", "pl": "Sesje zdjęciowe na termin, zaliczka przy rezerwacji i vouchery jako prezent.", "de": "Shootings nach Termin, Anzahlung bei der Buchung und Gutscheine als Geschenk."},
  'landing.industries.photo_example': {"en": "Family shoot · Sun 10:00 · Ondřej", "ru": "Семейная съёмка · Вс 10:00 · Ондржей", "cs": "Rodinné focení · Ne 10:00 · Ondřej", "pl": "Sesja rodzinna · niedz 10:00 · Ondřej", "de": "Familienshooting · So 10:00 · Ondřej"},
  'landing.industries.repair_title': {"en": "Repair shops", "ru": "Мастерские и ремонт", "cs": "Opravny a servisy techniky", "pl": "Serwisy i naprawy", "de": "Reparaturwerkstätten"},
  'landing.industries.repair_desc': {"en": "Customers book a drop-off time, technicians see their queue and spare parts stay on record.", "ru": "Клиенты записываются на сдачу техники, мастера видят очередь, запчасти учтены.", "cs": "Zákazníci si rezervují čas předání, technici vidí svou frontu a náhradní díly jsou v evidenci.", "pl": "Klienci rezerwują czas oddania sprzętu, technicy widzą swoją kolejkę, a części zamienne są w ewidencji.", "de": "Kunden buchen einen Abgabetermin, Techniker sehen ihre Warteschlange, und Ersatzteile sind erfasst."},
  'landing.industries.repair_example': {"en": "Phone screen repair · Thu 12:00 · Radek", "ru": "Замена экрана · Чт 12:00 · Радек", "cs": "Výměna displeje · Čt 12:00 · Radek", "pl": "Wymiana wyświetlacza · czw 12:00 · Radek", "de": "Display-Reparatur · Do 12:00 · Radek"},
  'landing.industries.advisor_title': {"en": "Advisors & offices", "ru": "Консультанты и офисы", "cs": "Poradci a kanceláře", "pl": "Doradcy i biura", "de": "Berater & Kanzleien"},
  'landing.industries.advisor_desc': {"en": "Accountants, lawyers or real estate agents: consultations on a schedule, reminders and a client history.", "ru": "Бухгалтеры, юристы или риелторы: консультации по расписанию, напоминания и история клиента.", "cs": "Účetní, advokáti nebo makléři: konzultace na čas, připomínky a historie klienta.", "pl": "Księgowi, prawnicy lub pośrednicy nieruchomości: konsultacje na umówiony czas, przypomnienia i historia klienta.", "de": "Buchhalter, Anwälte oder Immobilienmakler: Beratungen nach Termin, Erinnerungen und Kundenhistorie."},
  'landing.industries.advisor_example': {"en": "Tax consultation · Fri 9:00 · Ing. Svoboda", "ru": "Налоговая консультация · Пт 9:00 · Свобода", "cs": "Daňová konzultace · Pá 9:00 · Ing. Svoboda", "pl": "Konsultacja podatkowa · pt 9:00 · Ing. Svoboda", "de": "Steuerberatung · Fr 9:00 · Ing. Svoboda"},
  'landing.pricing.perk1': {"en":"No card needed for the trial","ru":"Без карты на пробный период","cs":"Bez karty na zkušební období", "pl": "Bez karty na okres próbny", "de": "Keine Karte für die Testphase nötig"},
  'landing.pricing.perk2': {"en":"CRM and AI are separate — pay only for what you use","ru":"CRM и ИИ отдельно — платите только за нужное","cs":"CRM a AI zvlášť — plaťte jen za to, co využijete", "pl": "CRM i AI osobno — płacisz tylko za to, z czego korzystasz", "de": "CRM und KI getrennt – Sie zahlen nur, was Sie nutzen"},
  'landing.pricing.perk3': {"en":"Monthly plans in CZK","ru":"Помесячные тарифы в CZK","cs":"Měsíční tarify v CZK", "pl": "Plany miesięczne w CZK", "de": "Monatliche Tarife in CZK"},
  'landing.cta.title': {"en":"Give your business the workspace it deserves.","ru":"Дайте своему бизнесу рабочее пространство, которого он заслуживает.","cs":"Dopřejte svému podnikání pracovní prostor, jaký si zaslouží.", "pl": "Daj swojej firmie przestrzeń roboczą, na jaką zasługuje.", "de": "Geben Sie Ihrem Unternehmen den Arbeitsbereich, den es verdient."},
  'landing.cta.start': {"en":"Create a workspace","ru":"Создать пространство","cs":"Vytvořit prostor", "pl": "Utwórz przestrzeń", "de": "Arbeitsbereich erstellen"},
  'landing.cta.open': {"en":"Go to your workspace","ru":"Перейти в рабочее пространство","cs":"Přejít do pracovního prostoru", "pl": "Przejdź do przestrzeni roboczej", "de": "Zum Arbeitsbereich"},
  'landing.footer.tagline': {"en":"CRM and AI assistant for every business that runs on appointments.","ru":"CRM и AI-ассистент для любого бизнеса по записи.","cs":"CRM a AI asistentka pro každé podnikání na objednávku.", "pl": "CRM i asystent AI dla każdej firmy pracującej na umówione wizyty.", "de": "CRM und KI-Assistent für jedes Unternehmen, das mit Terminen arbeitet."},
  'landing.footer.product': {"en":"Product","ru":"Продукт","cs":"Produkt", "pl": "Produkt", "de": "Produkt"},
  'landing.footer.account': {"en":"Account","ru":"Аккаунт","cs":"Účet", "pl": "Konto", "de": "Konto"},
  'landing.footer.legal': {"en":"Legal","ru":"Документы","cs":"Právní informace", "pl": "Informacje prawne", "de": "Rechtliches"},
  'visitor.cabinet': {"en":"My account","ru":"Мой кабинет","cs":"Můj účet", "pl": "Moje konto", "de": "Mein Konto"},
  'visitor.nav.visits': {"en":"Visits","ru":"Визиты","cs":"Návštěvy", "pl": "Wizyty", "de": "Termine"},
  'visitor.nav.profile': {"en":"Profile","ru":"Профиль","cs":"Profil", "pl": "Profil", "de": "Profil"},
  "visitor.nav.wallet": {"en": "Points and certificates", "ru": "Бонусы и сертификаты", "cs": "Body a poukazy", "pl": "Punkty i bony", "de": "Punkte und Gutscheine"},
  "visitor.wallet.title": {"en": "Points and certificates", "ru": "Бонусы и сертификаты", "cs": "Body a poukazy", "pl": "Punkty i bony", "de": "Punkte und Gutscheine"},
  "visitor.wallet.empty": {"en": "No points or certificates yet.", "ru": "Пока нет ни бонусов, ни сертификатов.", "cs": "Zatím žádné body ani poukazy.", "pl": "Na razie brak punktów i bonów.", "de": "Noch keine Punkte oder Gutscheine."},
  "visitor.wallet.points": {"en": "Points: {value}", "ru": "Баллы: {value}", "cs": "Body: {value}", "pl": "Punkty: {value}", "de": "Punkte: {value}"},
  "visitor.wallet.cashback": {"en": "Cashback: {value}", "ru": "Кешбэк: {value}", "cs": "Cashback: {value}", "pl": "Cashback: {value}", "de": "Cashback: {value}"},
  "visitor.wallet.level": {"en": "Level: {value}", "ru": "Уровень: {value}", "cs": "Úroveň: {value}", "pl": "Poziom: {value}", "de": "Stufe: {value}"},
  "visitor.wallet.moneyLeft": {"en": "{left} of {total}", "ru": "{left} из {total}", "cs": "{left} z {total}", "pl": "{left} z {total}", "de": "{left} von {total}"},
  "visitor.wallet.visitsLeft": {"en": "{left} of {total} visits", "ru": "{left} из {total} визитов", "cs": "{left} z {total} návštěv", "pl": "{left} z {total} wizyt", "de": "{left} von {total} Besuchen"},
  "visitor.wallet.validUntil": {"en": "Valid until {date}", "ru": "Действует до {date}", "cs": "Platí do {date}", "pl": "Ważny do {date}", "de": "Gültig bis {date}"},
  "visitor.wallet.code": {"en": "Code ending …{last4}", "ru": "Код на …{last4}", "cs": "Kód končící …{last4}", "pl": "Kod kończący się …{last4}", "de": "Code endet auf …{last4}"},
  "visitor.wallet.boughtFor": {"en": "Bought as a gift for {name}", "ru": "Куплен в подарок: {name}", "cs": "Zakoupeno jako dárek pro: {name}", "pl": "Kupiony w prezencie dla: {name}", "de": "Als Geschenk gekauft für: {name}"},
  "visitor.wallet.active": {"en": "Active", "ru": "Действует", "cs": "Platný", "pl": "Aktywny", "de": "Aktiv"},
  "visitor.wallet.exhausted": {"en": "Used up", "ru": "Использован", "cs": "Vyčerpán", "pl": "Wykorzystany", "de": "Aufgebraucht"},
  "visitor.wallet.expired": {"en": "Expired", "ru": "Истёк", "cs": "Propadlý", "pl": "Wygasł", "de": "Abgelaufen"},
  "visitor.wallet.cancelled": {"en": "Cancelled", "ru": "Отменён", "cs": "Zrušen", "pl": "Anulowany", "de": "Storniert"},
  'visitor.backToLogin': {"en":"Back to sign in","ru":"Вернуться ко входу","cs":"Zpět na přihlášení", "pl": "Wróć do logowania", "de": "Zurück zur Anmeldung"},
  'visitor.login.title': {"en":"Sign in to your account","ru":"Вход в личный кабинет","cs":"Přihlášení do účtu", "pl": "Logowanie do konta", "de": "Anmeldung im Konto"},
  'visitor.login.subtitle': {"en":"All your salon visits in one place: upcoming, past and cancelled.","ru":"Все ваши визиты в салоны в одном месте: будущие, прошедшие и отменённые.","cs":"Všechny vaše návštěvy salonů na jednom místě: nadcházející, minulé i zrušené.", "pl": "Wszystkie wizyty w salonach w jednym miejscu: nadchodzące, minione i anulowane.", "de": "Alle Ihre Salontermine an einem Ort: bevorstehende, vergangene und stornierte."},
  'visitor.login.reauthTitle': {"en":"Sign in again","ru":"Войдите ещё раз","cs":"Přihlaste se znovu", "pl": "Zaloguj się ponownie", "de": "Erneut anmelden"},
  'visitor.login.reauthText': {"en":"For your security, this change needs a fresh sign-in. After signing in we'll bring you back.","ru":"Для безопасности это действие требует свежего входа. После входа вы вернётесь обратно.","cs":"Kvůli bezpečnosti tato změna vyžaduje nové přihlášení. Po přihlášení se vrátíte zpět.", "pl": "Ze względów bezpieczeństwa ta zmiana wymaga ponownego logowania. Po zalogowaniu nastąpi powrót do poprzedniego miejsca.", "de": "Aus Sicherheitsgründen erfordert diese Änderung eine erneute Anmeldung. Danach kehren Sie hierher zurück."},
  'visitor.login.submit': {"en":"Sign in","ru":"Войти","cs":"Přihlásit se", "pl": "Zaloguj się", "de": "Anmelden"},
  'visitor.login.failed': {"en":"Could not sign in. Please try again.","ru":"Не удалось войти. Попробуйте ещё раз.","cs":"Přihlášení se nezdařilo. Zkuste to znovu.", "pl": "Logowanie nie powiodło się. Spróbuj ponownie.", "de": "Die Anmeldung ist fehlgeschlagen. Bitte versuchen Sie es erneut."},
  'visitor.login.createAccount': {"en":"Create an account","ru":"Создать аккаунт","cs":"Vytvořit účet", "pl": "Utwórz konto", "de": "Konto erstellen"},
  'visitor.login.forgot': {"en":"Forgot your password?","ru":"Забыли пароль?","cs":"Zapomněli jste heslo?", "pl": "Nie pamiętasz hasła?", "de": "Passwort vergessen?"},
  'visitor.login.notCrm': {"en":"Do you run a salon?","ru":"Вы владелец или мастер салона?","cs":"Provozujete salon?", "pl": "Prowadzisz salon?", "de": "Führen Sie einen Salon?"},
  'visitor.login.crmLink': {"en":"Sign in to the Xtrix CRM","ru":"Вход в CRM Xtrix","cs":"Přihlášení do Xtrix CRM", "pl": "Logowanie do Xtrix CRM", "de": "Anmeldung im Xtrix CRM"},
  'visitor.request.failed': {"en":"Something went wrong. Please try again.","ru":"Что-то пошло не так. Попробуйте ещё раз.","cs":"Něco se nepovedlo. Zkuste to znovu.", "pl": "Coś poszło nie tak. Spróbuj ponownie.", "de": "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut."},
  'visitor.request.sentTitle': {"en":"Check your inbox","ru":"Проверьте почту","cs":"Zkontrolujte e-mail", "pl": "Sprawdź skrzynkę e-mail", "de": "Prüfen Sie Ihr E-Mail-Postfach"},
  'visitor.request.sentText': {"en":"If {email} can be used, we've sent a link there. Open it to continue.","ru":"Если адрес {email} подходит, мы отправили на него ссылку. Откройте её, чтобы продолжить.","cs":"Pokud lze adresu {email} použít, poslali jsme na ni odkaz. Otevřete ho a pokračujte.", "pl": "Jeśli adres {email} może zostać użyty, wysłaliśmy na niego link. Otwórz go, aby kontynuować.", "de": "Falls die Adresse {email} verwendet werden kann, haben wir einen Link dorthin gesendet. Öffnen Sie ihn, um fortzufahren."},
  'visitor.request.sentHint': {"en":"The email may take a few minutes. Check your spam folder too.","ru":"Письмо может идти несколько минут. Проверьте и папку «Спам».","cs":"E-mail může dorazit až za pár minut. Podívejte se i do spamu.", "pl": "E-mail może dotrzeć dopiero po kilku minutach. Sprawdź też folder ze spamem.", "de": "Die E-Mail kann einige Minuten dauern. Prüfen Sie auch Ihren Spam-Ordner."},
  'visitor.request.again': {"en":"Use a different email","ru":"Указать другой адрес","cs":"Použít jiný e-mail", "pl": "Użyj innego adresu e-mail", "de": "Andere E-Mail-Adresse verwenden"},
  'visitor.signup.title': {"en":"Create your account","ru":"Создайте аккаунт","cs":"Vytvořte si účet", "pl": "Utwórz swoje konto", "de": "Erstellen Sie Ihr Konto"},
  'visitor.signup.subtitle': {"en":"Enter your email and we'll send you a link to set a password.","ru":"Укажите почту — мы пришлём ссылку, чтобы задать пароль.","cs":"Zadejte e-mail a pošleme vám odkaz pro nastavení hesla.", "pl": "Podaj adres e-mail, a wyślemy link do ustawienia hasła.", "de": "Geben Sie Ihre E-Mail-Adresse ein, und wir senden Ihnen einen Link zum Festlegen des Passworts."},
  'visitor.signup.submit': {"en":"Send the link","ru":"Отправить ссылку","cs":"Poslat odkaz", "pl": "Wyślij link", "de": "Link senden"},
  'visitor.forgot.title': {"en":"Reset your password","ru":"Восстановление пароля","cs":"Obnovení hesla", "pl": "Zresetuj hasło", "de": "Passwort zurücksetzen"},
  'visitor.forgot.subtitle': {"en":"Enter the email of your account and we'll send you a link to set a new password.","ru":"Укажите почту аккаунта — мы пришлём ссылку для нового пароля.","cs":"Zadejte e-mail účtu a pošleme vám odkaz pro nové heslo.", "pl": "Podaj adres e-mail konta, a wyślemy link do ustawienia nowego hasła.", "de": "Geben Sie die E-Mail-Adresse Ihres Kontos ein, und wir senden Ihnen einen Link zum Festlegen eines neuen Passworts."},
  'visitor.forgot.submit': {"en":"Send the link","ru":"Отправить ссылку","cs":"Poslat odkaz", "pl": "Wyślij link", "de": "Link senden"},
  'visitor.link.invalidTitle': {"en":"The link is no longer valid","ru":"Ссылка больше не действует","cs":"Odkaz už neplatí", "pl": "Link jest już nieważny", "de": "Der Link ist nicht mehr gültig"},
  'visitor.link.invalidText': {"en":"The link has expired or has already been used. Request a new one.","ru":"Срок действия ссылки истёк или она уже использована. Запросите новую.","cs":"Platnost odkazu vypršela nebo už byl použit. Vyžádejte si nový.", "pl": "Link wygasł lub został już użyty. Poproś o nowy.", "de": "Der Link ist abgelaufen oder wurde bereits verwendet. Fordern Sie einen neuen an."},
  'visitor.link.requestNew': {"en":"Request a new link","ru":"Запросить новую ссылку","cs":"Vyžádat nový odkaz", "pl": "Poproś o nowy link", "de": "Neuen Link anfordern"},
  'visitor.password.new': {"en":"New password","ru":"Новый пароль","cs":"Nové heslo", "pl": "Nowe hasło", "de": "Neues Passwort"},
  'visitor.password.repeat': {"en":"Repeat the password","ru":"Повторите пароль","cs":"Zopakujte heslo", "pl": "Powtórz hasło", "de": "Passwort wiederholen"},
  'visitor.register.title': {"en":"Set your password","ru":"Задайте пароль","cs":"Nastavte si heslo", "pl": "Ustaw hasło", "de": "Passwort festlegen"},
  'visitor.register.subtitle': {"en":"One last step: choose a password for your account.","ru":"Последний шаг: придумайте пароль для аккаунта.","cs":"Poslední krok: zvolte si heslo k účtu.", "pl": "Ostatni krok: wybierz hasło do konta.", "de": "Letzter Schritt: Wählen Sie ein Passwort für Ihr Konto."},
  'visitor.register.submit': {"en":"Create the account","ru":"Создать аккаунт","cs":"Vytvořit účet", "pl": "Utwórz konto", "de": "Konto erstellen"},
  'visitor.register.conflict': {"en":"An account can't be created from this link.","ru":"По этой ссылке нельзя создать аккаунт.","cs":"Z tohoto odkazu nelze vytvořit účet.", "pl": "Z tego linku nie można utworzyć konta.", "de": "Aus diesem Link kann kein Konto erstellt werden."},
  'visitor.register.conflictTitle': {"en":"Account not created","ru":"Аккаунт не создан","cs":"Účet nebyl vytvořen", "pl": "Konto nie zostało utworzone", "de": "Konto nicht erstellt"},
  'visitor.reset.title': {"en":"Choose a new password","ru":"Новый пароль","cs":"Zvolte nové heslo", "pl": "Wybierz nowe hasło", "de": "Neues Passwort wählen"},
  'visitor.reset.subtitle': {"en":"Enter a new password for your account.","ru":"Введите новый пароль для аккаунта.","cs":"Zadejte nové heslo k účtu.", "pl": "Podaj nowe hasło do konta.", "de": "Geben Sie ein neues Passwort für Ihr Konto ein."},
  'visitor.reset.submit': {"en":"Save the password","ru":"Сохранить пароль","cs":"Uložit heslo", "pl": "Zapisz hasło", "de": "Passwort speichern"},
  'visitor.reset.doneTitle': {"en":"Password changed","ru":"Пароль изменён","cs":"Heslo bylo změněno", "pl": "Hasło zostało zmienione", "de": "Passwort geändert"},
  'visitor.reset.doneText': {"en":"You can now sign in with the new password.","ru":"Теперь можно войти с новым паролем.","cs":"Nyní se můžete přihlásit novým heslem.", "pl": "Możesz się teraz zalogować nowym hasłem.", "de": "Sie können sich jetzt mit dem neuen Passwort anmelden."},
  'visitor.google.title': {"en":"Sign in with Google","ru":"Вход через Google","cs":"Přihlášení přes Google", "pl": "Logowanie przez Google", "de": "Mit Google anmelden"},
  'visitor.google.link': {"en":"Connect Google","ru":"Подключить Google","cs":"Propojit Google", "pl": "Połącz z Google", "de": "Mit Google verknüpfen"},
  'visitor.google.failed': {"en":"Google sign-in failed. Please try again.","ru":"Не удалось войти через Google. Попробуйте ещё раз.","cs":"Přihlášení přes Google se nezdařilo. Zkuste to znovu.", "pl": "Logowanie przez Google nie powiodło się. Spróbuj ponownie.", "de": "Die Anmeldung mit Google ist fehlgeschlagen. Bitte versuchen Sie es erneut."},
  'visitor.google.linkHint': {"en":"If you already have an account with this email, sign in with your password and connect Google in your profile.","ru":"Если у вас уже есть аккаунт с этой почтой, войдите по паролю и подключите Google в профиле.","cs":"Pokud už máte účet s tímto e-mailem, přihlaste se heslem a propojte Google v profilu.", "pl": "Jeśli konto z tym adresem e-mail już istnieje, zaloguj się hasłem i połącz Google w profilu.", "de": "Wenn bereits ein Konto mit dieser E-Mail-Adresse existiert, melden Sie sich mit Ihrem Passwort an und verknüpfen Sie Google in Ihrem Profil."},
  'visitor.price.onRequest': {"en":"Price on request","ru":"Цена по запросу","cs":"Cena na dotaz", "pl": "Cena na zapytanie", "de": "Preis auf Anfrage"},
  'visitor.visit.noService': {"en":"Visit","ru":"Визит","cs":"Návštěva", "pl": "Wizyta", "de": "Termin"},
  'visitor.time.salonZone': {"en":"salon time, {zone}","ru":"время салона, {zone}","cs":"čas salonu, {zone}", "pl": "czas salonu, {zone}", "de": "Salonzeit, {zone}"},
  'visitor.feed.title': {"en":"My visits","ru":"Мои визиты","cs":"Moje návštěvy", "pl": "Moje wizyty", "de": "Meine Termine"},
  'visitor.feed.subtitle': {"en":"Bookings from every salon you visit, in one list.","ru":"Записи во все ваши салоны в одном списке.","cs":"Rezervace ze všech vašich salonů v jednom seznamu.", "pl": "Rezerwacje ze wszystkich salonów w jednej liście.", "de": "Buchungen aus allen Ihren Salons in einer Liste."},
  'visitor.feed.upcoming': {"en":"Upcoming","ru":"Предстоящие","cs":"Nadcházející", "pl": "Nadchodzące", "de": "Bevorstehend"},
  'visitor.feed.past': {"en":"Past","ru":"Прошедшие","cs":"Minulé", "pl": "Minione", "de": "Vergangen"},
  'visitor.feed.cancelled': {"en":"Cancelled","ru":"Отменённые","cs":"Zrušené", "pl": "Anulowane", "de": "Storniert"},
  'visitor.feed.all': {"en":"All","ru":"Все","cs":"Vše", "pl": "Wszystkie", "de": "Alle"},
  'visitor.feed.salon': {"en":"Salon","ru":"Салон","cs":"Salon", "pl": "Salon", "de": "Salon"},
  'visitor.feed.allSalons': {"en":"All salons","ru":"Все салоны","cs":"Všechny salony", "pl": "Wszystkie salony", "de": "Alle Salons"},
  'visitor.feed.more': {"en":"Show more","ru":"Показать ещё","cs":"Zobrazit další", "pl": "Pokaż więcej", "de": "Mehr anzeigen"},
  'visitor.feed.cardFailed': {"en":"This visit can't be shown right now.","ru":"Этот визит сейчас не удаётся показать.","cs":"Tuto návštěvu teď nelze zobrazit.", "pl": "Tej wizyty nie można teraz wyświetlić.", "de": "Dieser Termin kann derzeit nicht angezeigt werden."},
  'visitor.feed.emptyCategory': {"en":"No visits here.","ru":"Здесь пока нет визитов.","cs":"Zatím tu nejsou žádné návštěvy.", "pl": "Brak wizyt.", "de": "Keine Termine vorhanden."},
  'visitor.feed.emptyTitle': {"en":"No visits yet","ru":"Пока нет визитов","cs":"Zatím žádné návštěvy", "pl": "Brak wizyt", "de": "Noch keine Termine"},
  'visitor.feed.emptyText': {"en":"Your visits appear here once they are linked to your account. There are two ways:","ru":"Визиты появятся здесь, когда будут привязаны к вашему аккаунту. Есть два способа:","cs":"Návštěvy se tu objeví, jakmile budou propojené s vaším účtem. Jsou dva způsoby:", "pl": "Wizyty pojawią się tutaj, gdy zostaną połączone z kontem. Są dwa sposoby:", "de": "Ihre Termine erscheinen hier, sobald sie mit Ihrem Konto verknüpft sind. Es gibt zwei Möglichkeiten:"},
  'visitor.feed.howBooking': {"en":"Book online","ru":"Онлайн-запись","cs":"Online rezervace", "pl": "Rezerwacja online", "de": "Online-Buchung"},
  'visitor.feed.howBookingText': {"en":"After booking in a salon, choose \"Save to my account\" on the confirmation or in the link from the email.","ru":"После записи в салон нажмите «Сохранить в мой кабинет» на экране подтверждения или по ссылке из письма.","cs":"Po rezervaci v salonu zvolte „Uložit do mého účtu“ na potvrzení nebo v odkazu z e-mailu.", "pl": "Po rezerwacji w salonie wybierz „Zapisz na moim koncie” na potwierdzeniu lub w linku z e-maila.", "de": "Wählen Sie nach der Buchung in einem Salon „In meinem Konto speichern“ auf der Bestätigung oder im Link aus der E-Mail."},
  'visitor.feed.howInvite': {"en":"Invitation from the salon","ru":"Приглашение от салона","cs":"Pozvánka od salonu", "pl": "Zaproszenie od salonu", "de": "Einladung vom Salon"},
  'visitor.feed.howInviteText': {"en":"Your salon can send you a link that adds your visits with them. Open it while signed in.","ru":"Салон может прислать ссылку, которая добавит ваши визиты в нём. Откройте её, войдя в кабинет.","cs":"Salon vám může poslat odkaz, který přidá vaše návštěvy u něj. Otevřete ho po přihlášení.", "pl": "Salon może wysłać link, który doda Twoje wizyty u niego. Otwórz go po zalogowaniu.", "de": "Der Salon kann Ihnen einen Link senden, der Ihre Termine dort hinzufügt. Öffnen Sie ihn, während Sie angemeldet sind."},
  'visitor.visit.title': {"en":"Visit","ru":"Визит","cs":"Návštěva", "pl": "Wizyta", "de": "Termin"},
  'visitor.visit.back': {"en":"All visits","ru":"Все визиты","cs":"Všechny návštěvy", "pl": "Wszystkie wizyty", "de": "Alle Termine"},
  'visitor.questionnaire.title': {"en": "Form before the visit", "ru": "Анкета перед визитом", "cs": "Dotazník před návštěvou", "pl": "Ankieta przed wizytą", "de": "Fragebogen vor dem Besuch"},
  'visitor.questionnaire.hint': {"en": "The salon asks you to fill in a short form before your visit.", "ru": "Салон просит заполнить короткую анкету перед визитом.", "cs": "Salon vás žádá o vyplnění krátkého dotazníku před návštěvou.", "pl": "Salon prosi o wypełnienie krótkiej ankiety przed wizytą.", "de": "Der Salon bittet Sie, vor Ihrem Besuch einen kurzen Fragebogen auszufüllen."},
  'visitor.questionnaire.fill': {"en": "Fill in the form", "ru": "Заполнить анкету", "cs": "Vyplnit dotazník", "pl": "Wypełnij ankietę", "de": "Fragebogen ausfüllen"},
  'visitor.questionnaire.sent': {"en": "The form for this visit has been sent.", "ru": "Анкета к этому визиту отправлена.", "cs": "Dotazník k této návštěvě byl odeslán.", "pl": "Ankieta do tej wizyty została wysłana.", "de": "Der Fragebogen für diesen Besuch wurde gesendet."},
  'visitor.questionnaire.failed': {"en": "The form could not be opened. Try again.", "ru": "Не удалось открыть анкету. Попробуйте ещё раз.", "cs": "Dotazník se nepodařilo otevřít. Zkuste to znovu.", "pl": "Nie udało się otworzyć ankiety. Spróbuj ponownie.", "de": "Der Fragebogen konnte nicht geöffnet werden. Bitte erneut versuchen."},
  'visitor.visit.gone': {"en":"This visit is no longer available. It may have been removed or moved to another account.","ru":"Этот визит больше недоступен. Возможно, он удалён или привязан к другому аккаунту.","cs":"Tato návštěva už není dostupná. Mohla být odstraněna nebo přiřazena k jinému účtu.", "pl": "Ta wizyta nie jest już dostępna. Mogła zostać usunięta lub przypisana do innego konta.", "de": "Dieser Termin ist nicht mehr verfügbar. Er wurde möglicherweise entfernt oder einem anderen Konto zugeordnet."},
  'visitor.visit.address': {"en":"Address","ru":"Адрес","cs":"Adresa", "pl": "Adres", "de": "Adresse"},
  'visitor.visit.phone': {"en":"Phone","ru":"Телефон","cs":"Telefon", "pl": "Telefon", "de": "Telefon"},
  'visitor.visit.services': {"en":"Services","ru":"Процедуры","cs":"Služby", "pl": "Usługi", "de": "Leistungen"},
  'visitor.visit.price': {"en":"Price of the visit","ru":"Стоимость визита","cs":"Cena návštěvy", "pl": "Cena wizyty", "de": "Preis des Termins"},
  'visitor.visit.confirmedAt': {"en":"Confirmed {when}","ru":"Подтверждено {when}","cs":"Potvrzeno {when}", "pl": "Potwierdzono {when}", "de": "Bestätigt {when}"},
  'visitor.time.yourZone': {"en":"your time zone is {zone}","ru":"ваш часовой пояс {zone}","cs":"vaše časové pásmo je {zone}", "pl": "Twoja strefa czasowa to {zone}", "de": "Ihre Zeitzone ist {zone}"},
  'visitor.action.title': {"en":"Manage the visit","ru":"Управление визитом","cs":"Správa návštěvy", "pl": "Zarządzanie wizytą", "de": "Termin verwalten"},
  'visitor.action.confirm': {"en":"Confirm the visit","ru":"Подтвердить визит","cs":"Potvrdit návštěvu", "pl": "Potwierdź wizytę", "de": "Termin bestätigen"},
  'visitor.action.cancel': {"en":"Cancel the visit","ru":"Отменить визит","cs":"Zrušit návštěvu", "pl": "Anuluj wizytę", "de": "Termin stornieren"},
  'visitor.action.reschedule': {"en":"Change the time","ru":"Перенести","cs":"Změnit čas", "pl": "Zmień godzinę", "de": "Zeit ändern"},
  'visitor.action.confirmDone': {"en":"The visit is confirmed.","ru":"Визит подтверждён.","cs":"Návštěva je potvrzena.", "pl": "Wizyta została potwierdzona.", "de": "Der Termin wurde bestätigt."},
  'visitor.action.cancelDone': {"en":"The visit is cancelled.","ru":"Визит отменён.","cs":"Návštěva je zrušena.", "pl": "Wizyta została anulowana.", "de": "Der Termin wurde storniert."},
  'visitor.action.rescheduleDone': {"en":"The visit has a new time.","ru":"Визит перенесён.","cs":"Návštěva má nový čas.", "pl": "Wizyta ma nowy termin.", "de": "Der Termin hat eine neue Zeit."},
  'visitor.action.failed': {"en":"The change didn't go through. Please try again.","ru":"Изменение не прошло. Попробуйте ещё раз.","cs":"Změna se nepovedla. Zkuste to znovu.", "pl": "Zmiana się nie powiodła. Spróbuj ponownie.", "de": "Die Änderung hat nicht geklappt. Bitte versuchen Sie es erneut."},
  'visitor.action.slotTaken': {"en":"That time is already taken. Please choose another one.","ru":"Это время уже занято. Выберите другое.","cs":"Tento čas je už obsazený. Vyberte prosím jiný.", "pl": "Ten termin jest już zajęty. Wybierz inny.", "de": "Dieser Zeitpunkt ist bereits belegt. Bitte wählen Sie einen anderen."},
  'visitor.action.loadFailed': {"en":"We couldn't check what can be changed right now. The visit details above are still current.","ru":"Сейчас не удалось проверить, что можно изменить. Данные визита выше актуальны.","cs":"Teď se nepodařilo ověřit, co lze změnit. Údaje o návštěvě výše jsou aktuální.", "pl": "Nie udało się teraz sprawdzić, co można zmienić. Dane wizyty powyżej są aktualne.", "de": "Wir konnten derzeit nicht prüfen, was geändert werden kann. Die oben angezeigten Termindaten sind weiterhin aktuell."},
  'visitor.action.cancelTitle': {"en":"Cancel the visit?","ru":"Отменить визит?","cs":"Zrušit návštěvu?", "pl": "Anulować wizytę?", "de": "Termin stornieren?"},
  'visitor.action.cancelText': {"en":"The salon will be told right away. To come after all, you would need to book again.","ru":"Салон сразу узнает об отмене. Чтобы всё-таки прийти, нужно будет записаться заново.","cs":"Salon se to hned dozví. Pokud byste přece jen chtěli přijít, bude potřeba se objednat znovu.", "pl": "Salon zostanie o tym od razu poinformowany. Aby jednak przyjść, trzeba będzie umówić się ponownie.", "de": "Der Salon wird sofort informiert. Falls Sie doch kommen möchten, müssen Sie erneut buchen."},
  'visitor.action.keep': {"en":"Keep the visit","ru":"Оставить визит","cs":"Ponechat návštěvu", "pl": "Zachowaj wizytę", "de": "Termin behalten"},
  'visitor.action.rescheduleTitle': {"en":"New time","ru":"Новое время","cs":"Nový čas", "pl": "Nowa godzina", "de": "Neue Zeit"},
  'visitor.action.rescheduleText': {"en":"Choose the day and time in the salon's time zone ({zone}). The salon checks that the time is free.","ru":"Выберите день и время по часовому поясу салона ({zone}). Салон проверит, свободно ли это время.","cs":"Vyberte den a čas v časovém pásmu salonu ({zone}). Salon ověří, zda je čas volný.", "pl": "Wybierz dzień i godzinę w strefie czasowej salonu ({zone}). Salon sprawdzi, czy termin jest wolny.", "de": "Wählen Sie Tag und Uhrzeit in der Zeitzone des Salons ({zone}). Der Salon prüft, ob der Zeitpunkt frei ist."},
  'visitor.action.day': {"en":"Day","ru":"День","cs":"Den", "pl": "Dzień", "de": "Tag"},
  'visitor.action.time': {"en":"Time","ru":"Время","cs":"Čas", "pl": "Godzina", "de": "Uhrzeit"},
  'visitor.action.priceKept': {"en":"The price stays as it is.","ru":"Стоимость не изменится.","cs":"Cena zůstane stejná.", "pl": "Cena pozostaje bez zmian.", "de": "Der Preis bleibt unverändert."},
  'visitor.action.rescheduleSubmit': {"en":"Move the visit","ru":"Перенести визит","cs":"Přesunout návštěvu", "pl": "Przenieś wizytę", "de": "Termin verschieben"},
  'visitor.reason.unavailableSalon': {"en":"This salon doesn't take changes online. Please contact them directly.","ru":"Этот салон не принимает изменения онлайн. Свяжитесь с ним напрямую.","cs":"Tento salon nepřijímá změny online. Kontaktujte ho prosím přímo.", "pl": "Ten salon nie przyjmuje zmian online. Skontaktuj się z nim bezpośrednio.", "de": "Dieser Salon nimmt keine Änderungen online an. Bitte kontaktieren Sie ihn direkt."},
  'visitor.reason.tooLate': {"en":"It's too late to change this visit online. Please contact the salon.","ru":"Изменить этот визит онлайн уже поздно. Свяжитесь с салоном.","cs":"Na online změnu této návštěvy je už pozdě. Kontaktujte prosím salon.", "pl": "Na zmianę tej wizyty online jest już za późno. Skontaktuj się z salonem.", "de": "Für eine Online-Änderung dieses Termins ist es zu spät. Bitte kontaktieren Sie den Salon."},
  'visitor.reason.completed': {"en":"The visit is already over.","ru":"Визит уже завершён.","cs":"Návštěva už proběhla.", "pl": "Wizyta już się odbyła.", "de": "Der Termin hat bereits stattgefunden."},
  'visitor.reason.inProgress': {"en":"The visit has already started.","ru":"Визит уже начался.","cs":"Návštěva už začala.", "pl": "Wizyta już się rozpoczęła.", "de": "Der Termin hat bereits begonnen."},
  'visitor.reason.cancelled': {"en":"The visit is cancelled.","ru":"Визит отменён.","cs":"Návštěva je zrušena.", "pl": "Wizyta została anulowana.", "de": "Der Termin wurde storniert."},
  'visitor.reason.unavailable': {"en":"Online changes aren't possible for this visit. Please contact the salon.","ru":"Онлайн-изменения для этого визита недоступны. Свяжитесь с салоном.","cs":"Online změny u této návštěvy nejsou možné. Kontaktujte prosím salon.", "pl": "Zmiany online nie są możliwe dla tej wizyty. Skontaktuj się z salonem.", "de": "Für diesen Termin sind keine Online-Änderungen möglich. Bitte kontaktieren Sie den Salon."},
  'visitor.save.title': {"en":"Save to my account","ru":"Сохранить в мой кабинет","cs":"Uložit do mého účtu", "pl": "Zapisz na moim koncie", "de": "In meinem Konto speichern"},
  'visitor.save.text': {"en":"Keep this visit with all your others. You'll sign in or create a free account first.","ru":"Храните этот визит вместе с остальными. Сначала нужно войти или создать бесплатный аккаунт.","cs":"Mějte tuto návštěvu u ostatních. Nejdřív se přihlásíte nebo si vytvoříte bezplatný účet.", "pl": "Miej tę wizytę razem z pozostałymi. Najpierw zalogujesz się lub utworzysz bezpłatne konto.", "de": "Behalten Sie diesen Termin bei Ihren anderen Terminen. Zuerst melden Sie sich an oder erstellen ein kostenloses Konto."},
  'visitor.save.textSignedIn': {"en":"Add this visit to the visits in your account.","ru":"Добавьте этот визит к остальным в вашем кабинете.","cs":"Přidejte tuto návštěvu k ostatním ve svém účtu.", "pl": "Dodaj tę wizytę do wizyt na swoim koncie.", "de": "Fügen Sie diesen Termin zu den Terminen in Ihrem Konto hinzu."},
  'visitor.save.action': {"en":"Save","ru":"Сохранить","cs":"Uložit", "pl": "Zapisz", "de": "Speichern"},
  'visitor.claim.bookingTitle': {"en":"Save the booking to your account","ru":"Сохранение записи в кабинет","cs":"Uložení rezervace do účtu", "pl": "Zapisanie rezerwacji na koncie", "de": "Buchung im Konto speichern"},
  'visitor.claim.bookingText': {"en":"The booking will appear among your visits and you can manage it from there.","ru":"Запись появится среди ваших визитов, и ею можно будет управлять оттуда.","cs":"Rezervace se objeví mezi vašimi návštěvami a budete ji moci spravovat odtud.", "pl": "Rezerwacja pojawi się wśród wizyt i będzie można nią stąd zarządzać.", "de": "Die Buchung erscheint unter Ihren Terminen, und Sie können sie von dort aus verwalten."},
  'visitor.claim.inviteTitle': {"en":"Invitation from the salon","ru":"Приглашение от салона","cs":"Pozvánka od salonu", "pl": "Zaproszenie od salonu", "de": "Einladung vom Salon"},
  'visitor.claim.inviteText': {"en":"The salon invites you to see your visits with them in your account.","ru":"Салон приглашает вас видеть ваши визиты в нём в личном кабинете.","cs":"Salon vás zve, abyste viděli své návštěvy u něj ve svém účtu.", "pl": "Salon zaprasza do zobaczenia wizyt u niego na swoim koncie.", "de": "Der Salon lädt Sie ein, Ihre Termine dort in Ihrem Konto zu sehen."},
  'visitor.claim.signInFirst': {"en":"Sign in or create an account to continue.","ru":"Чтобы продолжить, войдите или создайте аккаунт.","cs":"Pro pokračování se přihlaste nebo si vytvořte účet.", "pl": "Aby kontynuować, zaloguj się lub utwórz konto.", "de": "Melden Sie sich an oder erstellen Sie ein Konto, um fortzufahren."},
  'visitor.claim.waits': {"en":"We'll remember this link on this device for a day, so you can finish signing up first.","ru":"Мы запомним эту ссылку на этом устройстве на сутки, чтобы вы успели завершить регистрацию.","cs":"Tento odkaz si na tomto zařízení zapamatujeme na den, abyste mohli nejdřív dokončit registraci.", "pl": "Zapamiętamy ten link na tym urządzeniu na jeden dzień, aby można było najpierw dokończyć rejestrację.", "de": "Wir merken uns diesen Link auf diesem Gerät für einen Tag, damit Sie zuerst die Registrierung abschließen können."},
  'visitor.claim.saving': {"en":"Saving to your account…","ru":"Сохраняем в кабинет…","cs":"Ukládáme do účtu…", "pl": "Zapisywanie na koncie…", "de": "Wird im Konto gespeichert…"},
  'visitor.claim.savedBooking': {"en":"The booking is saved to your account.","ru":"Запись сохранена в вашем кабинете.","cs":"Rezervace je uložena ve vašem účtu.", "pl": "Rezerwacja została zapisana na koncie.", "de": "Die Buchung wurde in Ihrem Konto gespeichert."},
  'visitor.claim.savedInvite': {"en":"Your visits with the salon are now in your account.","ru":"Ваши визиты в салоне теперь в кабинете.","cs":"Vaše návštěvy v salonu jsou teď ve vašem účtu.", "pl": "Wizyty w salonie są teraz na koncie.", "de": "Ihre Termine im Salon befinden sich jetzt in Ihrem Konto."},
  'visitor.claim.invalid': {"en":"The link is no longer valid. Ask the salon for a new one, or open the latest link from your email.","ru":"Ссылка больше не действует. Попросите у салона новую или откройте последнюю ссылку из письма.","cs":"Odkaz už neplatí. Požádejte salon o nový nebo otevřete nejnovější odkaz z e-mailu.", "pl": "Link jest już nieważny. Poproś salon o nowy lub otwórz najnowszy link z e-maila.", "de": "Der Link ist nicht mehr gültig. Bitten Sie den Salon um einen neuen oder öffnen Sie den neuesten Link aus Ihrer E-Mail."},
  'visitor.claim.failed': {"en":"The visit couldn't be saved. Please try again.","ru":"Не удалось сохранить визит. Попробуйте ещё раз.","cs":"Návštěvu se nepodařilo uložit. Zkuste to znovu.", "pl": "Nie udało się zapisać wizyty. Spróbuj ponownie.", "de": "Der Termin konnte nicht gespeichert werden. Bitte versuchen Sie es erneut."},
  'visitor.claim.noLinkTitle': {"en":"No link to save","ru":"Нет ссылки для сохранения","cs":"Žádný odkaz k uložení", "pl": "Brak linku do zapisania", "de": "Kein Link zum Speichern"},
  'visitor.claim.noLinkText': {"en":"Open the booking link from your email or the salon's invitation to save visits to your account.","ru":"Откройте ссылку на запись из письма или приглашение салона, чтобы сохранить визиты в кабинет.","cs":"Pro uložení návštěv otevřete odkaz na rezervaci z e-mailu nebo pozvánku salonu.", "pl": "Aby zapisać wizyty na koncie, otwórz link do rezerwacji z e-maila lub zaproszenie od salonu.", "de": "Um Termine in Ihrem Konto zu speichern, öffnen Sie den Buchungslink aus Ihrer E-Mail oder die Einladung des Salons."},
  'visitor.claim.toFeed': {"en":"Go to my visits","ru":"Перейти к моим визитам","cs":"Přejít na moje návštěvy", "pl": "Przejdź do moich wizyt", "de": "Zu meinen Terminen"},
  'visitor.profile.title': {"en":"Profile","ru":"Профиль","cs":"Profil", "pl": "Profil", "de": "Profil"},
  'visitor.profile.account': {"en":"Account","ru":"Аккаунт","cs":"Účet", "pl": "Konto", "de": "Konto"},
  'visitor.profile.emailVerified': {"en":"Email verified","ru":"Почта подтверждена","cs":"E-mail ověřen", "pl": "E-mail zweryfikowany", "de": "E-Mail bestätigt"},
  'visitor.profile.since': {"en":"Account since","ru":"Аккаунт создан","cs":"Účet od", "pl": "Konto od", "de": "Konto seit"},
  'visitor.profile.password': {"en":"Password","ru":"Пароль","cs":"Heslo", "pl": "Hasło", "de": "Passwort"},
  'visitor.profile.passwordSet': {"en":"Set","ru":"Задан","cs":"Nastaveno", "pl": "Ustawione", "de": "Festgelegt"},
  'visitor.profile.passwordNone': {"en":"Not set","ru":"Не задан","cs":"Nenastaveno", "pl": "Nieustawione", "de": "Nicht festgelegt"},
  'visitor.profile.googleOn': {"en":"Connected","ru":"Подключён","cs":"Propojeno", "pl": "Połączono", "de": "Verknüpft"},
  'visitor.profile.googleOff': {"en":"Not connected","ru":"Не подключён","cs":"Nepropojeno", "pl": "Niepołączono", "de": "Nicht verknüpft"},
  'visitor.email.title': {"en":"Change email","ru":"Смена почты","cs":"Změna e-mailu", "pl": "Zmiana adresu e-mail", "de": "E-Mail-Adresse ändern"},
  'visitor.email.text': {"en":"We'll send a link to the new address. The change takes effect once you open it.","ru":"Мы отправим ссылку на новый адрес. Почта сменится, когда вы её откроете.","cs":"Na novou adresu pošleme odkaz. Změna platí po jeho otevření.", "pl": "Wyślemy link na nowy adres. Zmiana zacznie obowiązywać po jego otwarciu.", "de": "Wir senden einen Link an die neue Adresse. Die Änderung gilt, sobald Sie ihn öffnen."},
  'visitor.email.new': {"en":"New email","ru":"Новая почта","cs":"Nový e-mail", "pl": "Nowy adres e-mail", "de": "Neue E-Mail-Adresse"},
  'visitor.email.submit': {"en":"Send the link","ru":"Отправить ссылку","cs":"Poslat odkaz", "pl": "Wyślij link", "de": "Link senden"},
  'visitor.email.same': {"en":"This is already your email.","ru":"Это и так ваша почта.","cs":"Tohle už je váš e-mail.", "pl": "To już jest Twój adres e-mail.", "de": "Das ist bereits Ihre E-Mail-Adresse."},
  'visitor.email.sent': {"en":"We've sent a link to {email}. Open it to finish the change.","ru":"Мы отправили ссылку на {email}. Откройте её, чтобы завершить смену.","cs":"Na {email} jsme poslali odkaz. Otevřete ho a změnu dokončete.", "pl": "Wysłaliśmy link na adres {email}. Otwórz go, aby dokończyć zmianę.", "de": "Wir haben einen Link an {email} gesendet. Öffnen Sie ihn, um die Änderung abzuschließen."},
  'visitor.email.confirmTitle': {"en":"Confirm the new email","ru":"Подтвердите новую почту","cs":"Potvrďte nový e-mail", "pl": "Potwierdź nowy adres e-mail", "de": "Neue E-Mail-Adresse bestätigen"},
  'visitor.email.confirmText': {"en":"Your account will use the new address for signing in and for emails.","ru":"Аккаунт будет использовать новый адрес для входа и писем.","cs":"Účet bude nový e-mail používat pro přihlášení i zprávy.", "pl": "Konto będzie używać nowego adresu do logowania i wiadomości.", "de": "Ihr Konto verwendet die neue Adresse zur Anmeldung und für E-Mails."},
  'visitor.email.confirm': {"en":"Confirm","ru":"Подтвердить","cs":"Potvrdit", "pl": "Potwierdź", "de": "Bestätigen"},
  'visitor.email.doneTitle': {"en":"Email changed","ru":"Почта изменена","cs":"E-mail byl změněn", "pl": "Adres e-mail został zmieniony", "de": "E-Mail-Adresse geändert"},
  'visitor.email.doneText': {"en":"Use the new address the next time you sign in.","ru":"При следующем входе используйте новый адрес.","cs":"Při dalším přihlášení použijte novou adresu.", "pl": "Przy kolejnym logowaniu użyj nowego adresu.", "de": "Verwenden Sie bei der nächsten Anmeldung die neue Adresse."},
  'visitor.email.invalid': {"en":"The link has expired or has already been used. Request the change again in your profile.","ru":"Ссылка устарела или уже использована. Запросите смену почты ещё раз в профиле.","cs":"Odkaz vypršel nebo už byl použit. Požádejte o změnu znovu v profilu.", "pl": "Link wygasł lub został już użyty. Poproś o zmianę ponownie w profilu.", "de": "Der Link ist abgelaufen oder wurde bereits verwendet. Fordern Sie die Änderung in Ihrem Profil erneut an."},
  'visitor.methods.title': {"en":"Sign-in methods","ru":"Способы входа","cs":"Způsoby přihlášení", "pl": "Sposoby logowania", "de": "Anmeldemethoden"},
  'visitor.methods.passwordText': {"en":"We'll email you a link to choose a new password.","ru":"Мы пришлём на почту ссылку для нового пароля.","cs":"Pošleme vám e-mailem odkaz pro nové heslo.", "pl": "Wyślemy e-mailem link do ustawienia nowego hasła.", "de": "Wir senden Ihnen per E-Mail einen Link zum Festlegen eines neuen Passworts."},
  'visitor.methods.noPasswordText': {"en":"Add a password to sign in without Google too.","ru":"Задайте пароль, чтобы входить и без Google.","cs":"Nastavte si heslo, abyste se mohli přihlásit i bez Googlu.", "pl": "Ustaw hasło, aby można było logować się także bez Google.", "de": "Legen Sie ein Passwort fest, um sich auch ohne Google anmelden zu können."},
  'visitor.methods.changePassword': {"en":"Change password","ru":"Сменить пароль","cs":"Změnit heslo", "pl": "Zmień hasło", "de": "Passwort ändern"},
  'visitor.methods.setPassword': {"en":"Set a password","ru":"Задать пароль","cs":"Nastavit heslo", "pl": "Ustaw hasło", "de": "Passwort festlegen"},
  'visitor.methods.googleText': {"en":"Sign in with your Google account instead of a password.","ru":"Входите через аккаунт Google вместо пароля.","cs":"Přihlašujte se účtem Google místo hesla.", "pl": "Loguj się kontem Google zamiast hasłem.", "de": "Melden Sie sich statt mit einem Passwort mit Ihrem Google-Konto an."},
  'visitor.methods.googleAgain': {"en":"You're signed in again. Now connect Google.","ru":"Вы снова вошли. Теперь подключите Google.","cs":"Jste znovu přihlášeni. Nyní propojte Google.", "pl": "Zalogowano ponownie. Teraz połącz Google.", "de": "Sie sind wieder angemeldet. Verknüpfen Sie jetzt Google."},
  'visitor.methods.googleLinked': {"en":"Google is connected.","ru":"Google подключён.","cs":"Google je propojen.", "pl": "Google zostało połączone.", "de": "Google ist verknüpft."},
  'visitor.delete.title': {"en": "Delete account", "ru": "Удаление аккаунта", "cs": "Smazání účtu", "pl": "Usunięcie konta", "de": "Konto löschen"},
  'visitor.delete.text': {"en": "Your Xtrix sign-in, devices and links to your salon cards are removed. Salons keep their own records of your visits; to have them erased, contact the salon.", "ru": "Удаляются вход в Xtrix, устройства и привязки к карточкам в салонах. Записи о ваших визитах остаются у салонов; чтобы их стёрли, обратитесь в салон.", "cs": "Smaže se přihlášení do Xtrix, zařízení a propojení s vašimi kartami v salonech. Záznamy o návštěvách si salony ponechávají; o jejich smazání požádejte salon.", "pl": "Usuwane są logowanie do Xtrix, urządzenia i powiązania z Twoimi kartami w salonach. Salony zachowują własne zapisy Twoich wizyt; aby je usunąć, skontaktuj się z salonem.", "de": "Ihre Xtrix-Anmeldung, Geräte und Verknüpfungen zu Ihren Salonkarten werden entfernt. Salons behalten ihre eigenen Aufzeichnungen Ihrer Besuche; für deren Löschung wenden Sie sich an den Salon."},
  'visitor.delete.button': {"en": "Delete account", "ru": "Удалить аккаунт", "cs": "Smazat účet", "pl": "Usuń konto", "de": "Konto löschen"},
  'visitor.delete.confirmTitle': {"en": "Delete your account?", "ru": "Удалить аккаунт?", "cs": "Smazat účet?", "pl": "Usunąć konto?", "de": "Konto löschen?"},
  'visitor.delete.confirmText': {"en": "This can't be undone. You will be signed out on all devices.", "ru": "Это нельзя отменить. Вы выйдете на всех устройствах.", "cs": "Tuto akci nelze vrátit. Budete odhlášeni na všech zařízeních.", "pl": "Tego nie można cofnąć. Zostaniesz wylogowany na wszystkich urządzeniach.", "de": "Das kann nicht rückgängig gemacht werden. Sie werden auf allen Geräten abgemeldet."},
  'visitor.delete.confirm': {"en": "Delete for good", "ru": "Удалить навсегда", "cs": "Smazat natrvalo", "pl": "Usuń na zawsze", "de": "Endgültig löschen"},
  'visitor.delete.done': {"en": "Your account has been deleted.", "ru": "Аккаунт удалён.", "cs": "Váš účet byl smazán.", "pl": "Twoje konto zostało usunięte.", "de": "Ihr Konto wurde gelöscht."},
  'visitor.sessions.title': {"en":"Signing out","ru":"Выход","cs":"Odhlášení", "pl": "Wylogowanie", "de": "Abmelden"},
  'visitor.sessions.signOut': {"en":"Sign out","ru":"Выйти","cs":"Odhlásit se", "pl": "Wyloguj się", "de": "Abmelden"},
  'visitor.sessions.everywhere': {"en":"Sign out everywhere","ru":"Выйти на всех устройствах","cs":"Odhlásit všude", "pl": "Wyloguj wszędzie", "de": "Überall abmelden"},
  'visitor.sessions.everywhereTitle': {"en":"Sign out on all devices?","ru":"Выйти на всех устройствах?","cs":"Odhlásit na všech zařízeních?", "pl": "Wylogować na wszystkich urządzeniach?", "de": "Auf allen Geräten abmelden?"},
  'visitor.sessions.everywhereText': {"en":"Every device signed in to this account will be signed out, this one included.","ru":"Аккаунт выйдет на всех устройствах, включая это.","cs":"Účet se odhlásí na všech zařízeních, včetně tohoto.", "pl": "Konto zostanie wylogowane na wszystkich urządzeniach, także na tym.", "de": "Das Konto wird auf allen Geräten abgemeldet, auch auf diesem."},
  'landing.nav.clientCabinet': {"en":"Client account","ru":"Кабинет клиента","cs":"Účet klienta", "pl": "Konto klienta", "de": "Kundenkonto"},
  'visits.noShow': {"en": "No-show", "ru": "Неявка", "cs": "Nedostavení", "pl": "Nieobecność", "de": "Nichterscheinen"},
  'visits.unpaid': { en: 'Not fully paid', ru: 'Оплачен не полностью', cs: 'Nezaplaceno celé', pl: 'Nie w pełni opłacone', de: 'Nicht vollständig bezahlt' },
  'visits.unconfirmed': { en: 'Planned, not confirmed by the client', ru: 'Запланирован, клиент не подтвердил', cs: 'Naplánováno, klient nepotvrdil', pl: 'Zaplanowana, klient nie potwierdził', de: 'Geplant, vom Kunden nicht bestätigt' },
  'visits.confirmedByClient': { en: 'Planned, confirmed by the client', ru: 'Запланирован, клиент подтвердил', cs: 'Naplánováno, klient potvrdil', pl: 'Zaplanowana, klient potwierdził', de: 'Geplant, vom Kunden bestätigt' },
  'visits.lateCancel': {"en": "Late cancellation", "ru": "Поздняя отмена", "cs": "Pozdní zrušení", "pl": "Późne anulowanie", "de": "Späte Stornierung"},
  'calendar.attendanceTitle': {"en": "Attendance", "ru": "Явка", "cs": "Docházka", "pl": "Obecność", "de": "Anwesenheit"},
  'calendar.markNoShow': {"en": "Client didn't come", "ru": "Клиент не пришёл", "cs": "Klient nepřišel", "pl": "Klient nie przyszedł", "de": "Kunde nicht erschienen"},
  'calendar.undoNoShow': {"en": "Undo no-show", "ru": "Снять неявку", "cs": "Zrušit nedostavení", "pl": "Cofnij nieobecność", "de": "Nichterscheinen rückgängig machen"},
  'calendar.markLateCancel': {"en": "Count as late cancellation", "ru": "Считать поздней отменой", "cs": "Počítat jako pozdní zrušení", "pl": "Zalicz jako późne anulowanie", "de": "Als späte Stornierung zählen"},
  'calendar.clearLateCancel': {"en": "Not a late cancellation", "ru": "Не считать поздней отменой", "cs": "Nepočítat jako pozdní zrušení", "pl": "Nie jest to późne anulowanie", "de": "Keine späte Stornierung"},
  'calendar.noShowHint': {"en": "You can mark a no-show once the visit has started.", "ru": "Неявку можно отметить после начала визита.", "cs": "Nedostavení lze označit po začátku návštěvy.", "pl": "Nieobecność można oznaczyć po rozpoczęciu wizyty.", "de": "Nichterscheinen kann nach Beginn des Termins markiert werden."},
  'calendar.attendanceError': {"en": "Couldn't save the attendance mark", "ru": "Не удалось сохранить отметку", "cs": "Značku docházky se nepodařilo uložit", "pl": "Nie udało się zapisać oznaczenia obecności", "de": "Die Anwesenheitsmarkierung konnte nicht gespeichert werden"},
  'clientWorkspace.noShows': {"en": "No-shows", "ru": "Неявки", "cs": "Nedostavení", "pl": "Nieobecności", "de": "Nichterscheinen"},
  'clientWorkspace.lateCancels': {"en": "Late cancellations", "ru": "Поздние отмены", "cs": "Pozdní zrušení", "pl": "Późne anulowania", "de": "Späte Stornierungen"},
  'clientWorkspace.onlineBlocked': {"en": "Online booking is blocked for this client", "ru": "Онлайн-запись для клиента закрыта", "cs": "Online rezervace je pro klienta zablokovaná", "pl": "Rezerwacja online jest zablokowana dla tego klienta", "de": "Online-Buchung ist für diesen Kunden gesperrt"},
  'clientWorkspace.onlineAllowed': {"en": "Online booking is allowed", "ru": "Онлайн-запись разрешена", "cs": "Online rezervace je povolená", "pl": "Rezerwacja online jest dozwolona", "de": "Online-Buchung ist erlaubt"},
  'clientWorkspace.blockOnline': {"en": "Block online booking", "ru": "Закрыть онлайн-запись", "cs": "Zablokovat online rezervaci", "pl": "Zablokuj rezerwację online", "de": "Online-Buchung sperren"},
  'clientWorkspace.unblockOnline': {"en": "Allow online booking", "ru": "Открыть онлайн-запись", "cs": "Povolit online rezervaci", "pl": "Zezwól na rezerwację online", "de": "Online-Buchung erlauben"},
  'clientWorkspace.ruleReached': {"en": "The salon's no-show limit is reached", "ru": "Достигнут лимит неявок салона", "cs": "Je dosažen limit nedostavení salonu", "pl": "Osiągnięto limit nieobecności salonu", "de": "Das Limit des Salons für Nichterscheinen ist erreicht"},
  'clientWorkspace.attendance': {"en": "Attendance", "ru": "Явка", "cs": "Docházka", "pl": "Obecność", "de": "Anwesenheit"},
  'clientWorkspace.blockError': {"en": "Couldn't change online booking for this client", "ru": "Не удалось изменить онлайн-запись клиента", "cs": "Online rezervaci klienta se nepodařilo změnit", "pl": "Nie udało się zmienić rezerwacji online dla tego klienta", "de": "Die Online-Buchung für diesen Kunden konnte nicht geändert werden"},
  'clientWorkspace.depositRequired': {"en": "Pays a deposit when booking online", "ru": "При онлайн-записи платит предоплату", "cs": "Při online rezervaci platí zálohu", "pl": "Przy rezerwacji online płaci zaliczkę", "de": "Zahlt bei der Online-Buchung eine Anzahlung"},
  'clientWorkspace.forgiveDeposit': {"en": "Forgive the deposit", "ru": "Простить предоплату", "cs": "Odpustit zálohu", "pl": "Odpuść zaliczkę", "de": "Anzahlung erlassen"},
  'clientWorkspace.requireDeposit': {"en": "Ask for a deposit online", "ru": "Требовать предоплату онлайн", "cs": "Požadovat zálohu online", "pl": "Wymagaj zaliczki online", "de": "Anzahlung online verlangen"},
  'clients.attendanceFilter': {"en": "Attendance", "ru": "Явка", "cs": "Docházka", "pl": "Obecność", "de": "Anwesenheit"},
  'clients.attendanceAll': {"en": "Any attendance", "ru": "Любая явка", "cs": "Jakákoli docházka", "pl": "Dowolna obecność", "de": "Jede Anwesenheit"},
  'clients.attendanceNoShow': {"en": "With no-shows", "ru": "С неявками", "cs": "S nedostavením", "pl": "Z nieobecnościami", "de": "Mit Nichterscheinen"},
  'clients.attendanceLateCancel': {"en": "With late cancellations", "ru": "С поздними отменами", "cs": "S pozdním zrušením", "pl": "Z późnymi anulowaniami", "de": "Mit späten Stornierungen"},
  'clients.attendanceBlocked': {"en": "Online booking blocked", "ru": "Онлайн-запись закрыта", "cs": "Online rezervace zablokovaná", "pl": "Rezerwacja online zablokowana", "de": "Online-Buchung gesperrt"},
  'clients.noShowBadge': {"en": "No-shows: {count}", "ru": "Неявки: {count}", "cs": "Nedostavení: {count}", "pl": "Nieobecności: {count}", "de": "Nichterscheinen: {count}"},
  'noShowRule.title': {"en": "No-shows and late cancellations", "ru": "Неявки и поздние отмены", "cs": "Nedostavení a pozdní zrušení", "pl": "Nieobecności i późne anulowania", "de": "Nichterscheinen und späte Stornierungen"},
  'noShowRule.hint': {"en": "Staff mark no-shows on the visit. Here you choose what counts as a late cancellation and what happens after repeated no-shows.", "ru": "Неявку отмечают в визите. Здесь можно указать, какая отмена считается поздней и что делать при повторных неявках.", "cs": "Nedostavení se označuje u návštěvy. Zde nastavíte, co je pozdní zrušení a co se stane při opakovaném nedostavení.", "pl": "Nieobecności oznacza się przy wizycie. Tutaj ustawisz, co jest późnym anulowaniem i co dzieje się po powtarzających się nieobecnościach.", "de": "Nichterscheinen wird am Termin markiert. Hier legen Sie fest, was als späte Stornierung gilt und was bei wiederholtem Nichterscheinen passiert."},
  'noShowRule.window': {"en": "Late cancellation, hours before", "ru": "Поздняя отмена, часов до визита", "cs": "Pozdní zrušení, hodin předem", "pl": "Późne anulowanie, godzin wcześniej", "de": "Späte Stornierung, Stunden vorher"},
  'noShowRule.windowHint': {"en": "A cancellation closer to the start counts as late. 0 turns it off.", "ru": "Отмена ближе к началу считается поздней. 0 — не учитывать.", "cs": "Zrušení blíže začátku je pozdní. 0 = nesledovat.", "pl": "Anulowanie bliżej początku wizyty jest późne. 0 = nie śledź.", "de": "Eine Stornierung kurz vor Beginn gilt als spät. 0 = deaktiviert."},
  'noShowRule.enabled': {"en": "Repeated no-shows", "ru": "Повторные неявки", "cs": "Opakované nedostavení", "pl": "Powtarzające się nieobecności", "de": "Wiederholtes Nichterscheinen"},
  'noShowRule.off': {"en": "Do nothing", "ru": "Ничего не делать", "cs": "Nic nedělat", "pl": "Nic nie rób", "de": "Nichts tun"},
  'noShowRule.on': {"en": "Apply the rule", "ru": "Применять правило", "cs": "Použít pravidlo", "pl": "Zastosuj regułę", "de": "Regel anwenden"},
  'noShowRule.threshold': {"en": "No-shows", "ru": "Неявок", "cs": "Počet nedostavení", "pl": "Liczba nieobecności", "de": "Anzahl Nichterscheinen"},
  'noShowRule.period': {"en": "Within months", "ru": "За месяцев", "cs": "Během měsíců", "pl": "W ciągu miesięcy", "de": "Innerhalb von Monaten"},
  'noShowRule.tag': {"en": "Tag for the client", "ru": "Метка клиенту", "cs": "Štítek pro klienta", "pl": "Etykieta dla klienta", "de": "Label für den Kunden"},
  'noShowRule.block': {"en": "Online booking", "ru": "Онлайн-запись", "cs": "Online rezervace", "pl": "Rezerwacja online", "de": "Online-Buchung"},
  'noShowRule.blockNo': {"en": "Keep allowed", "ru": "Оставить открытой", "cs": "Ponechat povolenou", "pl": "Pozostaw dozwoloną", "de": "Erlaubt lassen"},
  'noShowRule.blockYes': {"en": "Block for this client", "ru": "Закрыть для клиента", "cs": "Zablokovat pro klienta", "pl": "Zablokuj dla klienta", "de": "Für den Kunden sperren"},
  'noShowRule.deposit': {"en": "Deposit online", "ru": "Предоплата онлайн", "cs": "Záloha online", "pl": "Zaliczka online", "de": "Anzahlung online"},
  'noShowRule.depositNo': {"en": "Don't ask", "ru": "Не требовать", "cs": "Nepožadovat", "pl": "Nie wymagaj", "de": "Nicht verlangen"},
  'noShowRule.depositYes': {"en": "Ask this client", "ru": "Требовать с клиента", "cs": "Požadovat od klienta", "pl": "Wymagaj od klienta", "de": "Vom Kunden verlangen"},
  'noShowRule.depositPercent': {"en": "Deposit, % of the price", "ru": "Предоплата, % от цены", "cs": "Záloha, % z ceny", "pl": "Zaliczka, % ceny", "de": "Anzahlung, % des Preises"},
  'noShowRule.depositHint': {"en": "When booking online, the client pays at least this share up front; a larger salon deposit stays. Needs a connected payment account, otherwise booking goes on as before.", "ru": "При онлайн-записи клиент платит вперёд не меньше этой доли; если депозит салона больше — остаётся он. Нужен подключённый платёжный аккаунт, без него запись идёт как раньше.", "cs": "Při online rezervaci klient zaplatí předem aspoň tento podíl; vyšší záloha salonu zůstává. Potřebuje připojený platební účet, jinak rezervace probíhá jako dřív.", "pl": "Przy rezerwacji online klient płaci z góry co najmniej ten udział; wyższa zaliczka salonu zostaje. Wymaga podłączonego konta płatności, inaczej rezerwacja działa jak dotąd.", "de": "Bei der Online-Buchung zahlt der Kunde mindestens diesen Anteil im Voraus; eine höhere Salon-Anzahlung bleibt. Braucht ein verbundenes Zahlungskonto, sonst läuft die Buchung wie bisher."},
  'noShowRule.summary': {"en": "After {n} no-shows within {m} months the client gets the tag «{tag}».", "ru": "После {n} неявок за {m} мес. клиент получает метку «{tag}».", "cs": "Po {n} nedostaveních během {m} měsíců dostane klient štítek „{tag}“.", "pl": "Po {n} nieobecnościach w ciągu {m} mies. klient otrzyma etykietę „{tag}”.", "de": "Nach {n} Nichterscheinen innerhalb von {m} Monaten erhält der Kunde das Label „{tag}“."},
  'noShowRule.save': {"en": "Save", "ru": "Сохранить", "cs": "Uložit", "pl": "Zapisz", "de": "Speichern"},
  'noShowRule.saved': {"en": "Saved", "ru": "Сохранено", "cs": "Uloženo", "pl": "Zapisano", "de": "Gespeichert"},
  'noShowRule.rangeError': {"en": "Check the numbers: hours 0-336, no-shows 1-50, months 1-36, and a tag up to 40 characters.", "ru": "Проверьте числа: часы 0–336, неявки 1–50, месяцы 1–36 и метка до 40 символов.", "cs": "Zkontrolujte čísla: hodiny 0–336, nedostavení 1–50, měsíce 1–36 a štítek do 40 znaků.", "pl": "Sprawdź liczby: godziny 0–336, nieobecności 1–50, miesiące 1–36, etykieta do 40 znaków.", "de": "Prüfen Sie die Zahlen: Stunden 0–336, Nichterscheinen 1–50, Monate 1–36 und ein Label bis 40 Zeichen."},
  'visitForm.noShowWarning': {"en": "This client has {count} no-shows. Check the client card before booking.", "ru": "У клиента неявок: {count}. Проверьте карточку перед записью.", "cs": "Klient má nedostavení: {count}. Před objednáním zkontrolujte kartu.", "pl": "Ten klient ma nieobecności: {count}. Przed rezerwacją sprawdź kartę klienta.", "de": "Dieser Kunde hat {count} Nichterscheinen. Prüfen Sie vor der Buchung die Kundenkarte."},
  'visitForm.onlineBlockedWarning': {"en": "Online booking is blocked for this client because of no-shows.", "ru": "Онлайн-запись для клиента закрыта из-за неявок.", "cs": "Online rezervace je pro klienta kvůli nedostavení zablokovaná.", "pl": "Rezerwacja online jest zablokowana dla tego klienta z powodu nieobecności.", "de": "Die Online-Buchung ist für diesen Kunden wegen Nichterscheinens gesperrt."},
  'analytics.attendanceTitle': {"en": "No-shows", "ru": "Неявки", "cs": "Nedostavení", "pl": "Nieobecności", "de": "Nichterscheinen"},
  'analytics.noShowCount': {"en": "No-shows", "ru": "Неявки", "cs": "Nedostavení", "pl": "Nieobecności", "de": "Nichterscheinen"},
  'analytics.lateCancelCount': {"en": "Late cancellations", "ru": "Поздние отмены", "cs": "Pozdní zrušení", "pl": "Późne anulowania", "de": "Späte Stornierungen"},
  'analytics.noShowRate': {"en": "No-show rate", "ru": "Доля неявок", "cs": "Podíl nedostavení", "pl": "Odsetek nieobecności", "de": "Quote des Nichterscheinens"},
  'analytics.noShowRateHint': {"en": "Out of completed visits plus no-shows", "ru": "От проведённых визитов и неявок", "cs": "Z dokončených návštěv a nedostavení", "pl": "Z zakończonych wizyt i nieobecności", "de": "Bezogen auf abgeschlossene Termine plus Nichterscheinen"},
  'analytics.attendanceBySpecialist': {"en": "By specialist", "ru": "По специалистам", "cs": "Podle specialisty", "pl": "Według specjalisty", "de": "Nach Spezialist"},
  'analytics.attendanceEmpty': {"en": "No no-shows or late cancellations yet", "ru": "Неявок и поздних отмен пока нет", "cs": "Zatím žádná nedostavení ani pozdní zrušení", "pl": "Brak nieobecności i późnych anulowań", "de": "Noch kein Nichterscheinen oder späte Stornierungen"},
  'analytics.specialist': {"en": "Specialist", "ru": "Специалист", "cs": "Specialista", "pl": "Specjalista", "de": "Spezialist"},
  'audit.action.visitNoShow': {"en": "Visit marked as no-show", "ru": "Отмечена неявка", "cs": "Označeno nedostavení", "pl": "Wizytę oznaczono jako nieobecność", "de": "Termin als Nichterscheinen markiert"},
  'audit.action.visitNoShowReverted': {"en": "No-show undone", "ru": "Неявка снята", "cs": "Nedostavení zrušeno", "pl": "Nieobecność cofnięta", "de": "Nichterscheinen rückgängig gemacht"},
  'audit.action.clientNoShowRule': {"en": "No-show rule applied", "ru": "Сработало правило неявок", "cs": "Uplatněno pravidlo nedostavení", "pl": "Zastosowano regułę nieobecności", "de": "Regel für Nichterscheinen angewendet"},
  'audit.action.clientBookingBlocked': {"en": "Online booking blocked", "ru": "Онлайн-запись закрыта", "cs": "Online rezervace zablokována", "pl": "Rezerwacja online zablokowana", "de": "Online-Buchung gesperrt"},
  'audit.action.clientBookingUnblocked': {"en": "Online booking allowed again", "ru": "Онлайн-запись снова открыта", "cs": "Online rezervace znovu povolena", "pl": "Rezerwacja online ponownie dozwolona", "de": "Online-Buchung wieder erlaubt"},
  'audit.action.clientDepositRequired': {"en": "Deposit online required", "ru": "Требуется предоплата онлайн", "cs": "Vyžadována záloha online", "pl": "Wymagana zaliczka online", "de": "Anzahlung online verlangt"},
  'audit.action.clientDepositUnrequired': {"en": "Deposit online forgiven", "ru": "Предоплата онлайн снята", "cs": "Záloha online odpuštěna", "pl": "Zaliczka online zniesiona", "de": "Anzahlung online erlassen"},
  'bookingManage.status.no_show': {"en": "Missed", "ru": "Пропущен", "cs": "Zmeškáno", "pl": "Nieobecność", "de": "Nicht erschienen"},
  'audit.field.lateCancel': {"en": "Late cancellation", "ru": "Поздняя отмена", "cs": "Pozdní zrušení", "pl": "Późne anulowanie", "de": "Späte Stornierung"},
  'audit.field.noShowCount': {"en": "No-shows", "ru": "Неявок", "cs": "Počet nedostavení", "pl": "Liczba nieobecności", "de": "Anzahl Nichterscheinen"},
  'audit.field.tagAdded': {"en": "Tag added", "ru": "Метка добавлена", "cs": "Štítek přidán", "pl": "Dodano etykietę", "de": "Label hinzugefügt"},
  'audit.field.onlineBookingBlocked': {"en": "Online booking blocked", "ru": "Онлайн-запись закрыта", "cs": "Online rezervace zablokována", "pl": "Rezerwacja online zablokowana", "de": "Online-Buchung gesperrt"},
  'contacts.phones': {"en":"Phones","ru":"Телефоны","cs":"Telefony", "pl": "Telefony", "de": "Telefonnummern"},
  'contacts.emails': {"en":"Emails","ru":"Email-адреса","cs":"E-maily", "pl": "Adresy e-mail", "de": "E-Mail-Adressen"},
  'contacts.addPhone': {"en":"+ Another number","ru":"+ Ещё номер","cs":"+ Další číslo", "pl": "+ Kolejny numer", "de": "+ Weitere Nummer"},
  'contacts.addEmail': {"en":"+ Another email","ru":"+ Ещё email","cs":"+ Další e-mail", "pl": "+ Kolejny e-mail", "de": "+ Weitere E-Mail"},
  'contacts.phoneN': {"en":"Phone {n}","ru":"Телефон {n}","cs":"Telefon {n}", "pl": "Telefon {n}", "de": "Telefon {n}"},
  'contacts.emailN': {"en":"Email {n}","ru":"Email {n}","cs":"E-mail {n}", "pl": "E-mail {n}", "de": "E-Mail {n}"},
  'contacts.label': {"en":"Label, e.g. work or mum","ru":"Подпись, например «рабочий» или «мама»","cs":"Popisek, např. práce nebo máma", "pl": "Opis, np. praca lub mama", "de": "Bezeichnung, z. B. Arbeit oder Mama"},
  'contacts.primary': {"en":"Primary","ru":"Основной","cs":"Hlavní", "pl": "Główny", "de": "Haupt"},
  'contacts.notify': {"en":"Send messages here","ru":"Отправлять сообщения сюда","cs":"Posílat sem zprávy", "pl": "Wysyłaj tu wiadomości", "de": "Nachrichten hierhin senden"},
  'contacts.remove': {"en":"Remove","ru":"Удалить","cs":"Odebrat", "pl": "Usuń", "de": "Entfernen"},
  'contacts.maxPhones': {"en":"Up to 5 numbers per client","ru":"Не больше 5 номеров у клиента","cs":"Nejvýše 5 čísel na klienta", "pl": "Maksymalnie 5 numerów na klienta", "de": "Höchstens 5 Nummern pro Kunde"},
  'contacts.maxEmails': {"en":"Up to 3 emails per client","ru":"Не больше 3 email у клиента","cs":"Nejvýše 3 e-maily na klienta", "pl": "Maksymalnie 3 adresy e-mail na klienta", "de": "Höchstens 3 E-Mail-Adressen pro Kunde"},
  'contacts.duplicate': {"en":"This contact is already in the list","ru":"Этот контакт уже есть в списке","cs":"Tento kontakt už v seznamu je", "pl": "Ten kontakt jest już na liście", "de": "Dieser Kontakt ist bereits in der Liste"},
  'clientForm.createShared': {"en":"Create anyway: they share this contact","ru":"Всё равно создать: контакт общий","cs":"Přesto vytvořit: kontakt sdílejí", "pl": "Utwórz mimo to: kontakt jest wspólny", "de": "Trotzdem anlegen: Sie teilen sich diesen Kontakt"},
  'validation.code.too_many_phones': {"en":"A client can have at most 5 phone numbers","ru":"У клиента может быть не больше 5 номеров","cs":"Klient může mít nejvýše 5 telefonních čísel", "pl": "Klient może mieć maksymalnie 5 numerów telefonu", "de": "Ein Kunde kann höchstens 5 Telefonnummern haben"},
  'validation.code.too_many_emails': {"en":"A client can have at most 3 emails","ru":"У клиента может быть не больше 3 email","cs":"Klient může mít nejvýše 3 e-maily", "pl": "Klient może mieć maksymalnie 3 adresy e-mail", "de": "Ein Kunde kann höchstens 3 E-Mail-Adressen haben"},
  'validation.code.duplicate_contact': {"en":"The same contact is listed twice","ru":"Один и тот же контакт указан дважды","cs":"Stejný kontakt je uveden dvakrát", "pl": "Ten sam kontakt został podany dwa razy", "de": "Derselbe Kontakt ist doppelt aufgeführt"},
  'validation.code.multiple_primary': {"en":"Only one phone and one email can be primary","ru":"Основным может быть только один телефон и один email","cs":"Hlavní může být jen jeden telefon a jeden e-mail", "pl": "Głównym może być tylko jeden telefon i jeden e-mail", "de": "Nur eine Telefonnummer und eine E-Mail-Adresse können als Haupt festgelegt werden"},
  'validation.code.contacts_mismatch': {"en":"The main phone or email doesn't match the contacts list","ru":"Основной телефон или email не совпадает со списком контактов","cs":"Hlavní telefon nebo e-mail neodpovídá seznamu kontaktů", "pl": "Główny telefon lub e-mail nie zgadza się z listą kontaktów", "de": "Die Haupttelefonnummer oder E-Mail-Adresse stimmt nicht mit der Kontaktliste überein"},
  "channels.title": {"en": "Salon channels", "ru": "Каналы салона", "cs": "Kanály salonu", "pl": "Kanały salonu", "de": "Salon-Kanäle"},
  "channels.hint": {"en": "Messages to clients can leave from the salon's own mail server or phone number. An account is used only after its test message arrives; until then Xtrix sends as before.", "ru": "Сообщения клиентам могут уходить с почтового сервера или номера самого салона. Подключение начинает работать только после того, как дошло проверочное сообщение; до этого отправляет Xtrix, как раньше.", "cs": "Zprávy klientům mohou odcházet z vlastního poštovního serveru nebo čísla salonu. Připojení se použije až poté, co dorazí testovací zpráva; do té doby posílá Xtrix jako dosud.", "pl": "Wiadomości do klientów mogą wychodzić z własnego serwera pocztowego lub numeru salonu. Połączenie zostanie użyte dopiero po dotarciu wiadomości testowej; do tego czasu Xtrix wysyła jak dotychczas.", "de": "Nachrichten an Kunden können über den eigenen Mailserver oder die eigene Nummer des Salons versendet werden. Eine Verbindung wird erst genutzt, nachdem die Testnachricht angekommen ist; bis dahin sendet Xtrix wie bisher."},
  "channels.choose": {"en": "Channel", "ru": "Канал", "cs": "Kanál", "pl": "Kanał", "de": "Kanal"},
  "channels.choosePlaceholder": {"en": "Add a channel…", "ru": "Добавить канал…", "cs": "Přidat kanál…", "pl": "Dodaj kanał…", "de": "Kanal hinzufügen…"},
  "channels.sender": {"en": "Sender", "ru": "Отправитель", "cs": "Odesílatel", "pl": "Nadawca", "de": "Absender"},
  "channels.senderHint.email": {"en": "hello@your-salon.cz", "ru": "hello@vash-salon.cz", "cs": "hello@vas-salon.cz", "pl": "hello@twoj-salon.pl", "de": "hello@ihr-salon.de"},
  "channels.senderHint.sms": {"en": "+420 number or the registered sender name", "ru": "+420 номер или зарегистрированное имя отправителя", "cs": "+420 číslo nebo registrovaný název odesílatele", "pl": "numer +420 lub zarejestrowana nazwa nadawcy", "de": "+420-Nummer oder registrierter Absendername"},
  "channels.senderHint.whatsapp": {"en": "+420 WhatsApp number in Twilio", "ru": "+420 номер WhatsApp в Twilio", "cs": "+420 číslo WhatsApp v Twilio", "pl": "numer WhatsApp +420 w Twilio", "de": "+420-WhatsApp-Nummer in Twilio"},
  "channels.senderHint.telegram": {"en": "@your_salon_bot", "ru": "@vash_salon_bot", "cs": "@vas_salon_bot", "pl": "@twoj_salon_bot", "de": "@ihr_salon_bot"},
  "channels.channel.email": {"en": "Email", "ru": "Почта", "cs": "E-mail", "pl": "E-mail", "de": "E-Mail"},
  "channels.channel.sms": {"en": "SMS", "ru": "SMS", "cs": "SMS", "pl": "SMS", "de": "SMS"},
  "channels.channel.whatsapp": {"en": "WhatsApp", "ru": "WhatsApp", "cs": "WhatsApp", "pl": "WhatsApp", "de": "WhatsApp"},
  "channels.channel.telegram": {"en": "Telegram", "ru": "Telegram", "cs": "Telegram", "pl": "Telegram", "de": "Telegram"},
  "channels.provider.smtp": {"en": "own SMTP server", "ru": "свой SMTP-сервер", "cs": "vlastní SMTP server", "pl": "własny serwer SMTP", "de": "eigener SMTP-Server"},
  "channels.provider.twilio": {"en": "Twilio", "ru": "Twilio", "cs": "Twilio", "pl": "Twilio", "de": "Twilio"},
  "channels.provider.telegram_bot": {"en": "salon's bot", "ru": "бот салона", "cs": "bot salonu", "pl": "bot salonu", "de": "Bot des Salons"},
  "channels.field.host": {"en": "SMTP server", "ru": "SMTP-сервер", "cs": "SMTP server", "pl": "Serwer SMTP", "de": "SMTP-Server"},
  "channels.field.port": {"en": "Port", "ru": "Порт", "cs": "Port", "pl": "Port", "de": "Port"},
  "channels.field.username": {"en": "Login", "ru": "Логин", "cs": "Přihlašovací jméno", "pl": "Login", "de": "Benutzername"},
  "channels.field.password": {"en": "Password", "ru": "Пароль", "cs": "Heslo", "pl": "Hasło", "de": "Passwort"},
  "channels.field.account_sid": {"en": "Account SID", "ru": "Account SID", "cs": "Account SID", "pl": "Account SID", "de": "Account SID"},
  "channels.field.auth_token": {"en": "Auth token", "ru": "Auth token", "cs": "Auth token", "pl": "Auth token", "de": "Auth token"},
  "channels.field.bot_token": {"en": "Bot token", "ru": "Токен бота", "cs": "Token bota", "pl": "Token bota", "de": "Bot-Token"},
  "channels.keysHidden": {"en": "Keys are stored encrypted and are never shown again. To change them, save the channel anew.", "ru": "Ключи хранятся зашифрованными и больше не показываются. Чтобы поменять — сохраните канал заново.", "cs": "Klíče se ukládají šifrovaně a už se nezobrazí. Chcete-li je změnit, uložte kanál znovu.", "pl": "Klucze są przechowywane w postaci zaszyfrowanej i nie będą już wyświetlane. Aby je zmienić, zapisz kanał ponownie.", "de": "Schlüssel werden verschlüsselt gespeichert und nicht mehr angezeigt. Um sie zu ändern, speichern Sie den Kanal erneut."},
  "channels.save": {"en": "Save", "ru": "Сохранить", "cs": "Uložit", "pl": "Zapisz", "de": "Speichern"},
  "channels.saveFailed": {"en": "Could not save the channel", "ru": "Не удалось сохранить канал", "cs": "Kanál se nepodařilo uložit", "pl": "Nie udało się zapisać kanału", "de": "Der Kanal konnte nicht gespeichert werden"},
  "channels.remove": {"en": "Remove", "ru": "Удалить", "cs": "Odebrat", "pl": "Usuń", "de": "Entfernen"},
  "channels.removeFailed": {"en": "Could not remove the channel", "ru": "Не удалось удалить канал", "cs": "Kanál se nepodařilo odebrat", "pl": "Nie udało się usunąć kanału", "de": "Der Kanal konnte nicht entfernt werden"},
  "channels.status.verified": {"en": "Works", "ru": "Работает", "cs": "Funguje", "pl": "Działa", "de": "Funktioniert"},
  "channels.status.unverified": {"en": "Not checked", "ru": "Не проверен", "cs": "Neověřeno", "pl": "Niezweryfikowany", "de": "Nicht geprüft"},
  "channels.status.failed": {"en": "Error", "ru": "Ошибка", "cs": "Chyba", "pl": "Błąd", "de": "Fehler"},
  "channels.test.button": {"en": "Send a test", "ru": "Отправить проверку", "cs": "Poslat test", "pl": "Wyślij test", "de": "Test senden"},
  "channels.test.sent": {"en": "The test message went to your own email or phone. The channel is in use now.", "ru": "Проверочное сообщение ушло на вашу почту или телефон. Канал работает.", "cs": "Testovací zpráva odešla na váš e-mail nebo telefon. Kanál se teď používá.", "pl": "Wiadomość testowa trafiła na Twój e-mail lub telefon. Kanał jest teraz używany.", "de": "Die Testnachricht wurde an Ihre E-Mail-Adresse oder Ihr Telefon gesendet. Der Kanal ist jetzt aktiv."},
  "channels.test.captured": {"en": "This server keeps messages instead of sending them, so the channel stays unchecked.", "ru": "Этот сервер не отправляет сообщения, а оставляет у себя, поэтому канал остаётся непроверенным.", "cs": "Tento server zprávy neodesílá, jen je uchovává, takže kanál zůstává neověřený.", "pl": "Ten serwer zatrzymuje wiadomości zamiast je wysyłać, więc kanał pozostaje niezweryfikowany.", "de": "Dieser Server speichert Nachrichten, statt sie zu senden, daher bleibt der Kanal ungeprüft."},
  "channels.test.notSent": {"en": "The test message did not go out:", "ru": "Проверочное сообщение не ушло:", "cs": "Testovací zpráva neodešla:", "pl": "Wiadomość testowa nie wyszła:", "de": "Die Testnachricht wurde nicht gesendet:"},
  "channels.test.failed": {"en": "Could not send the test message", "ru": "Не удалось отправить проверку", "cs": "Test se nepodařilo odeslat", "pl": "Nie udało się wysłać testu", "de": "Der Test konnte nicht gesendet werden"},
  "templates.title": {"en": "Message texts", "ru": "Тексты сообщений", "cs": "Texty zpráv", "pl": "Treści wiadomości", "de": "Nachrichtentexte"},
  "templates.hint": {"en": "Write visit messages in your own words for each language. Placeholders you can use:", "ru": "Напишите сообщения о визитах своими словами для каждого языка. Можно вставлять:", "cs": "Napište zprávy o návštěvách vlastními slovy pro každý jazyk. Můžete vložit:", "pl": "Napisz wiadomości o wizytach własnymi słowami dla każdego języka. Możesz wstawić:", "de": "Verfassen Sie die Terminnachrichten in eigenen Worten für jede Sprache. Sie können einfügen:"},
  "templates.customized": {"en": "Salon text", "ru": "Текст салона", "cs": "Text salonu", "pl": "Tekst salonu", "de": "Salontext"},
  "templates.message": {"en": "Message", "ru": "Сообщение", "cs": "Zpráva", "pl": "Wiadomość", "de": "Nachricht"},
  "templates.language": {"en": "Language", "ru": "Язык", "cs": "Jazyk", "pl": "Język", "de": "Sprache"},
  "templates.subject": {"en": "Subject", "ru": "Тема", "cs": "Předmět", "pl": "Temat", "de": "Betreff"},
  "templates.body": {"en": "Text", "ru": "Текст", "cs": "Text", "pl": "Treść", "de": "Text"},
  "templates.footer": {"en": "Xtrix adds a line under every message:", "ru": "Xtrix добавляет под каждым сообщением строку:", "cs": "Xtrix přidá pod každou zprávu řádek:", "pl": "Xtrix dodaje pod każdą wiadomością wiersz:", "de": "Xtrix fügt unter jeder Nachricht eine Zeile hinzu:"},
  "templates.save": {"en": "Save text", "ru": "Сохранить текст", "cs": "Uložit text", "pl": "Zapisz tekst", "de": "Text speichern"},
  "templates.saved": {"en": "Saved. New messages use this text.", "ru": "Сохранено. Новые сообщения пойдут с этим текстом.", "cs": "Uloženo. Nové zprávy použijí tento text.", "pl": "Zapisano. Nowe wiadomości użyją tego tekstu.", "de": "Gespeichert. Neue Nachrichten verwenden diesen Text."},
  "templates.saveFailed": {"en": "Could not save the text", "ru": "Не удалось сохранить текст", "cs": "Text se nepodařilo uložit", "pl": "Nie udało się zapisać tekstu", "de": "Der Text konnte nicht gespeichert werden"},
  "templates.preview": {"en": "Preview", "ru": "Предпросмотр", "cs": "Náhled", "pl": "Podgląd", "de": "Vorschau"},
  "templates.previewFailed": {"en": "Could not build the preview", "ru": "Не удалось показать предпросмотр", "cs": "Náhled se nepodařilo zobrazit", "pl": "Nie udało się wyświetlić podglądu", "de": "Die Vorschau konnte nicht erstellt werden"},
  "templates.reset": {"en": "Back to the default", "ru": "Вернуть стандартный", "cs": "Vrátit výchozí", "pl": "Przywróć domyślny", "de": "Standard wiederherstellen"},
  "templates.resetFailed": {"en": "Could not bring the default back", "ru": "Не удалось вернуть стандартный текст", "cs": "Výchozí text se nepodařilo vrátit", "pl": "Nie udało się przywrócić tekstu domyślnego", "de": "Der Standardtext konnte nicht wiederhergestellt werden"},
  "templates.kind.booking_created": {"en": "Booking received", "ru": "Запись принята", "cs": "Rezervace přijata", "pl": "Rezerwacja przyjęta", "de": "Buchung eingegangen"},
  "templates.kind.booking_reminder": {"en": "Reminder", "ru": "Напоминание", "cs": "Připomínka", "pl": "Przypomnienie", "de": "Erinnerung"},
  "templates.kind.booking_changed": {"en": "Booking moved", "ru": "Запись перенесена", "cs": "Rezervace přesunuta", "pl": "Rezerwacja przesunięta", "de": "Buchung verschoben"},
  "templates.kind.booking_cancelled": {"en": "Booking cancelled", "ru": "Запись отменена", "cs": "Rezervace zrušena", "pl": "Rezerwacja anulowana", "de": "Buchung storniert"},
  "bookingManage.telegram.title": {"en": "Messages in Telegram", "ru": "Сообщения в Telegram", "cs": "Zprávy v Telegramu", "pl": "Wiadomości w Telegramie", "de": "Nachrichten in Telegram"},
  "bookingManage.telegram.text": {"en": "Open the salon's bot and press Start: reminders and changes to your booking will come there too.", "ru": "Откройте бота салона и нажмите «Старт»: напоминания и изменения записи будут приходить и туда.", "cs": "Otevřete bota salonu a stiskněte Start: připomínky a změny rezervace vám budou chodit i tam.", "pl": "Otwórz bota salonu i naciśnij Start: przypomnienia i zmiany rezerwacji będą przychodzić także tam.", "de": "Öffnen Sie den Bot des Salons und tippen Sie auf Start: Erinnerungen und Änderungen Ihrer Buchung kommen dann auch dort an."},
  "bookingManage.telegram.action": {"en": "Open Telegram", "ru": "Открыть Telegram", "cs": "Otevřít Telegram", "pl": "Otwórz Telegram", "de": "Telegram öffnen"},
  "bookingManage.telegram.failed": {"en": "Could not open Telegram. Try again.", "ru": "Не удалось открыть Telegram. Попробуйте ещё раз.", "cs": "Telegram se nepodařilo otevřít. Zkuste to znovu.", "pl": "Nie udało się otworzyć Telegramu. Spróbuj ponownie.", "de": "Telegram konnte nicht geöffnet werden. Bitte versuchen Sie es erneut."},
  "nav.inbox": {"en": "Inbox", "ru": "Входящие", "cs": "Doručené", "pl": "Odebrane", "de": "Posteingang"},
  "inbox.title": {"en": "Inbox", "ru": "Входящие", "cs": "Doručené", "pl": "Odebrane", "de": "Posteingang"},
  "inbox.subtitle": {"en": "What clients write to the salon's Telegram bot. Answers go out through the same bot.", "ru": "Что клиенты пишут в Telegram-бота салона. Ответы уходят через этого же бота.", "cs": "Co klienti píšou Telegram botovi salonu. Odpovědi odcházejí přes stejného bota.", "pl": "Co klienci piszą do bota Telegram salonu. Odpowiedzi wychodzą przez tego samego bota.", "de": "Was Kunden an den Telegram-Bot des Salons schreiben. Antworten gehen über denselben Bot raus."},
  "inbox.empty": {"en": "No messages yet.", "ru": "Сообщений пока нет.", "cs": "Zatím žádné zprávy.", "pl": "Brak wiadomości.", "de": "Noch keine Nachrichten."},
  "inbox.lead": {"en": "New contact", "ru": "Новый контакт", "cs": "Nový kontakt", "pl": "Nowy kontakt", "de": "Neuer Kontakt"},
  "inbox.pick": {"en": "Pick a conversation on the left.", "ru": "Выберите разговор слева.", "cs": "Vyberte konverzaci vlevo.", "pl": "Wybierz rozmowę po lewej.", "de": "Wählen Sie links eine Unterhaltung aus."},
  "inbox.answer": {"en": "Answer", "ru": "Ответ", "cs": "Odpověď", "pl": "Odpowiedź", "de": "Antwort"},
  "inbox.send": {"en": "Send", "ru": "Отправить", "cs": "Odeslat", "pl": "Wyślij", "de": "Senden"},
  "inbox.notSent": {"en": "The answer did not go out:", "ru": "Ответ не ушёл:", "cs": "Odpověď neodešla:", "pl": "Odpowiedź nie wyszła:", "de": "Die Antwort wurde nicht gesendet:"},
  "inbox.notSentShort": {"en": "not sent", "ru": "не отправлено", "cs": "neodesláno", "pl": "nie wysłano", "de": "nicht gesendet"},
  "inbox.sendFailed": {"en": "Could not send the answer", "ru": "Не удалось отправить ответ", "cs": "Odpověď se nepodařilo odeslat", "pl": "Nie udało się wysłać odpowiedzi", "de": "Die Antwort konnte nicht gesendet werden"},
  "inbox.findClient": {"en": "Find the client", "ru": "Найти клиента", "cs": "Najít klienta", "pl": "Znajdź klienta", "de": "Kunden suchen"},
  "inbox.attachFailed": {"en": "Could not attach the conversation", "ru": "Не удалось привязать разговор", "cs": "Konverzaci se nepodařilo přiřadit", "pl": "Nie udało się przypisać rozmowy", "de": "Die Unterhaltung konnte nicht zugeordnet werden"},
  "channels.provider.bulkgate": {"en": "BulkGate", "ru": "BulkGate", "cs": "BulkGate", "pl": "BulkGate", "de": "BulkGate"},
  "channels.field.application_id": {"en": "Application ID", "ru": "Application ID", "cs": "Application ID", "pl": "Application ID", "de": "Application ID"},
  "channels.field.application_token": {"en": "Application token", "ru": "Application token", "cs": "Application token", "pl": "Application token", "de": "Application token"},
  "channels.reportUrl": {"en": "Address for delivery reports", "ru": "Адрес для отчётов о доставке", "cs": "Adresa pro doručenky", "pl": "Adres raportów doręczenia", "de": "Adresse für Zustellberichte"},
  "business.resources.title": {"en": "Rooms and equipment", "ru": "Кабинеты и оборудование", "cs": "Místnosti a vybavení", "pl": "Pokoje i sprzęt", "de": "Räume und Geräte"},
  "business.resources.hint": {"en": "A service linked here takes one unit for its time, so no more visits run at once than you have.", "ru": "Услуга, привязанная здесь, занимает одну штуку на своё время, поэтому одновременно идёт не больше визитов, чем у вас штук.", "cs": "Služba propojená zde zabere na svou dobu jeden kus, takže najednou neběží víc návštěv, než kolik kusů máte.", "pl": "Usługa powiązana tutaj zajmuje jedną sztukę na swój czas, więc jednocześnie nie odbywa się więcej wizyt, niż masz sztuk.", "de": "Eine hier verknüpfte Leistung belegt für ihre Dauer ein Stück, daher laufen nie mehr Termine gleichzeitig, als Sie Stück haben."},
  "business.resources.empty": {"en": "No rooms or equipment yet.", "ru": "Кабинетов и оборудования пока нет.", "cs": "Zatím žádné místnosti ani vybavení.", "pl": "Brak pokoi i sprzętu.", "de": "Noch keine Räume oder Geräte."},
  "business.resources.name": {"en": "Resource name", "ru": "Название ресурса", "cs": "Název zdroje", "pl": "Nazwa zasobu", "de": "Name der Ressource"},
  "business.resources.quantity": {"en": "How many", "ru": "Сколько штук", "cs": "Kolik kusů", "pl": "Ile sztuk", "de": "Wie viele"},
  "business.resources.add": {"en": "Add resource", "ru": "Добавить ресурс", "cs": "Přidat zdroj", "pl": "Dodaj zasób", "de": "Ressource hinzufügen"},
  "business.resources.newResource": {"en": "New resource", "ru": "Новый ресурс", "cs": "Nový zdroj", "pl": "Nowy zasób", "de": "Neue Ressource"},
  "business.resources.services": {"en": "Services that use it", "ru": "Какие услуги его занимают", "cs": "Služby, které ho používají", "pl": "Usługi, które go używają", "de": "Leistungen, die sie nutzen"},
  "business.resources.remove": {"en": "Remove {name}", "ru": "Удалить {name}", "cs": "Odebrat {name}", "pl": "Usuń {name}", "de": "{name} entfernen"},
  "business.resources.confirmRemove": {"en": "Remove {name}? It will stop limiting visits; booked visits stay.", "ru": "Удалить {name}? Он перестанет ограничивать визиты; записанные останутся.", "cs": "Odebrat {name}? Přestane omezovat návštěvy; objednané zůstanou.", "pl": "Usunąć {name}? Przestanie ograniczać wizyty; zapisane zostaną.", "de": "{name} entfernen? Sie begrenzt dann keine Termine mehr; gebuchte bleiben."},
  "business.resources.failed": {"en": "Could not save the resource", "ru": "Не удалось сохранить ресурс", "cs": "Zdroj se nepodařilo uložit", "pl": "Nie udało się zapisać zasobu", "de": "Die Ressource konnte nicht gespeichert werden"},
  "business.clientFields.title": {"en": "Client fields", "ru": "Поля клиента", "cs": "Pole klienta", "pl": "Pola klienta", "de": "Kundenfelder"},
  "business.clientFields.hint": {"en": "Your own fields in the client card: allergies, skin type, preferences.", "ru": "Свои поля в карточке клиента: аллергии, тип кожи, предпочтения.", "cs": "Vlastní pole v kartě klienta: alergie, typ pleti, preference.", "pl": "Własne pola w karcie klienta: alergie, typ skóry, preferencje.", "de": "Eigene Felder in der Kundenkarte: Allergien, Hauttyp, Vorlieben."},
  "business.clientFields.empty": {"en": "No fields yet.", "ru": "Полей пока нет.", "cs": "Zatím žádná pole.", "pl": "Nie ma jeszcze pól.", "de": "Noch keine Felder."},
  "business.clientFields.name": {"en": "Field name", "ru": "Название поля", "cs": "Název pole", "pl": "Nazwa pola", "de": "Feldname"},
  "business.clientFields.type": {"en": "Type", "ru": "Тип", "cs": "Typ", "pl": "Typ", "de": "Typ"},
  "business.clientFields.choices": {"en": "Choices, one per line", "ru": "Варианты, по одному в строке", "cs": "Možnosti, každá na samostatném řádku", "pl": "Opcje, każda w osobnej linii", "de": "Auswahlmöglichkeiten, eine pro Zeile"},
  "business.clientFields.required": {"en": "Required", "ru": "Обязательное", "cs": "Povinné", "pl": "Wymagane", "de": "Pflichtfeld"},
  "business.clientFields.requiredBadge": {"en": "required", "ru": "обязательное", "cs": "povinné", "pl": "wymagane", "de": "Pflicht"},
  "business.clientFields.add": {"en": "Add field", "ru": "Добавить поле", "cs": "Přidat pole", "pl": "Dodaj pole", "de": "Feld hinzufügen"},
  "business.clientFields.remove": {"en": "Remove {label}", "ru": "Удалить {label}", "cs": "Odebrat {label}", "pl": "Usuń {label}", "de": "{label} entfernen"},
  "business.clientFields.confirmRemove": {"en": "Remove the field \"{label}\"? It disappears from client cards.", "ru": "Удалить поле «{label}»? Оно пропадёт из карточек клиентов.", "cs": "Odebrat pole „{label}“? Zmizí z karet klientů.", "pl": "Usunąć pole „{label}”? Zniknie z kart klientów.", "de": "Feld „{label}“ entfernen? Es verschwindet aus den Kundenkarten."},
  "business.clientFields.failed": {"en": "Could not save the field", "ru": "Не удалось сохранить поле", "cs": "Pole se nepodařilo uložit", "pl": "Nie udało się zapisać pola", "de": "Das Feld konnte nicht gespeichert werden"},
  "business.clientFields.inBooking": {"en": "Ask in online booking", "ru": "Спрашивать в онлайн-записи", "cs": "Ptát se v online rezervaci", "pl": "Pytaj w rezerwacji online", "de": "Bei der Online-Buchung abfragen"},
  "business.clientFields.inVisit": {"en": "Show in the visit", "ru": "Показывать в записи", "cs": "Zobrazit u návštěvy", "pl": "Pokazuj przy wizycie", "de": "Beim Termin anzeigen"},
  "business.clientFields.visibleTo": {"en": "Visible to: {roles}", "ru": "Видят: {roles}", "cs": "Vidí: {roles}", "pl": "Widzą: {roles}", "de": "Sichtbar für: {roles}"},
  "business.clientFields.everyone": {"en": "everyone", "ru": "все", "cs": "všichni", "pl": "wszyscy", "de": "alle"},
  "business.clientFields.roleSees": {"en": "{role} sees {label}", "ru": "{role} видит «{label}»", "cs": "{role} vidí {label}", "pl": "{role} widzi {label}", "de": "{role} sieht {label}"},
  "business.clientFields.newFieldRoles": {"en": "Who sees the new field", "ru": "Кто видит новое поле", "cs": "Kdo vidí nové pole", "pl": "Kto widzi nowe pole", "de": "Wer das neue Feld sieht"},
  "business.clientFields.rolesHint": {"en": "No role ticked: everyone in the salon sees the field. The owner always sees it.", "ru": "Роли не отмечены — поле видят все в салоне. Владелец видит всегда.", "cs": "Bez zaškrtnuté role pole vidí všichni v salonu. Majitel ho vidí vždy.", "pl": "Bez zaznaczonej roli pole widzą wszyscy w salonie. Właściciel widzi je zawsze.", "de": "Ohne angehakte Rolle sehen alle im Salon das Feld. Der Inhaber sieht es immer."},
  "business.clientFields.inBookingOf": {"en": "Ask {label} in online booking", "ru": "Спрашивать «{label}» в онлайн-записи", "cs": "Ptát se na „{label}“ v online rezervaci", "pl": "Pytaj o „{label}” w rezerwacji online", "de": "„{label}“ bei der Online-Buchung abfragen"},
  "business.clientFields.inVisitOf": {"en": "Show {label} in the visit", "ru": "Показывать «{label}» в записи", "cs": "Zobrazit „{label}“ u návštěvy", "pl": "Pokazuj „{label}” przy wizycie", "de": "„{label}“ beim Termin anzeigen"},
  "booking.fieldRequired": {"en": "Fill in this field", "ru": "Заполните это поле", "cs": "Vyplňte toto pole", "pl": "Wypełnij to pole", "de": "Bitte füllen Sie dieses Feld aus"},
  "business.clientFields.kind.text": {"en": "Text", "ru": "Текст", "cs": "Textové pole", "pl": "Tekst", "de": "Text"},
  "business.clientFields.kind.number": {"en": "Number", "ru": "Число", "cs": "Číslo", "pl": "Liczba", "de": "Zahl"},
  "business.clientFields.kind.select": {"en": "List", "ru": "Список", "cs": "Seznam", "pl": "Lista", "de": "Liste"},
  "business.clientFields.kind.multiselect": {"en": "Several from a list", "ru": "Несколько из списка", "cs": "Více ze seznamu", "pl": "Kilka z listy", "de": "Mehrere aus einer Liste"},
  "business.clientFields.kind.date": {"en": "Date", "ru": "Дата", "cs": "Datum", "pl": "Data", "de": "Datum"},
  "business.clientFields.kind.datetime": {"en": "Date and time", "ru": "Дата и время", "cs": "Datum a čas", "pl": "Data i godzina", "de": "Datum und Uhrzeit"},
  "business.clientFields.kind.checkbox": {"en": "Yes or no", "ru": "Да или нет", "cs": "Ano nebo ne", "pl": "Tak lub nie", "de": "Ja oder nein"},
  "business.clientFields.kind.file": {"en": "File", "ru": "Файл", "cs": "Soubor", "pl": "Plik", "de": "Datei"},
  "business.clientFields.fileNoBooking": {"en": "A file is not asked in online booking", "ru": "Файл в онлайн-записи не спрашивается", "cs": "Soubor se v online rezervaci nevyplňuje", "pl": "Pliku nie ma w rezerwacji online", "de": "Eine Datei wird bei der Online-Buchung nicht abgefragt"},
  "clientFields.fileUpload": {"en": "Upload file", "ru": "Загрузить файл", "cs": "Nahrát soubor", "pl": "Prześlij plik", "de": "Datei hochladen"},
  "clientFields.fileReplace": {"en": "Replace", "ru": "Заменить", "cs": "Nahradit", "pl": "Zastąp", "de": "Ersetzen"},
  "clientFields.fileDownload": {"en": "Download", "ru": "Скачать", "cs": "Stáhnout", "pl": "Pobierz", "de": "Herunterladen"},
  "clientFields.fileRemove": {"en": "Remove file", "ru": "Убрать файл", "cs": "Odebrat soubor", "pl": "Usuń plik", "de": "Datei entfernen"},
  "clientFields.fileRemoveConfirm": {"en": "Remove the file “{name}”? It cannot be restored.", "ru": "Убрать файл «{name}»? Восстановить его будет нельзя.", "cs": "Odebrat soubor „{name}“? Nepůjde obnovit.", "pl": "Usunąć plik „{name}”? Nie da się go przywrócić.", "de": "Datei „{name}“ entfernen? Sie kann nicht wiederhergestellt werden."},
  "clientFields.fileNone": {"en": "No file", "ru": "Файла нет", "cs": "Bez souboru", "pl": "Brak pliku", "de": "Keine Datei"},
  "clientFields.fileHint": {"en": "JPEG, PNG, WebP or PDF, up to 10 MB", "ru": "JPEG, PNG, WebP или PDF, до 10 МБ", "cs": "JPEG, PNG, WebP nebo PDF, do 10 MB", "pl": "JPEG, PNG, WebP lub PDF, do 10 MB", "de": "JPEG, PNG, WebP oder PDF, bis 10 MB"},
  "clientFields.fileTooLarge": {"en": "The file is larger than 10 MB", "ru": "Файл больше 10 МБ", "cs": "Soubor je větší než 10 MB", "pl": "Plik jest większy niż 10 MB", "de": "Die Datei ist größer als 10 MB"},
  "clientFields.title": {"en": "Salon fields", "ru": "Поля салона", "cs": "Pole salonu", "pl": "Pola salonu", "de": "Salonfelder"},
  "clientFields.save": {"en": "Save fields", "ru": "Сохранить поля", "cs": "Uložit pole", "pl": "Zapisz pola", "de": "Felder speichern"},
  "clientFields.saved": {"en": "Saved", "ru": "Сохранено", "cs": "Uloženo", "pl": "Zapisano", "de": "Gespeichert"},
  "clientFields.error": {"en": "Could not save the fields", "ru": "Не удалось сохранить поля", "cs": "Pole se nepodařilo uložit", "pl": "Nie udało się zapisać pól", "de": "Die Felder konnten nicht gespeichert werden"},
  "clients.fieldFilter": {"en": "Salon field", "ru": "Поле салона", "cs": "Pole salonu", "pl": "Pole salonu", "de": "Salonfeld"},
  "clients.fieldFilterAll": {"en": "Any salon field", "ru": "Любое поле салона", "cs": "Libovolné pole salonu", "pl": "Dowolne pole salonu", "de": "Beliebiges Salonfeld"},
  "clients.fieldValue": {"en": "Value", "ru": "Значение", "cs": "Hodnota", "pl": "Wartość", "de": "Wert"},
  "clients.fieldFilled": {"en": "Filled in", "ru": "Заполнено", "cs": "Vyplněno", "pl": "Wypełnione", "de": "Ausgefüllt"},
  "clients.fieldYes": {"en": "Yes", "ru": "Да", "cs": "Ano", "pl": "Tak", "de": "Ja"},
  "clients.fieldNo": {"en": "No", "ru": "Нет", "cs": "Ne", "pl": "Nie", "de": "Nein"},
  "importWizard.salonFields": {"en": "Salon fields", "ru": "Поля салона", "cs": "Pole salonu", "pl": "Pola salonu", "de": "Salonfelder"},
  "inbox.aiTitle": {"en": "AI administrator", "ru": "ИИ-администратор", "cs": "AI administrátor", "pl": "Administrator AI", "de": "KI-Administrator"},
  "inbox.aiModeSuggest": {"en": "Suggests answers", "ru": "Предлагает ответы", "cs": "Navrhuje odpovědi", "pl": "Proponuje odpowiedzi", "de": "Schlägt Antworten vor"},
  "inbox.aiModeSuggestHint": {"en": "The AI writes an answer, a colleague sends it as it is or edited.", "ru": "ИИ пишет ответ, сотрудник отправляет его как есть или поправив.", "cs": "AI napíše odpověď, kolega ji odešle tak, jak je, nebo upravenou.", "pl": "AI pisze odpowiedź, a pracownik wysyła ją bez zmian albo po poprawkach.", "de": "Die KI schreibt eine Antwort, ein Kollege sendet sie unverändert oder bearbeitet."},
  "inbox.aiModeAuto": {"en": "Answers by itself", "ru": "Отвечает сам", "cs": "Odpovídá sám", "pl": "Odpowiada sam", "de": "Antwortet selbst"},
  "inbox.aiModeAutoHint": {"en": "The AI answers clients and books visits after the client says yes. Answer in the chat yourself and it stops in that conversation.", "ru": "ИИ отвечает клиентам и записывает после согласия клиента. Ответите в чате сами — в этом разговоре он замолкает.", "cs": "AI odpovídá klientům a po jejich souhlasu je objedná. Když v chatu odpovíte sami, v této konverzaci se odmlčí.", "pl": "AI odpowiada klientom i zapisuje ich na wizytę, gdy klient się zgodzi. Gdy sam odpowiesz na czacie, w tej rozmowie AI milknie.", "de": "Die KI antwortet Kunden und bucht Termine, sobald der Kunde zustimmt. Antworten Sie selbst im Chat, schweigt sie in diesem Gespräch."},
  "inbox.aiModeFailed": {"en": "Could not change the AI mode", "ru": "Не удалось сменить режим ИИ", "cs": "Režim AI se nepodařilo změnit", "pl": "Nie udało się zmienić trybu AI", "de": "Der KI-Modus konnte nicht geändert werden"},
  "inbox.aiSuggestion": {"en": "AI suggestion", "ru": "Предложение ИИ", "cs": "Návrh AI", "pl": "Propozycja AI", "de": "KI-Vorschlag"},
  "inbox.aiSend": {"en": "Send suggestion", "ru": "Отправить предложение", "cs": "Odeslat návrh", "pl": "Wyślij propozycję", "de": "Vorschlag senden"},
  "inbox.aiEdit": {"en": "Edit suggestion", "ru": "Поправить предложение", "cs": "Upravit návrh", "pl": "Popraw propozycję", "de": "Vorschlag bearbeiten"},
  "inbox.aiEditCancel": {"en": "Cancel editing", "ru": "Отменить правку", "cs": "Zrušit úpravu", "pl": "Anuluj poprawki", "de": "Bearbeitung abbrechen"},
  "inbox.aiTakeOver": {"en": "Take over from the AI", "ru": "Забрать у ИИ", "cs": "Převzít od AI", "pl": "Przejmij od AI", "de": "Von der KI übernehmen"},
  "inbox.aiGiveBack": {"en": "Give back to the AI", "ru": "Вернуть ИИ", "cs": "Vrátit AI", "pl": "Oddaj AI", "de": "An die KI zurückgeben"},
  "inbox.aiPaused": {"en": "The AI does not answer in this conversation: a colleague is on it.", "ru": "ИИ в этом разговоре не отвечает: ведёт сотрудник.", "cs": "AI v této konverzaci neodpovídá: vede ji kolega.", "pl": "AI nie odpowiada w tej rozmowie: prowadzi ją pracownik.", "de": "Die KI antwortet in diesem Gespräch nicht: Ein Kollege führt es."},
  "inbox.aiPauseFailed": {"en": "Could not change who answers this conversation", "ru": "Не удалось сменить, кто ведёт разговор", "cs": "Nepodařilo se změnit, kdo konverzaci vede", "pl": "Nie udało się zmienić, kto prowadzi rozmowę", "de": "Es konnte nicht geändert werden, wer das Gespräch führt"},
  "channels.webhookUrl": {"en": "Address for incoming messages and statuses (Twilio: “When a message comes in”)", "ru": "Адрес для входящих и статусов (Twilio: «When a message comes in»)", "cs": "Adresa pro příchozí zprávy a stavy (Twilio: „When a message comes in“)", "pl": "Adres dla wiadomości przychodzących i statusów (Twilio: „When a message comes in”)", "de": "Adresse für eingehende Nachrichten und Status (Twilio: „When a message comes in“)"},
  "channels.channel.tg_business": {"en": "Telegram (own account)", "ru": "Telegram (личный аккаунт)", "cs": "Telegram (vlastní účet)", "pl": "Telegram (własne konto)", "de": "Telegram (eigenes Konto)"},
  "channels.business.howTo": {"en": "To answer from your own Telegram account: Telegram → Settings → Telegram Business → Chatbots → add this bot, then press “Send a test” once here. The connection then appears here for approval.", "ru": "Чтобы отвечать из своего аккаунта Telegram: Telegram → Настройки → Telegram для бизнеса → Чат-боты → добавьте этого бота, затем один раз нажмите здесь «Отправить проверку». Подключение появится здесь для подтверждения.", "cs": "Chcete-li odpovídat ze svého účtu Telegram: Telegram → Nastavení → Telegram Business → Chatboti → přidejte tohoto bota a pak zde jednou stiskněte „Poslat test“. Připojení se pak zobrazí zde ke schválení.", "pl": "Aby odpowiadać z własnego konta Telegram: Telegram → Ustawienia → Telegram Business → Chatboty → dodaj tego bota, a potem raz naciśnij tu „Wyślij test”. Połączenie pojawi się tu do zatwierdzenia.", "de": "Um aus Ihrem eigenen Telegram-Konto zu antworten: Telegram → Einstellungen → Telegram Business → Chatbots → diesen Bot hinzufügen und hier einmal auf „Test senden“ drücken. Die Verbindung erscheint dann hier zur Bestätigung."},
  "channels.business.pending": {"en": "{who} connected the bot to their Telegram account. Accept only if it is your account: messages to it will come to the inbox.", "ru": "{who} подключил(а) бота к своему аккаунту Telegram. Подтвердите, только если это ваш аккаунт: сообщения ему будут приходить во «Входящие».", "cs": "{who} připojil(a) bota ke svému účtu Telegram. Schvalte jen tehdy, je-li to váš účet: zprávy na něj budou chodit do Doručených.", "pl": "{who} połączył(a) bota ze swoim kontem Telegram. Zatwierdź tylko, jeśli to twoje konto: wiadomości do niego będą trafiać do skrzynki.", "de": "{who} hat den Bot mit dem eigenen Telegram-Konto verbunden. Bestätigen Sie nur, wenn es Ihr Konto ist: Nachrichten daran landen im Posteingang."},
  "channels.business.active": {"en": "Messages to {who} come to the inbox; answers go out from that account.", "ru": "Сообщения для {who} приходят во «Входящие», ответы уходят от этого аккаунта.", "cs": "Zprávy pro {who} chodí do Doručených, odpovědi odcházejí z tohoto účtu.", "pl": "Wiadomości do {who} trafiają do skrzynki, odpowiedzi wychodzą z tego konta.", "de": "Nachrichten an {who} landen im Posteingang, Antworten gehen von diesem Konto aus."},
  "channels.business.cannotReply": {"en": "In Telegram's Business settings allow the bot to reply, otherwise answers can't go out.", "ru": "В настройках Telegram для бизнеса разрешите боту отвечать, иначе ответы не уйдут.", "cs": "V nastavení Telegram Business povolte botovi odpovídat, jinak odpovědi neodejdou.", "pl": "W ustawieniach Telegram Business pozwól botowi odpowiadać, inaczej odpowiedzi nie wyjdą.", "de": "Erlauben Sie dem Bot in den Telegram-Business-Einstellungen zu antworten, sonst gehen keine Antworten raus."},
  "channels.business.accept": {"en": "Accept", "ru": "Подтвердить", "cs": "Schválit", "pl": "Zatwierdź", "de": "Bestätigen"},
  "channels.business.reject": {"en": "Reject", "ru": "Отклонить", "cs": "Odmítnout", "pl": "Odrzuć", "de": "Ablehnen"},
  "channels.business.disconnect": {"en": "Disconnect personal account", "ru": "Отключить личный аккаунт", "cs": "Odpojit vlastní účet", "pl": "Odłącz własne konto", "de": "Eigenes Konto trennen"},
  "channels.business.failed": {"en": "Could not change the Telegram connection", "ru": "Не удалось изменить подключение Telegram", "cs": "Připojení Telegramu se nepodařilo změnit", "pl": "Nie udało się zmienić połączenia Telegram", "de": "Die Telegram-Verbindung konnte nicht geändert werden"},
  "inbox.tgBusinessWindowClosed": {"en": "Not sent: Telegram lets the bot answer for your account only within 24 hours of the client's last message. Answer from the Telegram app.", "ru": "Не отправлено: Telegram разрешает боту отвечать от вашего аккаунта только в течение 24 часов после последнего сообщения клиента. Ответьте из приложения Telegram.", "cs": "Neodesláno: Telegram dovolí botovi odpovídat za váš účet jen do 24 hodin od poslední zprávy klienta. Odpovězte z aplikace Telegram.", "pl": "Nie wysłano: Telegram pozwala botowi odpowiadać za twoje konto tylko w ciągu 24 godzin od ostatniej wiadomości klienta. Odpowiedz z aplikacji Telegram.", "de": "Nicht gesendet: Telegram erlaubt dem Bot, nur innerhalb von 24 Stunden nach der letzten Nachricht des Kunden für Ihr Konto zu antworten. Antworten Sie in der Telegram-App."},
  "channels.channel.instagram": {"en": "Instagram Direct", "ru": "Instagram Direct", "cs": "Instagram Direct", "pl": "Instagram Direct", "de": "Instagram Direct"},
  "channels.provider.meta_instagram": {"en": "salon's Meta app", "ru": "приложение Meta салона", "cs": "aplikace Meta salonu", "pl": "aplikacja Meta salonu", "de": "Meta-App des Salons"},
  "channels.senderHint.instagram": {"en": "Instagram account ID (digits), e.g. 17841400000000000", "ru": "ID аккаунта Instagram (цифры), напр. 17841400000000000", "cs": "ID účtu Instagram (číslice), např. 17841400000000000", "pl": "ID konta Instagram (cyfry), np. 17841400000000000", "de": "Instagram-Konto-ID (Ziffern), z. B. 17841400000000000"},
  "channels.field.access_token": {"en": "Instagram access token", "ru": "Токен доступа Instagram", "cs": "Přístupový token Instagramu", "pl": "Token dostępu Instagrama", "de": "Instagram-Zugriffstoken"},
  "channels.field.app_secret": {"en": "App secret (Meta app)", "ru": "Секрет приложения (Meta)", "cs": "Tajný klíč aplikace (Meta)", "pl": "Klucz tajny aplikacji (Meta)", "de": "App-Geheimnis (Meta-App)"},
  "channels.instagramWebhookUrl": {"en": "Callback URL for the Meta app's webhooks (subscribe to “messages”)", "ru": "Callback URL для вебхуков приложения Meta (подписка на «messages»)", "cs": "Callback URL pro webhooky aplikace Meta (odběr „messages“)", "pl": "Callback URL dla webhooków aplikacji Meta (subskrypcja „messages”)", "de": "Callback-URL für die Webhooks der Meta-App (Abo „messages“)"},
  "channels.verifyToken": {"en": "Verify token (paste next to the address in the Meta app)", "ru": "Verify token (вставьте рядом с адресом в приложении Meta)", "cs": "Verify token (vložte vedle adresy v aplikaci Meta)", "pl": "Verify token (wklej obok adresu w aplikacji Meta)", "de": "Verify-Token (neben der Adresse in der Meta-App einfügen)"},
  "inbox.instagramWindowClosed": {"en": "Not sent: Instagram accepts an answer only within 24 hours of the client's last message. Wait until they write again.", "ru": "Не отправлено: Instagram принимает ответ только в течение 24 часов после последнего сообщения клиента. Дождитесь, пока он напишет снова.", "cs": "Neodesláno: Instagram přijme odpověď jen do 24 hodin od poslední zprávy klienta. Počkejte, až znovu napíše.", "pl": "Nie wysłano: Instagram przyjmuje odpowiedź tylko w ciągu 24 godzin od ostatniej wiadomości klienta. Poczekaj, aż napisze ponownie.", "de": "Nicht gesendet: Instagram nimmt eine Antwort nur innerhalb von 24 Stunden nach der letzten Nachricht des Kunden an. Warten Sie, bis er erneut schreibt."},
  "channels.provider.gmail": {"en": "Gmail (app password)", "ru": "Gmail (пароль приложения)", "cs": "Gmail (heslo aplikace)", "pl": "Gmail (hasło aplikacji)", "de": "Gmail (App-Passwort)"},
  "channels.field.gmailAppPassword": {"en": "Google app password", "ru": "Пароль приложения Google", "cs": "Heslo aplikace Google", "pl": "Hasło aplikacji Google", "de": "Google-App-Passwort"},
  "channels.gmailHint": {"en": "Sender is the salon's Gmail address. In the Google account turn on 2-Step Verification, create an app password at myaccount.google.com/apppasswords and paste its 16 characters. Your usual Google password does not work here.", "ru": "Отправитель — адрес Gmail салона. В аккаунте Google включите двухэтапную проверку, создайте пароль приложения на myaccount.google.com/apppasswords и вставьте его 16 символов. Обычный пароль Google здесь не подойдёт.", "cs": "Odesílatel je adresa Gmailu salonu. V účtu Google zapněte dvoufázové ověření, vytvořte heslo aplikace na myaccount.google.com/apppasswords a vložte jeho 16 znaků. Běžné heslo Google zde nefunguje.", "pl": "Nadawca to adres Gmail salonu. Na koncie Google włącz weryfikację dwuetapową, utwórz hasło aplikacji na myaccount.google.com/apppasswords i wklej jego 16 znaków. Zwykłe hasło Google tu nie zadziała.", "de": "Absender ist die Gmail-Adresse des Salons. Aktivieren Sie im Google-Konto die Bestätigung in zwei Schritten, erstellen Sie unter myaccount.google.com/apppasswords ein App-Passwort und fügen Sie seine 16 Zeichen ein. Ihr normales Google-Passwort funktioniert hier nicht."},
  "channels.whatsapp.title": {"en": "WhatsApp templates", "ru": "Шаблоны WhatsApp", "cs": "Šablony WhatsApp", "pl": "Szablony WhatsApp", "de": "WhatsApp-Vorlagen"},
  "channels.whatsapp.hint": {"en": "More than 24 hours after the client's last message WhatsApp takes only approved templates. Approve them in Twilio and put each one's ContentSid here, with the values for {{1}}, {{2}}… in order: name, when, service, team, link. A notification without a template is not sent to WhatsApp.", "ru": "Через 24 часа после последнего сообщения клиента WhatsApp принимает только одобренные шаблоны. Одобрите их в Twilio и укажите здесь ContentSid каждого и значения для {{1}}, {{2}}… по порядку: name, when, service, team, link. Уведомление без шаблона в WhatsApp не уходит.", "cs": "Po 24 hodinách od poslední zprávy klienta přijímá WhatsApp jen schválené šablony. Schvalte je v Twiliu a zadejte sem ContentSid každé a hodnoty pro {{1}}, {{2}}… v pořadí: name, when, service, team, link. Oznámení bez šablony do WhatsAppu neodejde.", "pl": "Po 24 godzinach od ostatniej wiadomości klienta WhatsApp przyjmuje tylko zatwierdzone szablony. Zatwierdź je w Twilio i wpisz tu ContentSid każdego z nich oraz wartości dla {{1}}, {{2}}… w kolejności: name, when, service, team, link. Powiadomienie bez szablonu nie trafi do WhatsAppa.", "de": "Mehr als 24 Stunden nach der letzten Nachricht des Kunden nimmt WhatsApp nur genehmigte Vorlagen an. Genehmigen Sie sie in Twilio und tragen Sie hier die ContentSid jeder Vorlage ein, mit den Werten für {{1}}, {{2}}… in dieser Reihenfolge: name, when, service, team, link. Eine Benachrichtigung ohne Vorlage geht nicht an WhatsApp."},
  "channels.whatsapp.variables": {"en": "values in order", "ru": "значения по порядку", "cs": "hodnoty v pořadí", "pl": "wartości po kolei", "de": "Werte der Reihe nach"},
  "channels.whatsapp.invalid": {"en": "A ContentSid is HX and 32 letters or digits; values: name, when, service, team, link", "ru": "ContentSid — HX и 32 буквы или цифры; значения: name, when, service, team, link", "cs": "ContentSid je HX a 32 písmen nebo číslic; hodnoty: name, when, service, team, link", "pl": "ContentSid to HX i 32 litery lub cyfry; wartości: name, when, service, team, link", "de": "Eine ContentSid besteht aus HX und 32 Buchstaben oder Ziffern; Werte: name, when, service, team, link"},
  "channels.whatsapp.save": {"en": "Save templates", "ru": "Сохранить шаблоны", "cs": "Uložit šablony", "pl": "Zapisz szablony", "de": "Vorlagen speichern"},
  "channels.whatsapp.saved": {"en": "Templates saved", "ru": "Шаблоны сохранены", "cs": "Šablony uloženy", "pl": "Szablony zapisane", "de": "Vorlagen gespeichert"},
  "channels.whatsapp.error": {"en": "Could not save the templates", "ru": "Не удалось сохранить шаблоны", "cs": "Šablony se nepodařilo uložit", "pl": "Nie udało się zapisać szablonów", "de": "Die Vorlagen konnten nicht gespeichert werden"},
  "channels.whatsapp.kind.booking_created": {"en": "Booking made", "ru": "Запись создана", "cs": "Rezervace vytvořena", "pl": "Rezerwacja utworzona", "de": "Termin gebucht"},
  "channels.whatsapp.kind.booking_reminder": {"en": "Reminder", "ru": "Напоминание", "cs": "Připomínka", "pl": "Przypomnienie", "de": "Erinnerung"},
  "channels.whatsapp.kind.booking_changed": {"en": "Booking moved", "ru": "Запись перенесена", "cs": "Rezervace změněna", "pl": "Rezerwacja przeniesiona", "de": "Termin verschoben"},
  "channels.whatsapp.kind.booking_cancelled": {"en": "Booking cancelled", "ru": "Запись отменена", "cs": "Rezervace zrušena", "pl": "Rezerwacja anulowana", "de": "Termin storniert"},
  'settings.payroll': { en: 'Payroll', ru: 'Зарплата', cs: 'Mzdy', pl: 'Wynagrodzenia', de: 'Gehälter' },
  'settings.payroll_description': { en: 'How materials and tips count in the masters\' pay. A period keeps the rules it was first calculated with.', ru: 'Как материалы и чаевые идут в зарплату мастеров. Период сохраняет правила, с которыми его посчитали впервые.', cs: 'Jak se materiál a spropitné promítají do mezd. Období si ponechá pravidla, se kterými bylo poprvé spočítáno.', pl: 'Jak materiały i napiwki liczą się do wynagrodzenia mistrzów. Okres zachowuje zasady, z którymi został pierwszy raz obliczony.', de: 'Wie Material und Trinkgeld in die Bezahlung der Meister einfließen. Ein Zeitraum behält die Regeln seiner ersten Berechnung.' },
  'settings.payroll_materials': { en: 'Materials written off on visits', ru: 'Материалы, списанные на визитах', cs: 'Materiál odepsaný při návštěvách', pl: 'Materiały zużyte na wizytach', de: 'Bei Terminen verbrauchtes Material' },
  'settings.payroll_materials_none': { en: 'Do not deduct', ru: 'Не вычитать', cs: 'Neodečítat', pl: 'Nie potrącać', de: 'Nicht abziehen' },
  'settings.payroll_materials_full': { en: 'Deduct the full cost from the master', ru: 'Вычитать всю стоимость с мастера', cs: 'Odečíst celou cenu od mistra', pl: 'Potrącić mistrzowi pełny koszt', de: 'Vollen Preis vom Meister abziehen' },
  'settings.payroll_materials_commission': { en: 'Deduct in proportion to the master\'s percentage', ru: 'Вычитать пропорционально проценту мастера', cs: 'Odečíst poměrně podle procenta mistra', pl: 'Potrącić proporcjonalnie do procentu mistrza', de: 'Anteilig zum Prozentsatz des Meisters abziehen' },
  'settings.payroll_tips': { en: 'Tips', ru: 'Чаевые', cs: 'Spropitné', pl: 'Napiwki', de: 'Trinkgeld' },
  'settings.payroll_tips_description': { en: 'Adds a tip field to completed visits; tips go to the masters\' pay', ru: 'Поле «чаевые» в завершённом визите; чаевые идут в зарплату мастеров', cs: 'Pole „spropitné“ u dokončené návštěvy; spropitné jde do mezd mistrů', pl: 'Dodaje pole napiwku do zakończonych wizyt; napiwki idą do wynagrodzenia mistrzów', de: 'Fügt abgeschlossenen Terminen ein Trinkgeldfeld hinzu; Trinkgeld fließt in die Bezahlung der Meister' },
  'settings.payroll_tips_share': { en: 'Master\'s part of a tip, %', ru: 'Доля мастера в чаевых, %', cs: 'Podíl mistra na spropitném, %', pl: 'Część napiwku dla mistrza, %', de: 'Anteil des Meisters am Trinkgeld, %' },
  'settings.payroll_sales_share': { en: 'Master\'s part of product sales, %', ru: 'Доля мастера с продажи товаров, %', cs: 'Podíl mistra z prodeje zboží, %', pl: 'Część mistrza ze sprzedaży produktów, %', de: 'Anteil des Meisters am Produktverkauf, %' },
  'settings.payroll_sales_share_description': { en: 'Of the sales credited to the master; 0 - sales are not paid. A counted period keeps its share', ru: 'С продаж, записанных на мастера; 0 — не платим. Посчитанный период сохраняет свою долю', cs: 'Z prodejů připsaných mistrovi; 0 — neplatí se. Spočítané období si podíl ponechá', pl: 'Od sprzedaży przypisanej mistrzowi; 0 — nie płacimy. Policzony okres zachowuje swoją część', de: 'Von den dem Meister zugeschriebenen Verkäufen; 0 — wird nicht bezahlt. Ein berechneter Zeitraum behält seinen Anteil' },
  'settings.payroll_sales_share_save': { en: 'Save sales share', ru: 'Сохранить долю с продаж', cs: 'Uložit podíl z prodeje', pl: 'Zapisz część ze sprzedaży', de: 'Verkaufsanteil speichern' },
  'visits.tip': { en: 'Tip', ru: 'Чаевые', cs: 'Spropitné', pl: 'Napiwek', de: 'Trinkgeld' },
  'visits.tip_given': { en: 'There was a tip', ru: 'Были чаевые', cs: 'Bylo spropitné', pl: 'Był napiwek', de: 'Es gab Trinkgeld' },
  'visits.tip_amount': { en: 'Tip amount', ru: 'Сумма чаевых', cs: 'Částka spropitného', pl: 'Kwota napiwku', de: 'Trinkgeldbetrag' },
  'visits.tip_save': { en: 'Save tip', ru: 'Сохранить чаевые', cs: 'Uložit spropitné', pl: 'Zapisz napiwek', de: 'Trinkgeld speichern' },
  'visits.tip_saved': { en: 'Tip saved', ru: 'Чаевые сохранены', cs: 'Spropitné uloženo', pl: 'Napiwek zapisany', de: 'Trinkgeld gespeichert' },
  'visits.tip_error': { en: 'Could not save the tip', ru: 'Не удалось сохранить чаевые', cs: 'Spropitné se nepodařilo uložit', pl: 'Nie udało się zapisać napiwku', de: 'Das Trinkgeld konnte nicht gespeichert werden' },
  "visits.settlement.title": {"en": "Payment", "ru": "Оплата", "cs": "Platba", "pl": "Płatność", "de": "Zahlung"},
  "visits.settlement.price": {"en": "Price", "ru": "Цена", "cs": "Cena", "pl": "Cena", "de": "Preis"},
  "visits.settlement.bonuses": {"en": "Bonuses", "ru": "Бонусы", "cs": "Bonusy", "pl": "Bonusy", "de": "Bonuspunkte"},
  "visits.settlement.charges": {"en": "Charged extra", "ru": "Доначислено", "cs": "Doúčtováno", "pl": "Doliczono", "de": "Zusätzlich berechnet"},
  "visits.settlement.gift": {"en": "Gift certificate", "ru": "Подарочный сертификат", "cs": "Dárkový poukaz", "pl": "Bon podarunkowy", "de": "Geschenkgutschein"},
  "visits.settlement.online": {"en": "Paid online", "ru": "Оплачено онлайн", "cs": "Zaplaceno online", "pl": "Zapłacono online", "de": "Online bezahlt"},
  "visits.settlement.received": {"en": "Received at the salon", "ru": "Получено в салоне", "cs": "Přijato v salonu", "pl": "Otrzymano w salonie", "de": "Im Salon erhalten"},
  "visits.settlement.refunded": {"en": "Refunded to the client", "ru": "Возвращено клиенту", "cs": "Vráceno klientovi", "pl": "Zwrócono klientowi", "de": "An den Kunden erstattet"},
  "visits.settlement.outstanding": {"en": "Still to pay", "ru": "Осталось оплатить", "cs": "Zbývá zaplatit", "pl": "Pozostało do zapłaty", "de": "Noch zu zahlen"},
  "visits.settlement.overpayment": {"en": "Overpaid", "ru": "Переплата", "cs": "Přeplatek", "pl": "Nadpłata", "de": "Überzahlt"},
  "visits.settlement.paid": {"en": "Paid in full", "ru": "Оплачено полностью", "cs": "Zaplaceno v plné výši", "pl": "Zapłacono w całości", "de": "Vollständig bezahlt"},
  "visits.settlement.marker": {"en": "Marked as paid, without an amount", "ru": "Отмечен как оплаченный, без суммы", "cs": "Označeno jako zaplacené, bez částky", "pl": "Oznaczono jako zapłacone, bez kwoty", "de": "Als bezahlt markiert, ohne Betrag"},
  "visits.settlement.kind": {"en": "What happened", "ru": "Что произошло", "cs": "Co se stalo", "pl": "Co się stało", "de": "Was ist passiert"},
  "visits.settlement.kindReceipt": {"en": "Received from the client", "ru": "Получено от клиента", "cs": "Přijato od klienta", "pl": "Otrzymano od klienta", "de": "Vom Kunden erhalten"},
  "visits.settlement.kindRefund": {"en": "Refunded to the client", "ru": "Возвращено клиенту", "cs": "Vráceno klientovi", "pl": "Zwrócono klientowi", "de": "An den Kunden erstattet"},
  "visits.settlement.kindCharge": {"en": "Charged extra", "ru": "Доначислено", "cs": "Doúčtováno", "pl": "Doliczono", "de": "Zusätzlich berechnet"},
  "visits.settlement.amount": {"en": "Amount, {currency}", "ru": "Сумма, {currency}", "cs": "Částka, {currency}", "pl": "Kwota, {currency}", "de": "Betrag, {currency}"},
  "visits.settlement.reason": {"en": "Reason", "ru": "Причина", "cs": "Důvod", "pl": "Powód", "de": "Grund"},
  "visits.settlement.reference": {"en": "Document number (optional)", "ru": "Номер документа (необязательно)", "cs": "Číslo dokladu (nepovinné)", "pl": "Numer dokumentu (opcjonalnie)", "de": "Belegnummer (optional)"},
  "visits.settlement.appendOnly": {"en": "Entries can't be edited: a mistake is fixed with another entry. Nothing is charged or paid out here, the amount is only recorded.", "ru": "Записи не правятся: ошибку исправляют новой записью. Здесь ничего не списывается и не выплачивается — сумма только записывается.", "cs": "Záznamy nelze upravit: chybu opravíte dalším záznamem. Nic se tu neúčtuje ani nevyplácí, částka se jen zapíše.", "pl": "Wpisów nie można edytować: błąd poprawia się kolejnym wpisem. Nic tu nie jest pobierane ani wypłacane, kwota jest tylko zapisywana.", "de": "Einträge lassen sich nicht bearbeiten: Ein Fehler wird mit einem weiteren Eintrag korrigiert. Hier wird nichts abgebucht oder ausgezahlt, der Betrag wird nur erfasst."},
  "visits.settlement.save": {"en": "Record", "ru": "Записать", "cs": "Zapsat", "pl": "Zapisz", "de": "Erfassen"},
  "visits.settlement.cancel": {"en": "Cancel", "ru": "Отмена", "cs": "Zrušit", "pl": "Anuluj", "de": "Abbrechen"},
  "visits.settlement.open": {"en": "Record a payment", "ru": "Записать оплату", "cs": "Zapsat platbu", "pl": "Zapisz płatność", "de": "Zahlung erfassen"},
  "visits.settlement.failed": {"en": "Could not record the payment.", "ru": "Не удалось записать оплату.", "cs": "Platbu se nepodařilo zapsat.", "pl": "Nie udało się zapisać płatności.", "de": "Die Zahlung konnte nicht erfasst werden."},
  "visits.priceCorrection.title": {"en": "Price correction", "ru": "Корректировка цены", "cs": "Oprava ceny", "pl": "Korekta ceny", "de": "Preiskorrektur"},
  "visits.priceCorrection.needed": {"en": "This visit already has payments or bonuses, so its price changes only through a correction. The money already received stays as it was.", "ru": "По визиту уже есть оплата или бонусы, поэтому цена меняется только корректировкой. Полученные деньги остаются как есть.", "cs": "U návštěvy už jsou platby nebo bonusy, proto se cena mění jen opravou. Přijaté peníze zůstávají beze změny.", "pl": "Ta wizyta ma już płatności lub bonusy, więc cenę zmienia się tylko korektą. Otrzymane pieniądze pozostają bez zmian.", "de": "Für diesen Besuch gibt es bereits Zahlungen oder Bonuspunkte, daher ändert sich der Preis nur per Korrektur. Bereits erhaltenes Geld bleibt unverändert."},
  "visits.priceCorrection.open": {"en": "Correct the price", "ru": "Исправить цену", "cs": "Opravit cenu", "pl": "Popraw cenę", "de": "Preis korrigieren"},
  "visits.priceCorrection.newPrice": {"en": "New price", "ru": "Новая цена", "cs": "Nová cena", "pl": "Nowa cena", "de": "Neuer Preis"},
  "visits.priceCorrection.item": {"en": "Item {n}", "ru": "Позиция {n}", "cs": "Položka {n}", "pl": "Pozycja {n}", "de": "Position {n}"},
  "visits.priceCorrection.itemPrice": {"en": "{service}: new price", "ru": "{service}: новая цена", "cs": "{service}: nová cena", "pl": "{service}: nowa cena", "de": "{service}: neuer Preis"},
  "visits.priceCorrection.currency": {"en": "Currency", "ru": "Валюта", "cs": "Měna", "pl": "Waluta", "de": "Währung"},
  "visits.priceCorrection.reason": {"en": "Reason", "ru": "Причина", "cs": "Důvod", "pl": "Powód", "de": "Grund"},
  "visits.priceCorrection.paidBefore": {"en": "Money already received for the visit", "ru": "Деньги, уже полученные за визит", "cs": "Peníze už přijaté za návštěvu", "pl": "Pieniądze już otrzymane za wizytę", "de": "Bereits erhaltenes Geld für den Besuch"},
  "visits.priceCorrection.keep": {"en": "Kept: the difference is settled with the client", "ru": "Остаются: разницу решаете с клиентом", "cs": "Zůstávají: rozdíl vyřešíte s klientem", "pl": "Zostają: różnicę rozliczasz z klientem", "de": "Bleibt: Die Differenz klären Sie mit dem Kunden"},
  "visits.priceCorrection.refund": {"en": "Refund it to the client (the refund itself is a separate step)", "ru": "Вернуть клиенту (сам возврат — отдельным шагом)", "cs": "Vrátit klientovi (samotné vrácení je samostatný krok)", "pl": "Zwrócić klientowi (sam zwrot to osobny krok)", "de": "An den Kunden erstatten (die Erstattung selbst ist ein eigener Schritt)"},
  "visits.priceCorrection.save": {"en": "Save the correction", "ru": "Сохранить корректировку", "cs": "Uložit opravu", "pl": "Zapisz korektę", "de": "Korrektur speichern"},
  "visits.priceCorrection.cancel": {"en": "Cancel", "ru": "Отмена", "cs": "Zrušit", "pl": "Anuluj", "de": "Abbrechen"},
  "visits.priceCorrection.failed": {"en": "Could not save the price correction.", "ru": "Не удалось сохранить корректировку цены.", "cs": "Opravu ceny se nepodařilo uložit.", "pl": "Nie udało się zapisać korekty ceny.", "de": "Die Preiskorrektur konnte nicht gespeichert werden."},
  "visits.priceCorrection.priceInvalid": {"en": "Up to two decimals, for example 450.50.", "ru": "Не больше двух знаков после запятой, например 450,50.", "cs": "Nejvýše dvě desetinná místa, například 450,50.", "pl": "Najwyżej dwa miejsca po przecinku, na przykład 450,50.", "de": "Höchstens zwei Nachkommastellen, zum Beispiel 450,50."},
  "visits.priceCorrection.kept": {"en": "payment kept", "ru": "оплата осталась", "cs": "platba zůstala", "pl": "płatność została", "de": "Zahlung bleibt"},
  "visits.priceCorrection.refundDue": {"en": "refund due", "ru": "нужен возврат", "cs": "k vrácení", "pl": "do zwrotu", "de": "Erstattung fällig"},
  'salary.materials': { en: 'Materials', ru: 'Материалы', cs: 'Materiál', pl: 'Materiały', de: 'Material' },
  'salary.tips': { en: 'Tips', ru: 'Чаевые', cs: 'Spropitné', pl: 'Napiwki', de: 'Trinkgeld' },
  'salary.product_sales': { en: 'Product sales', ru: 'Продажи товаров', cs: 'Prodej zboží', pl: 'Sprzedaż produktów', de: 'Produktverkauf' },
  'salary.warning_payment_missing': { en: 'Attention: payment data not entered, counted at the price after discounts', ru: 'Внимание: данные об оплате не внесены, посчитано по цене после скидок', cs: 'Pozor: údaje o platbě nejsou zadány, počítáno z ceny po slevách', pl: 'Uwaga: nie wprowadzono danych o płatności, policzono według ceny po rabatach', de: 'Achtung: keine Zahlungsdaten eingetragen, mit dem Preis nach Rabatten berechnet' },
  'salary.warning_payment_review': { en: 'The payment needs checking, counted at the price after discounts', ru: 'Оплату нужно проверить, посчитано по цене после скидок', cs: 'Platbu je třeba zkontrolovat, počítáno z ceny po slevách', pl: 'Płatność wymaga sprawdzenia, policzono według ceny po rabatach', de: 'Die Zahlung muss geprüft werden, mit dem Preis nach Rabatten berechnet' },
  'salary.warning_materials_currency': { en: 'Materials priced in another currency were not deducted', ru: 'Материалы в другой валюте не вычтены', cs: 'Materiál v jiné měně nebyl odečten', pl: 'Materiały wycenione w innej walucie nie zostały potrącone', de: 'Material in einer anderen Währung wurde nicht abgezogen' },
  'salary.warning_sales_currency': { en: 'Product sales in another currency were not counted', ru: 'Продажи в другой валюте не учтены', cs: 'Prodeje v jiné měně nebyly započteny', pl: 'Sprzedaż w innej walucie nie została policzona', de: 'Verkäufe in einer anderen Währung wurden nicht berücksichtigt' },
  'inventory.currency': { en: 'Price currency', ru: 'Валюта цены', cs: 'Měna ceny', pl: 'Waluta ceny', de: 'Preiswährung' },
  'inventory.currency_salon': { en: 'Salon currency', ru: 'Валюта салона', cs: 'Měna salonu', pl: 'Waluta salonu', de: 'Salonwährung' },
  'payroll.title': { en: 'Payroll rules and schemes', ru: 'Правила и схемы зарплаты', cs: 'Mzdová pravidla a schémata', pl: 'Zasady i schematy wynagrodzeń', de: 'Gehaltsregeln und -schemata' },
  'payroll.intro': { en: 'A rule says how a master is paid; a scheme carries one rule or picks one by criteria; a master is put on a scheme from a date. A counted period keeps its rules.', ru: 'Правило — как платить мастеру; схема — одно правило или выбор правила по критериям; мастера ставят на схему с даты. Посчитанный период сохраняет свои правила.', cs: 'Pravidlo určuje, jak se mistrovi platí; schéma nese jedno pravidlo nebo ho vybírá podle kritérií; mistr se na schéma zařadí od data. Spočítané období si pravidla ponechá.', pl: 'Zasada mówi, jak płacić mistrzowi; schemat zawiera jedną zasadę albo wybiera ją według kryteriów; mistrza przypisuje się do schematu od wybranej daty. Policzony okres zachowuje swoje zasady.', de: 'Eine Regel legt fest, wie ein Meister bezahlt wird; ein Schema enthält eine Regel oder wählt sie nach Kriterien; ein Meister wird ab einem Datum einem Schema zugeordnet. Ein berechneter Zeitraum behält seine Regeln.' },
  'payroll.rules': { en: 'Rules', ru: 'Правила', cs: 'Pravidla', pl: 'Zasady', de: 'Regeln' },
  'payroll.schemes': { en: 'Schemes', ru: 'Схемы', cs: 'Schémata', pl: 'Schematy', de: 'Schemata' },
  'payroll.add_rule': { en: 'Add rule', ru: 'Добавить правило', cs: 'Přidat pravidlo', pl: 'Dodaj zasadę', de: 'Regel hinzufügen' },
  'payroll.add_scheme': { en: 'Add scheme', ru: 'Добавить схему', cs: 'Přidat schéma', pl: 'Dodaj schemat', de: 'Schema hinzufügen' },
  'payroll.no_rules': { en: 'No rules yet', ru: 'Правил пока нет', cs: 'Zatím žádná pravidla', pl: 'Brak zasad', de: 'Noch keine Regeln' },
  'payroll.no_schemes': { en: 'No schemes yet', ru: 'Схем пока нет', cs: 'Zatím žádná schémata', pl: 'Brak schematów', de: 'Noch keine Schemata' },
  'payroll.archive': { en: 'Archive', ru: 'В архив', cs: 'Archivovat', pl: 'Archiwizuj', de: 'Archivieren' },
  'payroll.archive_confirm': { en: 'Archive it? Counted periods keep it.', ru: 'Убрать в архив? Посчитанные периоды его сохранят.', cs: 'Archivovat? Spočítaná období si ho ponechají.', pl: 'Zarchiwizować? Policzone okresy ją zachowają.', de: 'Archivieren? Berechnete Zeiträume behalten sie.' },
  'payroll.name': { en: 'Name', ru: 'Название', cs: 'Název', pl: 'Nazwa', de: 'Name' },
  'payroll.currency': { en: 'Currency', ru: 'Валюта', cs: 'Měna', pl: 'Waluta', de: 'Währung' },
  'payroll.currency_none': { en: 'Percents only', ru: 'Только проценты', cs: 'Jen procenta', pl: 'Tylko procenty', de: 'Nur Prozente' },
  'payroll.services': { en: 'Services rendered', ru: 'Оказанные услуги', cs: 'Provedené služby', pl: 'Wykonane usługi', de: 'Erbrachte Leistungen' },
  'payroll.services_kind': { en: 'How to pay', ru: 'Как платить', cs: 'Jak platit', pl: 'Jak płacić', de: 'Wie bezahlen' },
  'payroll.services_value': { en: 'Value', ru: 'Значение', cs: 'Hodnota', pl: 'Wartość', de: 'Wert' },
  'payroll.kind_percent': { en: 'Percent of the paid amount', ru: 'Процент от оплаченного', cs: 'Procento z uhrazeného', pl: 'Procent od zapłaconej kwoty', de: 'Prozent des bezahlten Betrags' },
  'payroll.kind_fixed': { en: 'Fixed sum per service', ru: 'Сумма за услугу', cs: 'Pevná částka za službu', pl: 'Stała kwota za usługę', de: 'Fester Betrag pro Leistung' },
  'payroll.per_service': { en: 'per service', ru: 'за услугу', cs: 'za službu', pl: 'za usługę', de: 'pro Leistung' },
  'payroll.own_values': { en: 'Own values', ru: 'Свои значения', cs: 'Vlastní hodnoty', pl: 'Własne wartości', de: 'Eigene Werte' },
  'payroll.add_own_value': { en: 'Add own value', ru: 'Добавить своё значение', cs: 'Přidat vlastní hodnotu', pl: 'Dodaj własną wartość', de: 'Eigenen Wert hinzufügen' },
  'payroll.target': { en: 'For', ru: 'Для', cs: 'Pro', pl: 'Dla', de: 'Für' },
  'payroll.target_category': { en: 'Category', ru: 'Категория', cs: 'Kategorie', pl: 'Kategoria', de: 'Kategorie' },
  'payroll.target_service': { en: 'Service', ru: 'Услуга', cs: 'Služba', pl: 'Usługa', de: 'Leistung' },
  'payroll.remove': { en: 'Remove', ru: 'Убрать', cs: 'Odebrat', pl: 'Usuń', de: 'Entfernen' },
  'payroll.base_salary': { en: 'Base salary for the period', ru: 'Оклад за период', cs: 'Základní mzda za období', pl: 'Pensja podstawowa za okres', de: 'Grundgehalt für den Zeitraum' },
  'payroll.attendance': { en: 'Attendance by the schedule', ru: 'Выходы по графику', cs: 'Docházka podle rozvrhu', pl: 'Obecność według grafiku', de: 'Anwesenheit laut Dienstplan' },
  'payroll.attendance_none': { en: 'Not paid', ru: 'Не оплачиваются', cs: 'Neplatí se', pl: 'Nie płacić', de: 'Nicht bezahlt' },
  'payroll.attendance_hour': { en: 'Per hour', ru: 'За час', cs: 'Za hodinu', pl: 'Za godzinę', de: 'Pro Stunde' },
  'payroll.attendance_shift': { en: 'Per shift', ru: 'За смену', cs: 'Za směnu', pl: 'Za zmianę', de: 'Pro Schicht' },
  'payroll.attendance_value': { en: 'Pay per hour or shift', ru: 'Оплата за час или смену', cs: 'Platba za hodinu nebo směnu', pl: 'Stawka za godzinę lub zmianę', de: 'Bezahlung pro Stunde oder Schicht' },
  'payroll.minimum': { en: 'Guaranteed minimum', ru: 'Гарантированный минимум', cs: 'Garantované minimum', pl: 'Gwarantowane minimum', de: 'Garantiertes Minimum' },
  'payroll.rule_hint': { en: 'A service value wins over its category, a category over the default. Sums, base, attendance and the minimum are in the rule\'s currency.', ru: 'Значение услуги важнее категории, категория — значения по умолчанию. Суммы, оклад, выходы и минимум — в валюте правила.', cs: 'Hodnota služby má přednost před kategorií, kategorie před výchozí. Částky, mzda, docházka a minimum jsou v měně pravidla.', pl: 'Wartość usługi ma pierwszeństwo przed kategorią, kategoria przed wartością domyślną. Kwoty, pensja, obecność i minimum są w walucie zasady.', de: 'Ein Leistungswert gilt vor seiner Kategorie, eine Kategorie vor dem Standard. Beträge, Grundgehalt, Anwesenheit und Minimum sind in der Währung der Regel.' },
  'payroll.save_error': { en: 'Could not save', ru: 'Не удалось сохранить', cs: 'Nepodařilo se uložit', pl: 'Nie udało się zapisać', de: 'Speichern fehlgeschlagen' },
  'payroll.scheme_kind': { en: 'Kind', ru: 'Вид', cs: 'Druh', pl: 'Rodzaj', de: 'Art' },
  'payroll.kind_normal': { en: 'Normal - one rule', ru: 'Обычная — одно правило', cs: 'Běžné — jedno pravidlo', pl: 'Zwykły – jedna zasada', de: 'Normal – eine Regel' },
  'payroll.kind_planned': { en: 'Planned - rule by criteria', ru: 'Плановая — правило по критериям', cs: 'Plánované — pravidlo podle kritérií', pl: 'Planowy – zasada według kryteriów', de: 'Geplant – Regel nach Kriterien' },
  'payroll.default_rule': { en: 'Rule', ru: 'Правило', cs: 'Pravidlo', pl: 'Zasada', de: 'Regel' },
  'payroll.criteria': { en: 'Criteria', ru: 'Критерии', cs: 'Kritéria', pl: 'Kryteria', de: 'Kriterien' },
  'payroll.criteria_hint': { en: 'From the hardest to the easiest: the first met decides, otherwise the scheme\'s rule. Counted over the period on every recount.', ru: 'От трудного к лёгкому: решает первый выполненный, иначе правило схемы. Считается по периоду при каждом пересчёте.', cs: 'Od nejtěžšího po nejlehčí: rozhoduje první splněné, jinak pravidlo schématu. Počítá se za období při každém přepočtu.', pl: 'Od najtrudniejszego do najłatwiejszego: decyduje pierwsze spełnione, w przeciwnym razie zasada schematu. Liczone za okres przy każdym przeliczeniu.', de: 'Vom schwersten zum leichtesten: Das erste erfüllte entscheidet, sonst die Regel des Schemas. Wird bei jeder Neuberechnung über den Zeitraum gezählt.' },
  'payroll.metric': { en: 'What', ru: 'Что', cs: 'Co', pl: 'Co', de: 'Was' },
  'payroll.metric_revenue': { en: 'Revenue', ru: 'Выручка', cs: 'Tržba', pl: 'Przychód', de: 'Umsatz' },
  'payroll.metric_services': { en: 'Services', ru: 'Услуги', cs: 'Služby', pl: 'Usługi', de: 'Leistungen' },
  'payroll.scope': { en: 'Whose', ru: 'Чья', cs: 'Čí', pl: 'Czyje', de: 'Wessen' },
  'payroll.scope_employee': { en: 'The master\'s', ru: 'Мастера', cs: 'Mistra', pl: 'Mistrza', de: 'Des Meisters' },
  'payroll.scope_salon': { en: 'The salon\'s', ru: 'Салона', cs: 'Salonu', pl: 'Salonu', de: 'Des Salons' },
  'payroll.above': { en: 'Above', ru: 'Больше', cs: 'Více než', pl: 'Powyżej', de: 'Über' },
  'payroll.step_rule': { en: 'Then the rule', ru: 'Тогда правило', cs: 'Pak pravidlo', pl: 'Wtedy zasada', de: 'Dann die Regel' },
  'payroll.add_criterion': { en: 'Add criterion', ru: 'Добавить критерий', cs: 'Přidat kritérium', pl: 'Dodaj kryterium', de: 'Kriterium hinzufügen' },
  'payroll.employee_scheme': { en: 'Payroll scheme', ru: 'Схема зарплаты', cs: 'Mzdové schéma', pl: 'Schemat wynagrodzenia', de: 'Gehaltsschema' },
  'payroll.no_scheme': { en: 'No scheme: the master\'s own percent and base salary count', ru: 'Без схемы: считаются процент и оклад мастера', cs: 'Bez schématu: počítá se procento a mzda mistra', pl: 'Bez schematu: liczy się własny procent i pensja mistrza', de: 'Kein Schema: Es zählen der eigene Prozentsatz und das Grundgehalt des Meisters' },
  'payroll.from_date': { en: 'From', ru: 'С', cs: 'Od', pl: 'Od', de: 'Ab' },
  'payroll.scheme': { en: 'Scheme', ru: 'Схема', cs: 'Schéma', pl: 'Schemat', de: 'Schema' },
  'payroll.choose_scheme': { en: 'Choose a scheme', ru: 'Выберите схему', cs: 'Vyberte schéma', pl: 'Wybierz schemat', de: 'Schema wählen' },
  'payroll.assign': { en: 'Put on the scheme', ru: 'Поставить на схему', cs: 'Zařadit na schéma', pl: 'Przypisz do schematu', de: 'Dem Schema zuordnen' },
  'payroll.unassign_confirm': { en: 'Remove this scheme from the master?', ru: 'Снять мастера с этой схемы?', cs: 'Odebrat mistra z tohoto schématu?', pl: 'Usunąć mistrzowi ten schemat?', de: 'Dieses Schema vom Meister entfernen?' },
  'payroll.rule_applied': { en: 'Rule', ru: 'Правило', cs: 'Pravidlo', pl: 'Zasada', de: 'Regel' },
  'payroll.criterion_met': { en: 'criterion', ru: 'критерий', cs: 'kritérium', pl: 'kryterium', de: 'Kriterium' },
  'settings.payroll_rules_link': { en: 'Payroll rules and schemes →', ru: 'Правила и схемы зарплаты →', cs: 'Mzdová pravidla a schémata →', pl: 'Zasady i schematy wynagrodzeń →', de: 'Gehaltsregeln und -schemata →' },
  'statement.title': { en: 'Statement', ru: 'Ведомость', cs: 'Výplatní list', pl: 'Rozliczenie', de: 'Abrechnung' },
  'statement.draft': { en: 'Draft', ru: 'Черновик', cs: 'Koncept', pl: 'Wersja robocza', de: 'Entwurf' },
  'statement.accrued': { en: 'Accrued', ru: 'Начислено', cs: 'Zaúčtováno', pl: 'Naliczono', de: 'Verbucht' },
  'statement.accrue': { en: 'Save and accrue', ru: 'Сохранить и начислить', cs: 'Uložit a zaúčtovat', pl: 'Zapisz i nalicz', de: 'Speichern und verbuchen' },
  'statement.accrue_confirm': { en: 'Accrue this calculation? Later changes of the visits will show as discrepancies.', ru: 'Начислить расчёт? Последующие изменения визитов покажутся как расхождения.', cs: 'Zaúčtovat výpočet? Pozdější změny návštěv se ukážou jako rozdíly.', pl: 'Naliczyć to rozliczenie? Późniejsze zmiany wizyt pokażą się jako rozbieżności.', de: 'Diese Berechnung verbuchen? Spätere Änderungen der Termine erscheinen als Abweichungen.' },
  'statement.check': { en: 'Check for changes', ru: 'Проверить расхождения', cs: 'Zkontrolovat rozdíly', pl: 'Sprawdź zmiany', de: 'Auf Änderungen prüfen' },
  'statement.changed': { en: 'Visits changed after the accrual', ru: 'Визиты изменились после начисления', cs: 'Návštěvy se po zaúčtování změnily', pl: 'Wizyty zmieniły się po naliczeniu', de: 'Termine haben sich nach der Verbuchung geändert' },
  'statement.no_changes': { en: 'Nothing changed since the accrual', ru: 'С начисления ничего не изменилось', cs: 'Od zaúčtování se nic nezměnilo', pl: 'Od naliczenia nic się nie zmieniło', de: 'Seit der Verbuchung hat sich nichts geändert' },
  'statement.change_added': { en: 'added', ru: 'добавлен', cs: 'přidána', pl: 'dodano', de: 'hinzugefügt' },
  'statement.change_removed': { en: 'removed', ru: 'убран', cs: 'odebrána', pl: 'usunięto', de: 'entfernt' },
  'statement.change_changed': { en: 'changed', ru: 'изменён', cs: 'změněna', pl: 'zmieniono', de: 'geändert' },
  'statement.recount': { en: 'Recount', ru: 'Пересчитать', cs: 'Přepočítat', pl: 'Przelicz', de: 'Neu berechnen' },
  'statement.recount_confirm': { en: 'Recount? The calculation becomes a draft and has to be accrued again.', ru: 'Пересчитать? Расчёт станет черновиком, его нужно будет начислить заново.', cs: 'Přepočítat? Výpočet se stane konceptem a bude třeba ho znovu zaúčtovat.', pl: 'Przeliczyć? Rozliczenie wróci do wersji roboczej i trzeba będzie je ponownie naliczyć.', de: 'Neu berechnen? Die Berechnung wird wieder zum Entwurf und muss erneut verbucht werden.' },
  'statement.pdf': { en: 'Download PDF', ru: 'Скачать PDF', cs: 'Stáhnout PDF', pl: 'Pobierz PDF', de: 'PDF herunterladen' },
  'statement.pdf_error': { en: 'Could not download the PDF', ru: 'Не удалось скачать PDF', cs: 'PDF se nepodařilo stáhnout', pl: 'Nie udało się pobrać PDF', de: 'Das PDF konnte nicht heruntergeladen werden' },
  'statement.error': { en: 'Could not do it', ru: 'Не получилось', cs: 'Nepodařilo se', pl: 'Nie udało się', de: 'Das hat nicht geklappt' },
  'statement.date': { en: 'Date', ru: 'Дата', cs: 'Datum', pl: 'Data', de: 'Datum' },
  'statement.service': { en: 'Service', ru: 'Услуга', cs: 'Služba', pl: 'Usługa', de: 'Leistung' },
  'statement.price': { en: 'Price', ru: 'Цена', cs: 'Cena', pl: 'Cena', de: 'Preis' },
  'statement.base': { en: 'Base', ru: 'База', cs: 'Základ', pl: 'Podstawa', de: 'Basis' },
  'statement.rate': { en: 'Rate', ru: 'Ставка', cs: 'Sazba', pl: 'Stawka', de: 'Satz' },
  'statement.amount': { en: 'Pay', ru: 'Начислено', cs: 'Mzda', pl: 'Do wypłaty', de: 'Vergütung' },
  'statement.no_lines': { en: 'No services in this calculation', ru: 'В расчёте нет услуг', cs: 'Ve výpočtu nejsou služby', pl: 'Brak usług w tym rozliczeniu', de: 'Keine Leistungen in dieser Berechnung' },
  'statement.mark_payment_missing': { en: 'payment not entered', ru: 'оплата не внесена', cs: 'platba nezadána', pl: 'nie wprowadzono płatności', de: 'Zahlung nicht eingetragen' },
  'statement.mark_payment_review': { en: 'payment to check', ru: 'проверить оплату', cs: 'zkontrolovat platbu', pl: 'płatność do sprawdzenia', de: 'Zahlung prüfen' },
  'statement.mark_rule_currency': { en: 'other currency', ru: 'другая валюта', cs: 'jiná měna', pl: 'inna waluta', de: 'andere Währung' },
  'salary.template': { en: 'Template', ru: 'Шаблон', cs: 'Šablona', pl: 'Szablon', de: 'Vorlage' },
  'salary.template_none': { en: 'Without a template', ru: 'Без шаблона', cs: 'Bez šablony', pl: 'Bez szablonu', de: 'Ohne Vorlage' },
  'payroll.templates': { en: 'Bonus and deduction templates', ru: 'Шаблоны бонусов и удержаний', cs: 'Šablony prémií a srážek', pl: 'Szablony premii i potrąceń', de: 'Vorlagen für Prämien und Abzüge' },
  'payroll.add_template': { en: 'Add template', ru: 'Добавить шаблон', cs: 'Přidat šablonu', pl: 'Dodaj szablon', de: 'Vorlage hinzufügen' },
  'payroll.no_templates': { en: 'No templates yet', ru: 'Шаблонов пока нет', cs: 'Zatím žádné šablony', pl: 'Brak szablonów', de: 'Noch keine Vorlagen' },
  'payroll.template_currency_calc': { en: 'The calculation\'s currency', ru: 'Валюта расчёта', cs: 'Měna výpočtu', pl: 'Waluta rozliczenia', de: 'Währung der Berechnung' },
  'messaging.tab': {"en": "Messaging", "ru": "Рассылки", "cs": "Rozesílání", "pl": "Wiadomości", "de": "Nachrichten"},
  'messaging.intro': {"en": "Email and Telegram are included in the subscription. SMS are bought in packs, WhatsApp is paid to the provider directly.", "ru": "Почта и Telegram входят в подписку. SMS покупаются пакетами, WhatsApp оплачивается напрямую провайдеру.", "cs": "E-mail a Telegram jsou v předplatném. SMS se kupují v balíčcích, WhatsApp se platí přímo poskytovateli.", "pl": "E-mail i Telegram są w cenie subskrypcji. SMS kupuje się w pakietach, WhatsApp opłaca się bezpośrednio u dostawcy.", "de": "E-Mail und Telegram sind im Abo enthalten. SMS kaufen Sie in Paketen, WhatsApp zahlen Sie direkt an den Anbieter."},
  'messaging.included': {"en": "Included in the subscription", "ru": "Входит в подписку", "cs": "Součást předplatného", "pl": "W cenie subskrypcji", "de": "Im Abo enthalten"},
  'messaging.providerAccount': {"en": "Through the salon's own {provider} account; {provider} bills the salon directly.", "ru": "Через собственный аккаунт салона в {provider}; счёт салону выставляет {provider}.", "cs": "Přes vlastní účet salonu u {provider}; {provider} fakturuje salonu přímo.", "pl": "Przez własne konto salonu w {provider}; {provider} wystawia salonowi rachunek bezpośrednio.", "de": "Über das eigene Konto des Salons bei {provider}; {provider} rechnet direkt mit dem Salon ab."},
  'messaging.perMessage': {"en": "Price per message", "ru": "Цена за сообщение", "cs": "Cena za zprávu", "pl": "Cena za wiadomość", "de": "Preis pro Nachricht"},
  'messaging.providerFee': {"en": "Plus the provider's fee {fee} per message.", "ru": "Плюс сбор провайдера {fee} за сообщение.", "cs": "Plus poplatek poskytovatele {fee} za zprávu.", "pl": "Plus opłata dostawcy {fee} za wiadomość.", "de": "Plus Gebühr des Anbieters {fee} pro Nachricht."},
  'messaging.whatsappWindow': {"en": "Notifications by approved templates. Answers within 24 hours of the client's message are free on Meta's side.", "ru": "Уведомления — по одобренным шаблонам. Ответы в течение 24 часов после сообщения клиента у Meta бесплатны.", "cs": "Upozornění podle schválených šablon. Odpovědi do 24 hodin od zprávy klienta jsou u Meta zdarma.", "pl": "Powiadomienia według zatwierdzonych szablonów. Odpowiedzi w ciągu 24 godzin od wiadomości klienta są po stronie Meta bezpłatne.", "de": "Benachrichtigungen über genehmigte Vorlagen. Antworten innerhalb von 24 Stunden nach der Nachricht des Kunden sind bei Meta kostenlos."},
  'messaging.kindsTitle': {"en": "What Xtrix sends", "ru": "Что отправляет Xtrix", "cs": "Co Xtrix posílá", "pl": "Co wysyła Xtrix", "de": "Was Xtrix sendet"},
  'messaging.kind': {"en": "Message", "ru": "Сообщение", "cs": "Zpráva", "pl": "Wiadomość", "de": "Nachricht"},
  'messaging.purpose': {"en": "Purpose", "ru": "Назначение", "cs": "Účel", "pl": "Cel", "de": "Zweck"},
  'messaging.channels': {"en": "Channels", "ru": "Каналы", "cs": "Kanály", "pl": "Kanały", "de": "Kanäle"},
  'messaging.purpose.service': {"en": "Service", "ru": "Служебное", "cs": "Servisní", "pl": "Serwisowa", "de": "Service"},
  'messaging.purpose.marketing': {"en": "Marketing, with the client's consent", "ru": "Рекламное, с согласия клиента", "cs": "Marketingové, se souhlasem klienta", "pl": "Marketingowa, za zgodą klienta", "de": "Werbung, mit Zustimmung des Kunden"},
  'messaging.channel.email': {"en": "Email", "ru": "Эл. почта", "cs": "E-mail", "pl": "E-mail", "de": "E-Mail"},
  'messaging.channel.telegram': {"en": "Telegram", "ru": "Telegram", "cs": "Telegram", "pl": "Telegram", "de": "Telegram"},
  'messaging.channel.whatsapp': {"en": "WhatsApp", "ru": "WhatsApp", "cs": "WhatsApp", "pl": "WhatsApp", "de": "WhatsApp"},
  'messaging.channel.sms': {"en": "SMS", "ru": "SMS", "cs": "SMS", "pl": "SMS", "de": "SMS"},
  'messaging.kind.booking_created': {"en": "Booking confirmation", "ru": "Подтверждение записи", "cs": "Potvrzení rezervace", "pl": "Potwierdzenie rezerwacji", "de": "Buchungsbestätigung"},
  'messaging.kind.booking_reminder': {"en": "Visit reminder", "ru": "Напоминание о визите", "cs": "Připomínka návštěvy", "pl": "Przypomnienie o wizycie", "de": "Terminerinnerung"},
  'messaging.kind.booking_changed': {"en": "Visit moved", "ru": "Перенос визита", "cs": "Přesunutí návštěvy", "pl": "Przeniesienie wizyty", "de": "Termin verschoben"},
  'messaging.kind.booking_cancelled': {"en": "Visit cancelled", "ru": "Отмена визита", "cs": "Zrušení návštěvy", "pl": "Odwołanie wizyty", "de": "Termin storniert"},
  'messaging.kind.waitlist_offer': {"en": "Free slot from the waiting list", "ru": "Свободное окно из листа ожидания", "cs": "Volný termín z čekací listiny", "pl": "Wolny termin z listy oczekujących", "de": "Freier Termin von der Warteliste"},
  'messaging.kind.client_portal_login': {"en": "Client account sign-in link", "ru": "Ссылка входа в кабинет клиента", "cs": "Odkaz pro přihlášení klienta", "pl": "Link logowania do konta klienta", "de": "Anmeldelink zum Kundenkonto"},
  'messaging.kind.chat_reply': {"en": "Answers in chats", "ru": "Ответы в чатах", "cs": "Odpovědi v chatech", "pl": "Odpowiedzi na czatach", "de": "Antworten in Chats"},
  'messaging.kind.campaign': {"en": "Campaign", "ru": "Рассылка", "cs": "Kampaň", "pl": "Kampania", "de": "Kampagne"},
  'messaging.howToBuy': {"en": "To send by WhatsApp, connect your own account on the salon page, under channels. An SMS account of your own can be connected there too, instead of the packs.", "ru": "Чтобы отправлять в WhatsApp, подключите свой аккаунт на странице салона, в каналах. Там же можно подключить и свой аккаунт для SMS вместо пакетов.", "cs": "Pro posílání přes WhatsApp připojte vlastní účet na stránce salonu v kanálech. Tam lze místo balíčků připojit i vlastní účet pro SMS.", "pl": "Aby wysyłać przez WhatsApp, podłącz własne konto na stronie salonu, w kanałach. Można tam też podłączyć własne konto SMS zamiast pakietów.", "de": "Um über WhatsApp zu senden, verbinden Sie auf der Salonseite unter Kanäle Ihr eigenes Konto. Dort können Sie statt der Pakete auch ein eigenes SMS-Konto verbinden."},
  'messaging.howToBuyLink': {"en": "Open the salon page", "ru": "Открыть страницу салона", "cs": "Otevřít stránku salonu", "pl": "Otwórz stronę salonu", "de": "Salonseite öffnen"},
  'messageRoutes.for': {"en": "How to send: {kind}", "ru": "Как отправлять: {kind}", "cs": "Jak posílat: {kind}", "pl": "Jak wysyłać: {kind}", "de": "Versandweg: {kind}"},
  'messageRoutes.plan': {"en": "SMS to clients", "ru": "SMS клиентам", "cs": "SMS klientům", "pl": "SMS do klientów", "de": "SMS an Kunden"},
  'messageRoutes.plan.never': {"en": "Never", "ru": "Никогда", "cs": "Nikdy", "pl": "Nigdy", "de": "Nie"},
  'messageRoutes.plan.backup': {"en": "If email and Telegram did not get through", "ru": "Если почта и Telegram не дошли", "cs": "Když e-mail a Telegram nedorazí", "pl": "Jeśli e-mail i Telegram nie dotrą", "de": "Falls E-Mail und Telegram nicht ankommen"},
  'messageRoutes.plan.always': {"en": "Always, right away", "ru": "Всегда, сразу", "cs": "Vždy, rovnou", "pl": "Zawsze, od razu", "de": "Immer, sofort"},
  'messageRoutes.plan.mixed': {"en": "Different for each message", "ru": "У каждого сообщения своё", "cs": "U každé zprávy jinak", "pl": "Dla każdej wiadomości inaczej", "de": "Je nach Nachricht verschieden"},
  'messageRoutes.free': {"en": "Email and Telegram", "ru": "Почта и Telegram", "cs": "E-mail a Telegram", "pl": "E-mail i Telegram", "de": "E-Mail und Telegram"},
  'messageRoutes.sms_backup': {"en": "Email and Telegram, SMS if not delivered", "ru": "Почта и Telegram, SMS если не дошло", "cs": "E-mail a Telegram, SMS když nedorazí", "pl": "E-mail i Telegram, SMS jeśli nie dotrze", "de": "E-Mail und Telegram, SMS falls nicht zugestellt"},
  'messageRoutes.sms': {"en": "SMS right away", "ru": "Сразу SMS", "cs": "Rovnou SMS", "pl": "Od razu SMS", "de": "Direkt SMS"},
  'messageRoutes.whatsapp_backup': {"en": "Email and Telegram, WhatsApp if not delivered", "ru": "Почта и Telegram, WhatsApp если не дошло", "cs": "E-mail a Telegram, WhatsApp když nedorazí", "pl": "E-mail i Telegram, WhatsApp jeśli nie dotrze", "de": "E-Mail und Telegram, WhatsApp falls nicht zugestellt"},
  'messageRoutes.whatsapp': {"en": "WhatsApp right away", "ru": "Сразу WhatsApp", "cs": "Rovnou WhatsApp", "pl": "Od razu WhatsApp", "de": "Direkt WhatsApp"},
  'messageRoutes.off': {"en": "Don’t send", "ru": "Не отправлять", "cs": "Neposílat", "pl": "Nie wysyłać", "de": "Nicht senden"},
  'messageRoutes.why.sms_no_credit': {"en": "no SMS left", "ru": "нет SMS", "cs": "žádné SMS", "pl": "brak SMS", "de": "keine SMS"},
  'messageRoutes.why.sms_delivery_off': {"en": "SMS not switched on yet", "ru": "SMS ещё не включены", "cs": "SMS zatím nejsou zapnuté", "pl": "SMS jeszcze niewłączone", "de": "SMS noch nicht eingeschaltet"},
  'messageRoutes.why.whatsapp_not_connected': {"en": "WhatsApp not connected", "ru": "WhatsApp не подключён", "cs": "WhatsApp není připojený", "pl": "WhatsApp niepodłączony", "de": "WhatsApp nicht verbunden"},
  'messageRoutes.why.closed': {"en": "not available yet", "ru": "пока недоступно", "cs": "zatím nedostupné", "pl": "na razie niedostępne", "de": "noch nicht verfügbar"},
  'messageRoutes.note.sms_no_credit': {"en": "You have no SMS left. Until you buy more, these messages go by email and Telegram.", "ru": "На счету нет SMS. Пока вы их не купите, эти сообщения уходят по почте и в Telegram.", "cs": "Na účtu nejsou žádné SMS. Než je koupíte, chodí tyto zprávy e-mailem a přes Telegram.", "pl": "Na koncie nie ma SMS. Dopóki ich nie kupisz, te wiadomości idą e-mailem i przez Telegram.", "de": "Sie haben keine SMS mehr. Bis Sie neue kaufen, gehen diese Nachrichten per E-Mail und Telegram raus."},
  'messageRoutes.note.sms_delivery_off': {"en": "Sending SMS is not switched on yet. Your choice is kept, and until then these messages go by email and Telegram.", "ru": "Отправка SMS ещё не включена. Ваш выбор сохранится, а пока эти сообщения уходят по почте и в Telegram.", "cs": "Odesílání SMS zatím není zapnuté. Vaše volba zůstane uložená a do té doby chodí tyto zprávy e-mailem a přes Telegram.", "pl": "Wysyłka SMS nie jest jeszcze włączona. Twój wybór zostanie zapisany, a na razie te wiadomości idą e-mailem i przez Telegram.", "de": "Der SMS-Versand ist noch nicht eingeschaltet. Ihre Auswahl bleibt gespeichert, bis dahin gehen diese Nachrichten per E-Mail und Telegram raus."},
  'messageRoutes.note.whatsapp_not_connected': {"en": "WhatsApp is not connected any more, so these messages go by email and Telegram for now.", "ru": "WhatsApp больше не подключён, поэтому эти сообщения пока уходят по почте и в Telegram.", "cs": "WhatsApp už není připojený, proto tyto zprávy zatím chodí e-mailem a přes Telegram.", "pl": "WhatsApp nie jest już podłączony, dlatego te wiadomości idą na razie e-mailem i przez Telegram.", "de": "WhatsApp ist nicht mehr verbunden, daher gehen diese Nachrichten vorerst per E-Mail und Telegram raus."},
  'messageRoutes.note.closed': {"en": "The way you chose is not available yet. Your choice is kept, and until then these messages go by email and Telegram.", "ru": "Выбранный способ пока недоступен. Ваш выбор сохранится, а пока эти сообщения уходят по почте и в Telegram.", "cs": "Zvolený způsob zatím není dostupný. Vaše volba zůstane uložená a do té doby chodí tyto zprávy e-mailem a přes Telegram.", "pl": "Wybrany sposób nie jest jeszcze dostępny. Twój wybór zostanie zapisany, a na razie te wiadomości idą e-mailem i przez Telegram.", "de": "Der gewählte Weg ist noch nicht verfügbar. Ihre Auswahl bleibt gespeichert, bis dahin gehen diese Nachrichten per E-Mail und Telegram raus."},
  'messageRoutes.whatsappHint': {"en": "To send by WhatsApp, connect your own account first.", "ru": "Чтобы отправлять в WhatsApp, сначала подключите свой аккаунт.", "cs": "Pro posílání přes WhatsApp nejdřív připojte vlastní účet.", "pl": "Aby wysyłać przez WhatsApp, najpierw podłącz własne konto.", "de": "Um über WhatsApp zu senden, verbinden Sie zuerst Ihr eigenes Konto."},
  'messageRoutes.connectWhatsapp': {"en": "Connect WhatsApp", "ru": "Подключить WhatsApp", "cs": "Připojit WhatsApp", "pl": "Podłącz WhatsApp", "de": "WhatsApp verbinden"},
  'messageRoutes.saved': {"en": "Saved", "ru": "Сохранено", "cs": "Uloženo", "pl": "Zapisano", "de": "Gespeichert"},
  'messageRoutes.saveFailed': {"en": "Could not save, please try again", "ru": "Не удалось сохранить, попробуйте ещё раз", "cs": "Uložit se nepodařilo, zkuste to znovu", "pl": "Nie udało się zapisać, spróbuj ponownie", "de": "Speichern fehlgeschlagen, bitte versuchen Sie es erneut"},
  'messageRoutes.forecast': {"en": "Forecast", "ru": "Прогноз", "cs": "Odhad", "pl": "Prognoza", "de": "Prognose"},
  'messageRoutes.perMonth': {"en": "About {n} SMS a month", "ru": "Примерно {n} SMS в месяц", "cs": "Přibližně {n} SMS měsíčně", "pl": "Około {n} SMS miesięcznie", "de": "Etwa {n} SMS im Monat"},
  'messageRoutes.noSms': {"en": "No SMS needed: none of the messages is set to go by SMS.", "ru": "SMS не нужны: ни одно сообщение не настроено на SMS.", "cs": "SMS nejsou potřeba: žádná zpráva nemá nastavené SMS.", "pl": "SMS nie są potrzebne: żadna wiadomość nie jest ustawiona na SMS.", "de": "Keine SMS nötig: Für keine Nachricht ist SMS eingestellt."},
  'messageRoutes.zeroSms': {"en": "Hardly any SMS: over the last 30 days none would have been needed.", "ru": "SMS почти не понадобятся: за последние 30 дней не потребовалось бы ни одной.", "cs": "SMS téměř nebudou potřeba: za posledních 30 dní by nebyla nutná ani jedna.", "pl": "SMS prawie nie będą potrzebne: przez ostatnie 30 dni nie byłaby potrzebna żadna.", "de": "Kaum SMS nötig: In den letzten 30 Tagen wäre keine gebraucht worden."},
  'messageRoutes.lasts': {"en": "{left} SMS will last about {time}", "ru": "{left} SMS хватит примерно на {time}", "cs": "{left} SMS vystačí přibližně na {time}", "pl": "{left} SMS wystarczy mniej więcej na {time}", "de": "{left} SMS reichen für etwa {time}"},
  'messageRoutes.lastsYear': {"en": "{left} SMS will last more than a year", "ru": "{left} SMS хватит больше чем на год", "cs": "{left} SMS vystačí na víc než rok", "pl": "{left} SMS wystarczy na ponad rok", "de": "{left} SMS reichen für mehr als ein Jahr"},
  'messageRoutes.lastsLess': {"en": "{left} SMS will last less than a day", "ru": "{left} SMS не хватит и на день", "cs": "{left} SMS nevystačí ani na den", "pl": "{left} SMS nie wystarczy nawet na dzień", "de": "{left} SMS reichen nicht einmal für einen Tag"},
  'messageRoutes.estimate': {"en": "This is an estimate from the visits of the last 30 days. A long text may cost two SMS, and one more goes out when an email or Telegram message does not get through.", "ru": "Это оценка по визитам за последние 30 дней. Длинный текст может стоить две SMS, и ещё SMS уйдёт, если письмо или сообщение в Telegram не дошло.", "cs": "Je to odhad podle návštěv za posledních 30 dní. Dlouhý text může stát dvě SMS a další SMS odejde, když e-mail nebo zpráva v Telegramu nedorazí.", "pl": "To szacunek na podstawie wizyt z ostatnich 30 dni. Długi tekst może kosztować dwa SMS-y, a kolejny wyjdzie, gdy e-mail lub wiadomość w Telegramie nie dotrze.", "de": "Das ist eine Schätzung nach den Terminen der letzten 30 Tage. Ein langer Text kann zwei SMS kosten, und eine weitere geht raus, wenn eine E-Mail oder Telegram-Nachricht nicht ankommt."},
  'messageRoutes.cardTitle': {"en": "How clients get messages", "ru": "Как клиенты получают сообщения", "cs": "Jak klienti dostávají zprávy", "pl": "Jak klienci dostają wiadomości", "de": "Wie Kunden Nachrichten erhalten"},
  'messageRoutes.cardText': {"en": "Email, Telegram, SMS or WhatsApp: the channel is chosen for each message on the subscription page, under Messaging.", "ru": "Почта, Telegram, SMS или WhatsApp: канал выбирается для каждого сообщения на странице подписки, в разделе «Рассылки».", "cs": "E-mail, Telegram, SMS nebo WhatsApp: kanál se vybírá pro každou zprávu na stránce předplatného v části Rozesílání.", "pl": "E-mail, Telegram, SMS czy WhatsApp: kanał wybiera się dla każdej wiadomości na stronie subskrypcji, w sekcji Wiadomości.", "de": "E-Mail, Telegram, SMS oder WhatsApp: Der Kanal wird für jede Nachricht auf der Abo-Seite unter Nachrichten gewählt."},
  'messageRoutes.cardLink': {"en": "Choose channels", "ru": "Выбрать каналы", "cs": "Vybrat kanály", "pl": "Wybierz kanały", "de": "Kanäle auswählen"},
  'subscription.section': {"en": "Section", "ru": "Раздел", "cs": "Sekce", "pl": "Sekcja", "de": "Bereich"},
  'subscription.plan': {"en": "Subscription", "ru": "Подписка", "cs": "Předplatné", "pl": "Subskrypcja", "de": "Abo"},
  'smsPacks.left': {"en": "SMS left", "ru": "Осталось SMS", "cs": "Zbývá SMS", "pl": "Pozostało SMS", "de": "SMS übrig"},
  'smsPacks.spent': {"en": "Used in 30 days", "ru": "Потрачено за 30 дней", "cs": "Využito za 30 dní", "pl": "Zużyto w 30 dni", "de": "In 30 Tagen verbraucht"},
  'smsPacks.forever': {"en": "SMS never expire, and packs add up.", "ru": "SMS не сгорают, пакеты складываются.", "cs": "SMS nepropadají a balíčky se sčítají.", "pl": "SMS nie przepadają, a pakiety się sumują.", "de": "SMS verfallen nicht, und Pakete addieren sich."},
  'smsPacks.low': {"en": "SMS are running low. When they run out, messages go by email and Telegram only.", "ru": "SMS заканчиваются. Когда их не останется, сообщения пойдут только по почте и в Telegram.", "cs": "SMS docházejí. Až dojdou, zprávy půjdou jen e-mailem a přes Telegram.", "pl": "SMS się kończą. Gdy ich zabraknie, wiadomości pójdą tylko e-mailem i przez Telegram.", "de": "Die SMS gehen zur Neige. Sind sie aufgebraucht, gehen Nachrichten nur noch per E-Mail und Telegram raus."},
  'smsPacks.empty': {"en": "You have run out of SMS. Messages go by email and Telegram only until you buy a pack.", "ru": "SMS закончились. Пока вы не купите пакет, сообщения идут только по почте и в Telegram.", "cs": "SMS došly. Než koupíte balíček, zprávy chodí jen e-mailem a přes Telegram.", "pl": "SMS się skończyły. Dopóki nie kupisz pakietu, wiadomości idą tylko e-mailem i przez Telegram.", "de": "Die SMS sind aufgebraucht. Bis Sie ein Paket kaufen, gehen Nachrichten nur per E-Mail und Telegram raus."},
  'smsPacks.none': {"en": "You have no SMS yet.", "ru": "У вас пока нет SMS.", "cs": "Zatím nemáte žádné SMS.", "pl": "Nie masz jeszcze SMS.", "de": "Sie haben noch keine SMS."},
  'smsPacks.noneBuy': {"en": "Buy a pack to reach clients who have neither email nor Telegram.", "ru": "Купите пакет, чтобы писать и тем клиентам, у кого нет ни почты, ни Telegram.", "cs": "Kupte balíček a oslovíte i klienty bez e-mailu a Telegramu.", "pl": "Kup pakiet, aby dotrzeć też do klientów bez e-maila i Telegrama.", "de": "Kaufen Sie ein Paket, um auch Kunden ohne E-Mail und Telegram zu erreichen."},
  'smsPacks.ownAccount': {"en": "SMS go out through your own SMS account, so the balance here is not spent.", "ru": "SMS уходят через ваш собственный аккаунт SMS-сервиса, поэтому остаток здесь не тратится.", "cs": "SMS odcházejí přes váš vlastní účet u SMS služby, takže se zůstatek zde nečerpá.", "pl": "SMS wychodzą przez Twoje własne konto w serwisie SMS, więc saldo tutaj się nie zużywa.", "de": "SMS gehen über Ihr eigenes Konto beim SMS-Dienst raus, das Guthaben hier wird nicht verbraucht."},
  'smsPacks.deliveryOff': {"en": "Sending SMS is not switched on yet. The SMS you have will wait for it.", "ru": "Отправка SMS ещё не включена. Ваши SMS её дождутся.", "cs": "Odesílání SMS zatím není zapnuté. Vaše SMS na něj počkají.", "pl": "Wysyłka SMS nie jest jeszcze włączona. Twoje SMS na nią poczekają.", "de": "Der SMS-Versand ist noch nicht eingeschaltet. Ihre SMS bleiben bis dahin erhalten."},
  'smsPacks.title': {"en": "SMS packs", "ru": "Пакеты SMS", "cs": "Balíčky SMS", "pl": "Pakiety SMS", "de": "SMS-Pakete"},
  'smsPacks.each': {"en": "{price} per SMS", "ru": "{price} за SMS", "cs": "{price} za SMS", "pl": "{price} za SMS", "de": "{price} pro SMS"},
  'smsPacks.buy': {"en": "Buy", "ru": "Купить", "cs": "Koupit", "pl": "Kup", "de": "Kaufen"},
  'smsPacks.buyPack': {"en": "Buy a pack", "ru": "Купить пакет", "cs": "Koupit balíček", "pl": "Kup pakiet", "de": "Paket kaufen"},
  'smsPacks.opening': {"en": "Opening...", "ru": "Открываем...", "cs": "Otevíráme...", "pl": "Otwieramy...", "de": "Wird geöffnet..."},
  'smsPacks.closed': {"en": "Packs are not on sale yet. The prices are here so you can plan ahead.", "ru": "Пакеты пока не продаются. Цены показаны, чтобы вы могли прикинуть расходы.", "cs": "Balíčky zatím nejsou v prodeji. Ceny ukazujeme, abyste mohli plánovat.", "pl": "Pakiety nie są jeszcze w sprzedaży. Ceny pokazujemy, aby można było zaplanować wydatki.", "de": "Die Pakete sind noch nicht im Verkauf. Die Preise zeigen wir, damit Sie planen können."},
  'smsPacks.finalPrice': {"en": "The price is final. You pay by card once, there is no subscription.", "ru": "Цена окончательная. Оплата картой один раз, без подписки.", "cs": "Cena je konečná. Platíte kartou jednou, bez předplatného.", "pl": "Cena jest ostateczna. Płacisz kartą raz, bez subskrypcji.", "de": "Der Preis ist endgültig. Sie zahlen einmal per Karte, ohne Abo."},
  'smsPacks.buyFailed': {"en": "Could not open the payment page, please try again", "ru": "Не удалось открыть страницу оплаты, попробуйте ещё раз", "cs": "Platební stránku se nepodařilo otevřít, zkuste to znovu", "pl": "Nie udało się otworzyć strony płatności, spróbuj ponownie", "de": "Die Zahlungsseite konnte nicht geöffnet werden, bitte versuchen Sie es erneut"},
  'smsPacks.paid': {"en": "Payment received, the SMS will appear within a minute", "ru": "Оплата прошла, SMS появятся через минуту", "cs": "Platba proběhla, SMS se objeví do minuty", "pl": "Płatność przyjęta, SMS pojawią się w ciągu minuty", "de": "Zahlung eingegangen, die SMS erscheinen innerhalb einer Minute"},
  'smsPacks.arrived': {"en": "Payment received, the SMS are on your balance", "ru": "Оплата прошла, SMS уже на счету", "cs": "Platba proběhla, SMS už máte na účtu", "pl": "Płatność przyjęta, SMS są już na koncie", "de": "Zahlung eingegangen, die SMS sind gutgeschrieben"},
  'smsPacks.late': {"en": "The SMS have not arrived yet. Reload the page in a few minutes, and if they are still missing, write to us: {email}", "ru": "SMS ещё не появились. Обновите страницу через несколько минут, а если их всё ещё нет, напишите нам: {email}", "cs": "SMS zatím nedorazily. Za pár minut stránku obnovte, a pokud tu pořád nebudou, napište nám: {email}", "pl": "SMS jeszcze się nie pojawiły. Odśwież stronę za kilka minut, a jeśli nadal ich nie będzie, napisz do nas: {email}", "de": "Die SMS sind noch nicht da. Laden Sie die Seite in ein paar Minuten neu, und wenn sie dann noch fehlen, schreiben Sie uns: {email}"},
  'smsPacks.canceled': {"en": "You left the payment page. Nothing was charged, and you can come back to it any time.", "ru": "Вы вышли со страницы оплаты. Деньги не списаны, вернуться к покупке можно в любой момент.", "cs": "Odešli jste z platební stránky. Nic se nestrhlo a k nákupu se můžete kdykoli vrátit.", "pl": "Opuszczono stronę płatności. Nic nie pobrano, do zakupu można wrócić w każdej chwili.", "de": "Sie haben die Zahlungsseite verlassen. Es wurde nichts abgebucht, Sie können jederzeit zurückkehren."},
  'smsPacks.history': {"en": "SMS history", "ru": "История SMS", "cs": "Historie SMS", "pl": "Historia SMS", "de": "SMS-Verlauf"},
  'smsPacks.historyEmpty': {"en": "Nothing here yet: purchases and sent SMS will show up here.", "ru": "Пока пусто: здесь появятся покупки и отправленные SMS.", "cs": "Zatím tu nic není: objeví se tu nákupy a odeslané SMS.", "pl": "Na razie pusto: pojawią się tu zakupy i wysłane SMS.", "de": "Noch leer: Hier erscheinen Käufe und gesendete SMS."},
  'smsPacks.kind.purchase': {"en": "Pack bought", "ru": "Покупка пакета", "cs": "Nákup balíčku", "pl": "Zakup pakietu", "de": "Paket gekauft"},
  'smsPacks.kind.gift': {"en": "Gift from Xtrix", "ru": "Подарок от Xtrix", "cs": "Dárek od Xtrix", "pl": "Prezent od Xtrix", "de": "Geschenk von Xtrix"},
  'smsPacks.kind.grant': {"en": "Added by Xtrix", "ru": "Начислено командой Xtrix", "cs": "Připsáno týmem Xtrix", "pl": "Dodane przez Xtrix", "de": "Von Xtrix gutgeschrieben"},
  'smsPacks.kind.spend': {"en": "SMS sent", "ru": "Отправка SMS", "cs": "Odeslaná SMS", "pl": "Wysłany SMS", "de": "SMS gesendet"},
  'smsPacks.kind.refund': {"en": "Returned: SMS not delivered", "ru": "Возврат: SMS не доставлена", "cs": "Vráceno: SMS nedoručena", "pl": "Zwrot: SMS niedostarczony", "de": "Erstattet: SMS nicht zugestellt"},
  'messaging.smsPacks': {"en": "Bought here in packs, paid once.", "ru": "Покупаются здесь пакетами, оплата разовая.", "cs": "Kupují se tady v balíčcích, platí se jednorázově.", "pl": "Kupuje się je tutaj w pakietach, płatność jednorazowa.", "de": "Hier in Paketen erhältlich, einmalige Zahlung."},
  'messaging.perSms': {"en": "Price of one SMS", "ru": "Цена одной SMS", "cs": "Cena jedné SMS", "pl": "Cena jednego SMS-a", "de": "Preis pro SMS"},
}

export default translations


export type TranslationKey =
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
  | 'pilot.blocked'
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
  | 'subscription.paidByOwner'
  | 'subscription.ownerPlanInactive'
  | 'unit.pcs'
  | 'unit.ml'
  | 'unit.l'
  | 'unit.g'
  | 'unit.kg'
  | 'unit.m'
  | 'unit.pack'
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
  | 'errors.subscriptionRequired'
  | 'errors.visitLimit'
  | 'time.seconds'
  | 'time.minutes'
  | 'validation.code.missing'
  | 'validation.code.empty'
  | 'validation.code.string_too_short'
  | 'validation.code.string_too_long'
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
  | 'business.publicBooking.ready'
  | 'business.publicBooking.notReady'
  | 'business.publicBooking.servicesReady'
  | 'business.publicBooking.servicesMissing'
  | 'business.publicBooking.scheduleReady'
  | 'business.publicBooking.scheduleMissing'
  | 'business.publicBooking.setupServices'
  | 'business.publicBooking.setupSchedule'
  | 'business.publicBooking.disabledHint'
  | 'business.publicBooking.enabledNotReady'
  | 'booking.title'
  | 'booking.servicesTitle'
  | 'booking.noServices'
  | 'booking.priceOnRequest'
  | 'booking.unavailableTitle'
  | 'booking.unavailableText'
  | 'booking.contacts'
  | 'booking.noAccount'
  | 'booking.chooseService'
  | 'booking.multiHint'
  | 'booking.selectedServices'
  | 'booking.clearSelection'
  | 'booking.selectedCount'
  | 'booking.chainTotal'
  | 'booking.chainDuration'
  | 'booking.chainForOneMaster'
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
  | 'clientForm.healthcareRequired'
  | 'clientForm.healthcareRequiredDescription'
  | 'specialistProfile.title'
  | 'specialistProfile.notFound'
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
  | 'clientWorkspace.notes'
  | 'clientWorkspace.noNotes'
  | 'clientWorkspace.notePlaceholder'
  | 'clientWorkspace.addNote'
  | 'clientWorkspace.deleteNoteConfirm'
  | 'clientWorkspace.noteError'
  | 'clientWorkspace.tags'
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
  | 'visits.addService'
  | 'visits.removeService'
  | 'visits.moveServiceUp'
  | 'visits.moveServiceDown'
  | 'visits.chainHint'
  | 'visits.moreOptions'
  | 'visits.moreOptionsHint'
  | 'visits.created'
  | 'visits.openVisit'
  | 'visits.itemsIncomplete'
  | 'visits.chainTotal'
  | 'visits.chainDuration'
  | 'visits.chainEnd'
  | 'visits.selectPaymentMethod'
  | 'visits.paymentOther'
  | 'visits.clientList'
  | 'visits.clientSearch'
  | 'visits.searchClientPlaceholder'
  | 'visits.clientNotFound'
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
  | 'salary.remainingAmount'
  | 'salary.exceedsRemaining'
  | 'salary.paymentNotes'
  | 'salary.completed'
  | 'salary.pending'
  | 'salary.failed'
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
  | 'bookingManage.cutoffReached'
  | 'bookingManage.started'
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
  | 'audit.actorPlaceholder'
  | 'audit.actorInvalid'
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
  | 'audit.action.paymentPaid'
  | 'audit.action.paymentFailed'
  | 'audit.action.paymentRefunded'
  | 'audit.action.questionnaireSubmitted'
  | 'audit.action.clientUpdated'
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
  | 'visitor.sessions.title'
  | 'visitor.sessions.signOut'
  | 'visitor.sessions.everywhere'
  | 'visitor.sessions.everywhereTitle'
  | 'visitor.sessions.everywhereText'
  | 'landing.nav.clientCabinet'
  | 'visits.noShow'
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
  | 'channels.provider.bulkgate'
  | 'channels.field.application_id'
  | 'channels.field.application_token'
  | 'channels.reportUrl'

const translations: Record<TranslationKey, Record<'en' | 'ru' | 'cs', string>> = {
  "today.title": {"en": "Today's appointments", "ru": "Записи на сегодня", "cs": "Dnešní návštěvy"},
  "today.empty": {"en": "No appointments today", "ru": "На сегодня записей нет", "cs": "Dnes nejsou žádné návštěvy"},
  "today.noService": {"en": "Service not specified", "ru": "Услуга не указана", "cs": "Služba není uvedena"},
  "today.timeZone": {"en": "Business time zone", "ru": "Часовой пояс бизнеса", "cs": "Časové pásmo podniku"},
  "today.staffUnavailable": {"en": "Specialist names are unavailable. Appointments are still shown.", "ru": "Имена специалистов недоступны. Записи по-прежнему показаны.", "cs": "Jména specialistů nejsou dostupná. Návštěvy se nadále zobrazují."},
  "today.retryStaff": {"en": "Retry names", "ru": "Загрузить имена повторно", "cs": "Znovu načíst jména"},
  "today.now": {"en": "Now", "ru": "Сейчас", "cs": "Právě teď"},
  "today.next": {"en": "Next", "ru": "Следующий", "cs": "Další"},
  "today.notClosed": {"en": "Not closed", "ru": "Не закрыт", "cs": "Neuzavřeno"},
  "today.needsAttention": {"en": "Needs attention: {count} appointments ended but are not marked completed or cancelled", "ru": "Требует внимания: закончились, но не отмечены завершёнными или отменёнными — {count}", "cs": "Vyžaduje pozornost: skončily, ale nejsou označené jako dokončené nebo zrušené — {count}"},
  "today.closeFirst": {"en": "Close the first one", "ru": "Закрыть первый", "cs": "Uzavřít první"},
  "today.comingUp": {"en": "Coming up", "ru": "Ближайшие записи", "cs": "Nejbližší návštěvy"},
  "dashboard.overview": {"en": "Business overview", "ru": "Обзор бизнеса", "cs": "Přehled podnikání"},
  "dashboard.thisWeek": {"en": "This week", "ru": "Эта неделя", "cs": "Tento týden"},
  "dashboard.occupancy": {"en": "Occupancy level", "ru": "Уровень загрузки", "cs": "Úroveň obsazenosti"},
  "dashboard.topThisWeek": {"en": "Top services this week", "ru": "Топ услуг недели", "cs": "Top služby týdne"},
  "dashboard.noVisitsThisWeek": {"en": "No visits this week yet", "ru": "На этой неделе пока нет визитов", "cs": "Tento týden zatím žádné návštěvy"},
  "dashboard.visitsCount": {"en": "visits", "ru": "визитов", "cs": "návštěv"},
  "dashboard.visitHistory": {"en": "Visit history", "ru": "История визитов", "cs": "Historie návštěv"},
  "dashboard.openCalendar": {"en": "Open calendar", "ru": "Открыть календарь", "cs": "Otevřít kalendář"},
  'google.title': {"en": "Sign in with Google", "ru": "Вход через Google", "cs": "Přihlášení přes Google"},
  'google.failed': {"en": "Google sign-in failed. Please try again.", "ru": "Не удалось войти через Google. Попробуйте ещё раз.", "cs": "Přihlášení přes Google selhalo. Zkuste to znovu."},
  'google.unavailable': {"en": "Google sign-in is temporarily unavailable. You can still sign in with your password.", "ru": "Вход через Google временно недоступен. Можно войти с паролем.", "cs": "Přihlášení přes Google je dočasně nedostupné. Stále se můžete přihlásit heslem."},
  'google.linkRequired': {"en": "An account with this email already exists. Confirm your password to connect Google to that account.", "ru": "Аккаунт с этой почтой уже существует. Подтвердите пароль, чтобы подключить к нему Google.", "cs": "Účet s tímto e-mailem již existuje. Pro propojení s Google potvrďte heslo."},
  'google.password': {"en": "Your Xtrix account password", "ru": "Пароль вашего аккаунта Xtrix", "cs": "Heslo vašeho účtu Xtrix"},
  'google.linkConsent': {"en": "I want to connect this Google account to my existing Xtrix account.", "ru": "Я хочу подключить этот Google-аккаунт к моему существующему аккаунту Xtrix.", "cs": "Chci propojit tento účet Google se svým stávajícím účtem Xtrix."},
  'google.link': {"en": "Connect Google to my account", "ru": "Подключить Google к моему аккаунту", "cs": "Propojit Google s mým účtem"},
  'pilot.active': {"en": "CRM and AI are free until {date}: 300 visits and 50 AI requests per day.", "ru": "CRM и ИИ бесплатны до {date}: 300 визитов и 50 запросов ИИ в день.", "cs": "CRM a AI jsou zdarma do {date}: 300 návštěv a 50 požadavků AI denně."},
  'pilot.readOnly': {"en": "The trial has ended. Viewing is available until {date}; editing, AI and exports are disabled.", "ru": "Пробный период закончился. Просмотр доступен до {date}; изменения, ИИ и выгрузка отключены.", "cs": "Zkušební období skončilo. Prohlížení je možné do {date}; úpravy, AI a export jsou vypnuty."},
  'pilot.blocked': {"en": "Access to workspace data is paused until a subscription is activated.", "ru": "Доступ к данным кабинета закрыт до подключения подписки.", "cs": "Přístup k datům je pozastaven do aktivace předplatného."},
  'pilot.paymentUnavailable': {"en": "Online payment is not connected yet. No card is required and no payment will be charged during the pilot.", "ru": "Онлайн-оплата пока не подключена. Для пилота карта не нужна, списаний не будет.", "cs": "Online platby zatím nejsou připojeny. Pro pilot nepotřebujete kartu a nic se nestrhne."},
  'pilot.aiOptIn': {"en": "The first paid CRM month includes AI for free. After that, AI requires a separate subscription that you choose to activate; it will not turn paid automatically.", "ru": "Первый оплаченный месяц CRM включает ИИ бесплатно. Затем ИИ подключается отдельной подпиской по вашему выбору — автоматически платным он не станет.", "cs": "První placený měsíc CRM zahrnuje AI zdarma. Poté si AI aktivujete samostatným předplatným; automaticky se placeným nestane."},
  'pilot.unavailable': {"en": "This feature is not available in the pilot yet.", "ru": "Эта функция пока недоступна в пилоте.", "cs": "Tato funkce zatím není v pilotu dostupná."},
  'pilot.invitation': {"en": "The pilot is available by invitation. Sign in with Google using your invited email address.", "ru": "Пилот доступен по приглашению. Войдите через Google с приглашённым адресом почты.", "cs": "Pilot je dostupný na pozvání. Přihlaste se přes Google pomocí pozvaného e-mailu."},
  'pilot.emailUnavailable': {"en": "Email delivery is not connected yet. Password reset by email is currently unavailable.", "ru": "Отправка писем пока не подключена. Восстановление пароля по почте сейчас недоступно.", "cs": "Odesílání e-mailů zatím není připojeno. Obnovení hesla e-mailem není dostupné."},
  'pilot.unavailableTitle': {"en": "Not available yet", "ru": "Пока недоступно", "cs": "Zatím nedostupné"},
  'pilot.emailUnavailableTitle': {"en": "Email not connected", "ru": "Почта не подключена", "cs": "E-mail není připojen"},
  'pilot.aiSubscribe': {"en": "Activate a separate AI subscription to use the assistant.", "ru": "Для работы с помощником подключите отдельную подписку ИИ.", "cs": "Pro použití asistenta aktivujte samostatné předplatné AI."},
  'pricing.start': {"en": "Start", "ru": "Старт", "cs": "Start"},
  'pricing.standard': {"en": "Standard", "ru": "Стандарт", "cs": "Standard"},
  'pricing.business': {"en": "Business", "ru": "Бизнес", "cs": "Business"},
  'pricing.largeBusiness': {"en": "Large business", "ru": "Большой бизнес", "cs": "Velký podnik"},
  'pricing.product': {"en": "Choose a product", "ru": "Выберите продукт", "cs": "Vyberte produkt"},
  'pricing.more': {"en": "Show more", "ru": "Показать больше", "cs": "Zobrazit více"},
  'pricing.less': {"en": "Show less", "ru": "Скрыть", "cs": "Zobrazit méně"},
  'pricing.visits': {"en": "Up to {count} visits per month", "ru": "До {count} визитов в месяц", "cs": "Až {count} návštěv měsíčně"},
  'pricing.requests': {"en": "Up to {count} requests per day", "ru": "До {count} запросов в день", "cs": "Až {count} požadavků denně"},
  'pricing.empty': {"en": "No plans are available yet.", "ru": "Тарифы пока недоступны.", "cs": "Tarify zatím nejsou k dispozici."},
  'pricing.try': {"en": "Try free for 7 days", "ru": "Попробовать 7 дней бесплатно", "cs": "Vyzkoušet 7 dní zdarma"},
  'pricing.trial': {"en": "7 days of CRM and AI without a card: 300 visits and 50 AI requests per day. CRM and AI are separate subscriptions.", "ru": "7 дней CRM и ИИ без карты: 300 визитов и 50 запросов ИИ в день. CRM и ИИ — отдельные подписки.", "cs": "7 dní CRM a AI bez karty: 300 návštěv a 50 požadavků AI denně. CRM a AI jsou samostatná předplatná."},
  'pilot.signupClosed': {"en": "Pilot registration is not open yet. Existing users can still sign in.", "ru": "Регистрация в пилот пока закрыта. Существующие пользователи могут войти.", "cs": "Registrace do pilotu zatím není otevřena. Stávající uživatelé se mohou přihlásit."},

  "loyalty.businessRequired": {"en": "Create your business first, the loyalty program belongs to it.", "ru": "Сначала создайте бизнес, программа лояльности привязана к нему.", "cs": "Nejprve vytvořte firmu, věrnostní program k ní patří."},
  "common.item": {"en": "Item", "ru": "Показатель", "cs": "Položka"},
  "common.value": {"en": "Value", "ru": "Значение", "cs": "Hodnota"},
  "subscription.paidByOwner": {"en": "Your plan is paid by the business owner, there is nothing to pay here.", "ru": "Ваш тариф оплачивает владелец бизнеса, здесь ничего платить не нужно.", "cs": "Váš tarif platí majitel firmy, zde nic platit nemusíte."},
  "subscription.ownerPlanInactive": {"en": "The business owner's subscription is not active right now. Ask them to renew it.", "ru": "Подписка владельца бизнеса сейчас не активна. Попросите его продлить её.", "cs": "Předplatné majitele firmy teď není aktivní. Požádejte ho o obnovení."},
  "unit.pcs": {"en": "pcs", "ru": "шт", "cs": "ks"},
  "unit.ml": {"en": "ml", "ru": "мл", "cs": "ml"},
  "unit.l": {"en": "l", "ru": "л", "cs": "l"},
  "unit.g": {"en": "g", "ru": "г", "cs": "g"},
  "unit.kg": {"en": "kg", "ru": "кг", "cs": "kg"},
  "unit.m": {"en": "m", "ru": "м", "cs": "m"},
  "unit.pack": {"en": "pack", "ru": "уп.", "cs": "bal."},
  "expenseCategory.rent": {"en": "Rent", "ru": "Аренда", "cs": "Nájem"},
  "expenseCategory.salaries": {"en": "Salaries", "ru": "Зарплаты", "cs": "Mzdy"},
  "expenseCategory.stock_purchase": {"en": "Stock purchase", "ru": "Закупка товаров", "cs": "Nákup zboží"},
  "expenseCategory.marketing": {"en": "Marketing", "ru": "Маркетинг", "cs": "Marketing"},
  "expenseCategory.utilities": {"en": "Utilities", "ru": "Коммунальные услуги", "cs": "Energie a služby"},
  "expenseCategory.subscriptions": {"en": "Services / Subscriptions", "ru": "Сервисы / Подписки", "cs": "Služby / Předplatné"},
  "expenseCategory.other": {"en": "Other", "ru": "Прочее", "cs": "Ostatní"},
  "expenseSource.salary_payment": {"en": "Salary payment", "ru": "Выплата зарплаты", "cs": "Výplata mzdy"},
  "plan.admin_up_to_3_employees": {"en": "Business: up to 3 employees", "ru": "Бизнес: до 3 сотрудников", "cs": "Firma: až 3 zaměstnanci"},
  "plan.admin_up_to_7_employees": {"en": "Business: up to 7 employees", "ru": "Бизнес: до 7 сотрудников", "cs": "Firma: až 7 zaměstnanců"},
  "plan.admin_up_to_15_employees": {"en": "Business: up to 15 employees", "ru": "Бизнес: до 15 сотрудников", "cs": "Firma: až 15 zaměstnanců"},
  "plan.admin_unlimited_monthly": {"en": "Business: unlimited (monthly)", "ru": "Бизнес: без ограничений (помесячно)", "cs": "Firma: neomezeně (měsíčně)"},
  "plan.admin_unlimited_yearly": {"en": "Business: unlimited (yearly)", "ru": "Бизнес: без ограничений (за год)", "cs": "Firma: neomezeně (ročně)"},
  "plan.solo_basic": {"en": "Solo Basic", "ru": "Solo Basic", "cs": "Solo Basic"},
  "plan.solo_pro": {"en": "Solo Pro", "ru": "Solo Pro", "cs": "Solo Pro"},
  "plan.features.admin_up_to_3_employees": {"en": "Up to 3 employees, all features", "ru": "До 3 сотрудников, все функции", "cs": "Až 3 zaměstnanci, všechny funkce"},
  "plan.features.admin_up_to_7_employees": {"en": "Up to 7 employees, all features", "ru": "До 7 сотрудников, все функции", "cs": "Až 7 zaměstnanců, všechny funkce"},
  "plan.features.admin_up_to_15_employees": {"en": "Up to 15 employees, all features", "ru": "До 15 сотрудников, все функции", "cs": "Až 15 zaměstnanců, všechny funkce"},
  "plan.features.admin_unlimited_monthly": {"en": "Unlimited employees, monthly billing, all features", "ru": "Без ограничений по сотрудникам, оплата помесячно, все функции", "cs": "Neomezeně zaměstnanců, měsíční platba, všechny funkce"},
  "plan.features.admin_unlimited_yearly": {"en": "Unlimited employees, yearly billing with bonus months, all features", "ru": "Без ограничений по сотрудникам, оплата за год с бонусными месяцами, все функции", "cs": "Neomezeně zaměstnanců, roční platba s bonusovými měsíci, všechny funkce"},
  "plan.features.solo_basic": {"en": "Schedule, online booking, clients", "ru": "Расписание, онлайн-запись, клиенты", "cs": "Rozvrh, online rezervace, klienti"},
  "plan.features.solo_pro": {"en": "Everything in Basic + reminders, reports, marketing", "ru": "Всё из Basic + напоминания, отчёты, маркетинг", "cs": "Vše z Basic + připomínky, přehledy, marketing"},
  "clientForm.existsPhone": {"en": "A client with this phone number is already in your list.", "ru": "Клиент с этим номером телефона уже есть в вашем списке.", "cs": "Klient s tímto telefonním číslem už ve vašem seznamu je."},
  "clientForm.existsEmail": {"en": "A client with this email is already in your list.", "ru": "Клиент с этим email уже есть в вашем списке.", "cs": "Klient s tímto e-mailem už ve vašem seznamu je."},
  "clientForm.existsNameBirth": {"en": "A client with this name and date of birth is already in your list.", "ru": "Клиент с таким именем и датой рождения уже есть в вашем списке.", "cs": "Klient s tímto jménem a datem narození už ve vašem seznamu je."},
  "clientForm.exists": {"en": "This client is already in your list.", "ru": "Этот клиент уже есть в вашем списке.", "cs": "Tento klient už ve vašem seznamu je."},
  "clientForm.openExisting": {"en": "Open the existing client", "ru": "Открыть существующего клиента", "cs": "Otevřít existujícího klienta"},
  "import.alreadyInList": {"en": "Already in your list", "ru": "Уже есть в вашем списке", "cs": "Už ve vašem seznamu"},
  "import.openClient": {"en": "Open", "ru": "Открыть", "cs": "Otevřít"},
  "login.twoFactorPrompt": {"en": "Two-factor authentication is on for this account. Enter the 6-digit code from your authenticator app.", "ru": "Для этого аккаунта включена двухфакторная аутентификация. Введите 6-значный код из приложения-аутентификатора.", "cs": "U tohoto účtu je zapnuté dvoufázové ověření. Zadejte 6místný kód z ověřovací aplikace."},
  "login.twoFactorCode": {"en": "Authentication code", "ru": "Код подтверждения", "cs": "Ověřovací kód"},
  "login.twoFactorWrong": {"en": "Wrong code, try again with a fresh one.", "ru": "Неверный код, попробуйте ещё раз со свежим кодом.", "cs": "Nesprávný kód, zkuste to znovu s novým kódem."},
  "login.twoFactorBack": {"en": "Use a different account", "ru": "Войти в другой аккаунт", "cs": "Použít jiný účet"},
  "login.twoFactorTelegram": {"en": "The Xtrix bot has sent a 6-digit code to your Telegram. Enter it here, it works for 5 minutes.", "ru": "Бот Xtrix прислал 6-значный код в ваш Telegram. Введите его здесь, он действует 5 минут.", "cs": "Bot Xtrix vám poslal do Telegramu 6místný kód. Zadejte ho sem, platí 5 minut."},
  "login.twoFactorResend": {"en": "Send a new code", "ru": "Прислать новый код", "cs": "Poslat nový kód"},
  "errors.tooManyRequests": {"en": "Too many requests. Try again in {wait}.", "ru": "Слишком много запросов. Повторите через {wait}.", "cs": "Příliš mnoho požadavků. Zkuste to znovu za {wait}."},
  "errors.tooManyRequestsLater": {"en": "Too many requests. Try again a bit later.", "ru": "Слишком много запросов. Повторите чуть позже.", "cs": "Příliš mnoho požadavků. Zkuste to o něco později."},
  "errors.loginThrottled": {"en": "Too many failed sign-in attempts. Try again in {wait}.", "ru": "Слишком много неудачных попыток входа. Повторите через {wait}.", "cs": "Příliš mnoho neúspěšných pokusů o přihlášení. Zkuste to znovu za {wait}."},
  "errors.loginThrottledLater": {"en": "Too many failed sign-in attempts. Try again a bit later.", "ru": "Слишком много неудачных попыток входа. Повторите чуть позже.", "cs": "Příliš mnoho neúspěšných pokusů o přihlášení. Zkuste to o něco později."},
  "errors.notFound": {"en": "Not found.", "ru": "Не найдено.", "cs": "Nenalezeno."},
  "errors.methodNotAllowed": {"en": "This action is not supported.", "ru": "Это действие не поддерживается.", "cs": "Tato akce není podporována."},
  "errors.subscriptionRequired": {"en": "This action is unavailable until a subscription is activated. Your data is kept.", "ru": "Это действие недоступно до подключения подписки. Ваши данные сохранены.", "cs": "Tato akce není dostupná do aktivace předplatného. Vaše data zůstávají uložena."},
  "errors.visitLimit": {"en": "The monthly limit of {limit} visits has been reached. Cancelled visits do not count.", "ru": "Достигнут месячный лимит: {limit} визитов. Отменённые визиты не учитываются.", "cs": "Byl dosažen měsíční limit {limit} návštěv. Zrušené návštěvy se nepočítají."},
  "time.seconds": {"en": "{n} s", "ru": "{n} с", "cs": "{n} s"},
  "time.minutes": {"en": "{n} min", "ru": "{n} мин", "cs": "{n} min"},
  "validation.code.missing": {"en": "Required field", "ru": "Обязательное поле", "cs": "Povinné pole"},
  "validation.code.empty": {"en": "This field can't be empty", "ru": "Поле не может быть пустым", "cs": "Pole nesmí být prázdné"},
  "validation.code.string_too_short": {"en": "At least {min_length} characters", "ru": "Минимальная длина — {min_length}", "cs": "Minimální délka je {min_length}"},
  "validation.code.string_too_long": {"en": "At most {max_length} characters", "ru": "Максимальная длина — {max_length}", "cs": "Maximální délka je {max_length}"},
  "validation.code.greater_than_equal": {"en": "Must be at least {ge}", "ru": "Должно быть не меньше {ge}", "cs": "Musí být alespoň {ge}"},
  "validation.code.greater_than": {"en": "Must be more than {gt}", "ru": "Должно быть больше {gt}", "cs": "Musí být větší než {gt}"},
  "validation.code.less_than_equal": {"en": "Must be at most {le}", "ru": "Должно быть не больше {le}", "cs": "Musí být nejvýše {le}"},
  "validation.code.less_than": {"en": "Must be less than {lt}", "ru": "Должно быть меньше {lt}", "cs": "Musí být menší než {lt}"},
  "validation.code.number": {"en": "Enter a number", "ru": "Введите число", "cs": "Zadejte číslo"},
  "validation.code.date": {"en": "Enter a valid date", "ru": "Введите корректную дату", "cs": "Zadejte platné datum"},
  "validation.code.date_out_of_range": {"en": "Date must be between {min} and {max}", "ru": "Дата должна быть между {min} и {max}", "cs": "Datum musí být mezi {min} a {max}"},
  "validation.code.invalid_time_range": {"en": "The end must be after the start and the visit no longer than 24 hours", "ru": "Конец должен быть позже начала, а визит не длиннее 24 часов", "cs": "Konec musí být po začátku a návštěva nejdéle 24 hodin"},
  "validation.code.end_before_start": {"en": "The end date can't be before the start date", "ru": "Дата окончания не может быть раньше даты начала", "cs": "Datum konce nemůže být před datem začátku"},
  "validation.code.weak_password": {"en": "Password is too weak: use 8+ characters with upper and lower case letters, a digit and a symbol", "ru": "Слабый пароль: нужно от 8 символов, заглавные и строчные буквы, цифра и спецсимвол", "cs": "Slabé heslo: alespoň 8 znaků, velká i malá písmena, číslice a speciální znak"},
  "validation.code.invalid_phone": {"en": "Invalid phone number, use the international format like +420123456789", "ru": "Неверный номер телефона, используйте международный формат, например +420123456789", "cs": "Neplatné telefonní číslo, použijte mezinárodní formát, např. +420123456789"},
  "validation.code.invalid_email": {"en": "Invalid email address", "ru": "Неверный адрес email", "cs": "Neplatná e-mailová adresa"},
  "validation.code.reserved_email_domain": {"en": "This email domain is reserved and cannot receive mail. Use a real address.", "ru": "Этот почтовый домен зарезервирован и не принимает письма. Укажите настоящий адрес.", "cs": "Tato e-mailová doména je vyhrazená a nepřijímá poštu. Zadejte skutečnou adresu."},
  "validation.code.invalid_birth_date": {"en": "Invalid date of birth", "ru": "Неверная дата рождения", "cs": "Neplatné datum narození"},
  "validation.code.invalid_currency": {"en": "Unknown currency, use an ISO code like EUR or CZK", "ru": "Неизвестная валюта, используйте ISO-код, например EUR или CZK", "cs": "Neznámá měna, použijte kód ISO, např. EUR nebo CZK"},
  "validation.code.invalid_timezone": {"en": "Unknown time zone", "ru": "Неизвестный часовой пояс", "cs": "Neznámé časové pásmo"},
  "validation.code.invalid_choice": {"en": "Choose one of: {allowed}", "ru": "Выберите одно из: {allowed}", "cs": "Vyberte jednu z možností: {allowed}"},
  "validation.code.payment_method_required": {"en": "Choose a payment method for a completed paid visit", "ru": "Выберите способ оплаты для завершённого платного визита", "cs": "U dokončené placené návštěvy vyberte způsob platby"},
  "validation.code.string_type": {"en": "Enter text", "ru": "Введите текст", "cs": "Zadejte text"},
  "validation.code.bool": {"en": "Choose yes or no", "ru": "Выберите да или нет", "cs": "Vyberte ano nebo ne"},
  "field.full_name": {"en": "Name", "ru": "Имя", "cs": "Jméno"},
  "field.name": {"en": "Name", "ru": "Название", "cs": "Název"},
  "field.email": {"en": "Email", "ru": "Email", "cs": "E-mail"},
  "field.phone": {"en": "Phone", "ru": "Телефон", "cs": "Telefon"},
  "field.password": {"en": "Password", "ru": "Пароль", "cs": "Heslo"},
  "field.birth_date": {"en": "Date of birth", "ru": "Дата рождения", "cs": "Datum narození"},
  "field.date_start": {"en": "Start", "ru": "Начало", "cs": "Začátek"},
  "field.date_end": {"en": "End", "ru": "Конец", "cs": "Konec"},
  "field.price": {"en": "Price", "ru": "Цена", "cs": "Cena"},
  "field.amount": {"en": "Amount", "ru": "Сумма", "cs": "Částka"},
  "field.quantity": {"en": "Quantity", "ru": "Количество", "cs": "Množství"},
  "field.base_salary": {"en": "Base salary", "ru": "Оклад", "cs": "Základní mzda"},
  "field.commission_rate": {"en": "Commission", "ru": "Комиссия", "cs": "Provize"},
  "field.currency": {"en": "Currency", "ru": "Валюта", "cs": "Měna"},
  "field.duration_minutes": {"en": "Duration", "ru": "Длительность", "cs": "Délka"},
  "field.unit": {"en": "Unit", "ru": "Единица", "cs": "Jednotka"},
  "validation.price": {"en": "Price must be zero or greater", "ru": "Цена должна быть не меньше нуля", "cs": "Cena musí být nezáporná"},
  "validation.salary": {"en": "Salary must be between 0 and 100000000", "ru": "Зарплата должна быть от 0 до 100000000", "cs": "Mzda musí být v rozmezí 0 až 100000000"},
  "validation.commission": {"en": "Commission must be between 0 and 100", "ru": "Комиссия должна быть от 0 до 100", "cs": "Provize musí být v rozmezí 0 až 100"},
  "validation.localTime": {"en": "This local time does not exist. Choose another time.", "ru": "Такого местного времени не существует. Выберите другое время.", "cs": "Tento místní čas neexistuje. Vyberte jiný čas."},
  "validation.visitEnd": {"en": "End time must be after start time", "ru": "Конец визита должен быть позже начала", "cs": "Čas konce musí být pozdější než čas začátku"},
  "visits.savedLoyaltyWarning": {"en": "Visit saved. Loyalty points could not be applied. Check the balance before trying again from the saved visit.", "ru": "Визит сохранён, но списать бонусы не удалось. Проверьте баланс перед повторной попыткой в сохранённом визите.", "cs": "Návštěva byla uložena, ale věrnostní body se nepodařilo uplatnit. Před dalším pokusem v uložené návštěvě zkontrolujte zůstatek."},

  "pagination.previous": {"en": "Previous", "ru": "Назад", "cs": "Předchozí"},
  "pagination.next": {"en": "Next", "ru": "Далее", "cs": "Další"},
  "pagination.range": {"en": "Showing {start}–{end} of {total} results", "ru": "Показано {start}–{end} из {total}", "cs": "Zobrazeno {start}–{end} z {total} záznamů"},
  "pagination.perPage": {"en": "Per page:", "ru": "На странице:", "cs": "Na stránku:"},
  "pagination.label": {"en": "Pagination", "ru": "Страницы", "cs": "Stránkování"},

  "clientForm.fullName": {"en": "Full Name", "ru": "Полное имя", "cs": "Jméno a příjmení"},
  "clientForm.birthDate": {"en": "Date of Birth", "ru": "Дата рождения", "cs": "Datum narození"},
  "clientForm.gender": {"en": "Gender", "ru": "Пол", "cs": "Pohlaví"},
  "clientForm.select": {"en": "Select...", "ru": "Выберите...", "cs": "Vyberte..."},
  "clientForm.phoneHint": {"en": "Enter phone number in international format (e.g., +420 123 456 789)", "ru": "Введите телефон в международном формате (например, +420 123 456 789)", "cs": "Zadejte telefon v mezinárodním formátu (např. +420 123 456 789)"},
  "clientForm.emailHint": {"en": "Enter a valid email address", "ru": "Введите корректный email", "cs": "Zadejte platnou e-mailovou adresu"},
  "clientForm.pregnancy": {"en": "Pregnancy", "ru": "Беременность", "cs": "Těhotenství"},
  "clientForm.personalNotes": {"en": "Personal Notes", "ru": "Личные заметки", "cs": "Osobní poznámky"},
  "clientForm.personalNotesPlaceholder": {"en": "e.g., doesn't like loud sounds, prefers silence", "ru": "Например, не любит громкие звуки, предпочитает тишину", "cs": "Např. nemá rád hlasité zvuky, dává přednost tichu"},
  "clientForm.create": {"en": "Create Client", "ru": "Создать клиента", "cs": "Vytvořit klienta"},
  "clientForm.update": {"en": "Update Client", "ru": "Сохранить клиента", "cs": "Uložit klienta"},
  "clientForm.nameRequired": {"en": "Full Name is required", "ru": "Укажите полное имя", "cs": "Zadejte jméno a příjmení"},
  "clientForm.invalidEmail": {"en": "Invalid email format", "ru": "Неверный формат email", "cs": "Neplatná e-mailová adresa"},
  "clientForm.invalidPhone": {"en": "Invalid phone number format", "ru": "Неверный формат телефона", "cs": "Neplatné telefonní číslo"},
  "clientForm.saveError": {"en": "Failed to save client", "ru": "Не удалось сохранить клиента", "cs": "Klienta se nepodařilo uložit"},
  "business.title": {"en": "My Business", "ru": "Мой бизнес", "cs": "Můj podnik"},
  "business.create": {"en": "Create Business", "ru": "Создать бизнес", "cs": "Vytvořit podnik"},
  "business.edit": {"en": "Edit Business", "ru": "Редактировать бизнес", "cs": "Upravit podnik"},
  "business.update": {"en": "Update Business", "ru": "Сохранить бизнес", "cs": "Uložit podnik"},
  "business.name": {"en": "Business Name", "ru": "Название бизнеса", "cs": "Název podniku"},
  "business.type": {"en": "Business Type", "ru": "Тип бизнеса", "cs": "Typ podniku"},
  "business.address": {"en": "Address", "ru": "Адрес", "cs": "Adresa"},
  "business.description": {"en": "Description", "ru": "Описание", "cs": "Popis"},
  "business.currency": {"en": "Currency", "ru": "Валюта", "cs": "Měna"},
  "business.empty": {"en": "You don't have a business yet.", "ru": "У вас пока нет бизнеса.", "cs": "Zatím nemáte žádný podnik."},
  "business.namePlaceholder": {"en": "e.g., My Beauty Salon", "ru": "Например, мой салон красоты", "cs": "Např. můj kosmetický salon"},
  "business.addressPlaceholder": {"en": "Business address", "ru": "Адрес бизнеса", "cs": "Adresa podniku"},
  "business.descriptionPlaceholder": {"en": "Business description", "ru": "Описание бизнеса", "cs": "Popis podniku"},
  "business.saveError": {"en": "Failed to save business", "ru": "Не удалось сохранить бизнес", "cs": "Podnik se nepodařilo uložit"},
  "business.assistant": {"en": "Assistant", "ru": "Помощник", "cs": "Asistent"},
  "business.assistantHint": {"en": "The assistant in the app goes by this name. Leave it empty for the default name in each user's language.", "ru": "Так помощника зовут в приложении. Оставьте пустым — будет имя по умолчанию на языке каждого пользователя.", "cs": "Takto se asistent v aplikaci jmenuje. Když pole necháte prázdné, použije se výchozí jméno v jazyce každého uživatele."},
  "business.assistantName": {"en": "Assistant name", "ru": "Имя помощника", "cs": "Jméno asistenta"},
  "business.assistantGender": {"en": "Gender in phrases", "ru": "Род в фразах", "cs": "Rod ve větách"},
  "business.assistantGender.female": {"en": "Female (she)", "ru": "Женский (записала)", "cs": "Ženský (zapsala)"},
  "business.assistantGender.male": {"en": "Male (he)", "ru": "Мужской (записал)", "cs": "Mužský (zapsal)"},
  "business.assistantGender.neuter": {"en": "Neuter (it)", "ru": "Средний (записало)", "cs": "Střední (zapsalo)"},
  "business.assistantDefault": {"en": "default", "ru": "по умолчанию", "cs": "výchozí"},
  "business.assistantNameTooLong": {"en": "Up to 30 characters", "ru": "Не больше 30 символов", "cs": "Nejvýše 30 znaků"},
  "business.assistantNameInvalid": {"en": "No line breaks or special characters", "ru": "Без переносов строк и спецсимволов", "cs": "Bez zalomení řádků a speciálních znaků"},
  "business.publicBooking.title": {"en": "Online booking link", "ru": "Ссылка на онлайн-запись", "cs": "Odkaz na online rezervaci"},
  "business.publicBooking.description": {"en": "Share this link with clients so they can book without an account.", "ru": "Поделитесь ссылкой с клиентами — они смогут записаться без аккаунта.", "cs": "Sdílejte odkaz s klienty — mohou se rezervovat bez účtu."},
  "business.publicBooking.enabled": {"en": "Online booking is on", "ru": "Онлайн-запись включена", "cs": "Online rezervace je zapnutá"},
  "business.publicBooking.disabled": {"en": "Online booking is off", "ru": "Онлайн-запись выключена", "cs": "Online rezervace je vypnutá"},
  "business.publicBooking.enable": {"en": "Turn on booking", "ru": "Включить запись", "cs": "Zapnout rezervace"},
  "business.publicBooking.disable": {"en": "Turn off booking", "ru": "Выключить запись", "cs": "Vypnout rezervace"},
  "business.publicBooking.saving": {"en": "Saving…", "ru": "Сохраняю…", "cs": "Ukládám…"},
  "business.publicBooking.saveError": {"en": "Couldn't change the booking link", "ru": "Не удалось изменить ссылку записи", "cs": "Odkaz rezervace se nepodařilo změnit"},
  "business.publicBooking.link": {"en": "Public link", "ru": "Публичная ссылка", "cs": "Veřejný odkaz"},
  "business.publicBooking.copy": {"en": "Copy link", "ru": "Скопировать ссылку", "cs": "Kopírovat odkaz"},
  "business.publicBooking.copied": {"en": "Copied", "ru": "Скопировано", "cs": "Zkopírováno"},
  "business.publicBooking.copyError": {"en": "Couldn't copy — select the link and copy it manually", "ru": "Не удалось скопировать — выделите ссылку и скопируйте вручную", "cs": "Kopírování se nepodařilo — odkaz vyberte a zkopírujte ručně"},
  "business.publicBooking.ready": {"en": "Ready to accept bookings", "ru": "Ссылка готова принимать записи", "cs": "Odkaz může přijímat rezervace"},
  "business.publicBooking.notReady": {"en": "Not ready for bookings yet", "ru": "Ссылка пока не готова к записи", "cs": "Odkaz zatím není připraven k rezervacím"},
  "business.publicBooking.servicesReady": {"en": "There is a bookable service with a master", "ru": "Есть активная услуга с мастером", "cs": "Existuje aktivní služba se specialistou"},
  "business.publicBooking.servicesMissing": {"en": "No active service with a duration and a master", "ru": "Нет активной услуги с длительностью и мастером", "cs": "Chybí aktivní služba s délkou a specialistou"},
  "business.publicBooking.scheduleReady": {"en": "The master has working hours", "ru": "У мастера заполнен график", "cs": "Specialista má vyplněný rozvrh"},
  "business.publicBooking.scheduleMissing": {"en": "The master has no working hours", "ru": "У мастера нет рабочего графика", "cs": "Specialista nemá pracovní rozvrh"},
  "business.publicBooking.setupServices": {"en": "Set up services", "ru": "Настроить услуги", "cs": "Nastavit služby"},
  "business.publicBooking.setupSchedule": {"en": "Set up working hours", "ru": "Настроить график", "cs": "Nastavit rozvrh"},
  "business.publicBooking.disabledHint": {"en": "Guests opening the link see that booking is unavailable.", "ru": "Гости по ссылке увидят, что запись недоступна.", "cs": "Hosté přes odkaz uvidí, že rezervace není dostupná."},
  "business.publicBooking.enabledNotReady": {"en": "The link is on, but guests won't see any free times until the checklist is complete.", "ru": "Ссылка включена, но свободных окон не будет, пока не выполнены условия выше.", "cs": "Odkaz je zapnutý, ale hosté neuvidí volné termíny, dokud nebudou podmínky splněné."},
  "booking.title": {"en": "Online booking", "ru": "Онлайн-запись", "cs": "Online rezervace"},
  "booking.servicesTitle": {"en": "Services and prices", "ru": "Услуги и цены", "cs": "Služby a ceny"},
  "booking.noServices": {"en": "Online booking is not available yet. Please contact the salon directly.", "ru": "Онлайн-запись пока недоступна. Свяжитесь с салоном напрямую.", "cs": "Online rezervace zatím není dostupná. Kontaktujte prosím salon přímo."},
  "booking.priceOnRequest": {"en": "Price on request", "ru": "Цена по запросу", "cs": "Cena na vyžádání"},
  "booking.unavailableTitle": {"en": "Booking link is not active", "ru": "Ссылка на запись неактивна", "cs": "Odkaz pro rezervaci není aktivní"},
  "booking.unavailableText": {"en": "Check the address or contact the salon. If the salon sent you this link, online booking may be turned off.", "ru": "Проверьте адрес или свяжитесь с салоном. Если ссылку прислал салон, онлайн-запись может быть выключена.", "cs": "Zkontrolujte adresu nebo kontaktujte salon. Pokud vám odkaz poslal salon, online rezervace může být vypnutá."},
  "booking.contacts": {"en": "Contacts", "ru": "Контакты", "cs": "Kontakty"},
  "booking.noAccount": {"en": "No account needed", "ru": "Без регистрации и пароля", "cs": "Bez registrace a hesla"},
  "booking.chooseService": {"en": "Choose a service", "ru": "Выберите услугу", "cs": "Vyberte službu"},
  "booking.multiHint": {"en": "You can pick several services — they run one after another.", "ru": "Можно выбрать несколько услуг — они идут одна за другой.", "cs": "Můžete vybrat několik služeb — půjdou jedna po druhé."},
  "booking.selectedServices": {"en": "Selected services", "ru": "Выбранные услуги", "cs": "Vybrané služby"},
  "booking.clearSelection": {"en": "Clear", "ru": "Очистить", "cs": "Vymazat"},
  "booking.selectedCount": {"en": "{n} selected", "ru": "Выбрано: {n}", "cs": "Vybráno: {n}"},
  "booking.chainTotal": {"en": "Total", "ru": "Итого", "cs": "Celkem"},
  "booking.chainDuration": {"en": "Total duration", "ru": "Общая длительность", "cs": "Celková délka"},
  "booking.chainForOneMaster": {"en": "All selected services are performed by one master, back to back.", "ru": "Все выбранные услуги выполняет один мастер подряд.", "cs": "Všechny vybrané služby provádí jeden specialista po sobě."},
  "booking.chooseMaster": {"en": "Choose a master", "ru": "Выберите мастера", "cs": "Vyberte specialistu"},
  "booking.chooseTime": {"en": "Choose a date and time", "ru": "Выберите дату и время", "cs": "Vyberte datum a čas"},
  "booking.anyMaster": {"en": "Any available master", "ru": "Любой свободный мастер", "cs": "Jakýkoli volný specialista"},
  "booking.noStaff": {"en": "No masters are available for this service right now.", "ru": "Для этой услуги сейчас нет доступных мастеров.", "cs": "Pro tuto službu nyní nejsou dostupní žádní specialisté."},
  "booking.noSlots": {"en": "No free times in the next two weeks.", "ru": "В ближайшие две недели свободных окон нет.", "cs": "V příštích dvou týdnech nejsou volné termíny."},
  "booking.onlyFreeTimes": {"en": "Only free times are shown.", "ru": "Показаны только свободные окна.", "cs": "Zobrazeny jsou pouze volné termíny."},
  "booking.timezone": {"en": "Salon time zone", "ru": "Часовой пояс салона", "cs": "Časové pásmo salonu"},
  "booking.back": {"en": "Back", "ru": "Назад", "cs": "Zpět"},
  "booking.yourDetails": {"en": "Your details", "ru": "Ваши данные", "cs": "Vaše údaje"},
  "booking.contactHint": {"en": "Leave a phone, an email or both — one contact is enough.", "ru": "Оставьте телефон, email или оба — достаточно одного контакта.", "cs": "Zanechte telefon, e-mail nebo obojí — stačí jeden kontakt."},
  "booking.nameRequired": {"en": "Enter your name", "ru": "Укажите имя", "cs": "Zadejte své jméno"},
  "booking.contactRequired": {"en": "Enter a phone number or an email", "ru": "Укажите телефон или email", "cs": "Zadejte telefon nebo e-mail"},
  "booking.invalidEmail": {"en": "Check the email address", "ru": "Проверьте адрес email", "cs": "Zkontrolujte e-mailovou adresu"},
  "booking.invalidPhone": {"en": "Check the phone number", "ru": "Проверьте номер телефона", "cs": "Zkontrolujte telefonní číslo"},
  "booking.phoneHint": {"en": "International format, e.g. +420777123456", "ru": "Международный формат, например +420777123456", "cs": "Mezinárodní formát, např. +420777123456"},
  "booking.processingConsent": {"en": "I agree that the salon may process my details to create and manage this booking.", "ru": "Согласен(на), что салон обработает мои данные для создания записи и связи со мной.", "cs": "Souhlasím, aby salon zpracoval mé údaje pro vytvoření rezervace a kontakt se mnou."},
  "booking.processingConsentRequired": {"en": "Please agree to the processing of your details", "ru": "Подтвердите согласие на обработку данных", "cs": "Potvrďte souhlas se zpracováním údajů"},
  "booking.marketingConsent": {"en": "I agree to receive offers and news from the salon. Optional.", "ru": "Согласен(на) получать предложения и новости салона. Необязательно.", "cs": "Souhlasím se zasíláním nabídek a novinek salonu. Nepovinné."},
  "booking.continue": {"en": "Continue", "ru": "Продолжить", "cs": "Pokračovat"},
  "booking.summary": {"en": "Check your booking", "ru": "Проверьте запись", "cs": "Zkontrolujte rezervaci"},
  "booking.service": {"en": "Service", "ru": "Услуга", "cs": "Služba"},
  "booking.master": {"en": "Master", "ru": "Мастер", "cs": "Specialista"},
  "booking.dateTime": {"en": "Date and time", "ru": "Дата и время", "cs": "Datum a čas"},
  "booking.price": {"en": "Price", "ru": "Стоимость", "cs": "Cena"},
  "booking.contact": {"en": "Contact", "ru": "Контакт", "cs": "Kontakt"},
  "booking.confirm": {"en": "Confirm booking", "ru": "Подтвердить запись", "cs": "Potvrdit rezervaci"},
  "booking.submitting": {"en": "Sending...", "ru": "Отправляем...", "cs": "Odesílám..."},
  "booking.chooseAnotherTime": {"en": "Choose another time", "ru": "Выбрать другое время", "cs": "Vybrat jiný čas"},
  "booking.waitlist.cta": {"en": "Join the waitlist", "ru": "Встать в лист ожидания", "cs": "Zařadit se na seznam čekatelů"},
  "booking.waitlist.noSlotsHint": {"en": "You can leave a request — the salon will email you if a matching time frees up.", "ru": "Можно оставить заявку — салон напишет на email, если подходящее время освободится.", "cs": "Můžete zanechat žádost — salon vám napíše e-mailem, když se uvolní vhodný termín."},
  "booking.waitlist.title": {"en": "Waitlist request", "ru": "Заявка в лист ожидания", "cs": "Žádost do seznamu čekatelů"},
  "booking.waitlist.notBooking": {"en": "This is not a booking and does not hold a time.", "ru": "Это не запись и не резерв времени.", "cs": "Toto není rezervace ani rezervace času."},
  "booking.waitlist.explanation": {"en": "If a suitable slot frees up, you may get a time-limited offer by email. The time is not held for you until you accept it.", "ru": "Если подходящее окно освободится, на email придёт предложение с ограниченным сроком. До подтверждения время за вами не закреплено.", "cs": "Když se uvolní vhodný termín, přijde vám e-mailem nabídka s omezenou platností. Do potvrzení není čas pro vás blokován."},
  "booking.waitlist.join": {"en": "Send request", "ru": "Отправить заявку", "cs": "Odeslat žádost"},
  "booking.waitlist.decline": {"en": "Don't join", "ru": "Отказаться", "cs": "Nezařazovat se"},
  "booking.waitlist.joinedTitle": {"en": "Request saved", "ru": "Заявка сохранена", "cs": "Žádost uložena"},
  "booking.waitlist.joinedText": {"en": "The salon will see your preferences. If a matching time frees up, you may receive an email with a time-limited offer.", "ru": "Салон увидит ваши пожелания. Если подходящее время освободится, вы можете получить письмо с предложением на ограниченный срок.", "cs": "Salon uvidí vaše preference. Pokud se uvolní vhodný termín, můžete dostat e-mail s nabídkou na omezenou dobu."},
  "booking.waitlist.leave": {"en": "Leave the waitlist", "ru": "Убрать заявку", "cs": "Odebrat žádost"},
  "booking.waitlist.leftTitle": {"en": "You left the waitlist", "ru": "Вы убрали заявку", "cs": "Žádost byla odebrána"},
  "booking.waitlist.leftText": {"en": "No new offers will be sent for this request.", "ru": "Новые предложения по этой заявке приходить не будут.", "cs": "Pro tuto žádost už nebudou chodit nové nabídky."},
  "booking.waitlist.emailRequired": {"en": "Enter an email to receive an offer", "ru": "Укажите email, чтобы получить предложение", "cs": "Zadejte e-mail pro zaslání nabídky"},
  "booking.waitlist.dateRange": {"en": "Check the preferred dates", "ru": "Проверьте желаемые даты", "cs": "Zkontrolujte požadované termíny"},
  "booking.waitlist.timePreference": {"en": "Preferred time of day", "ru": "Желаемое время", "cs": "Preferovaný čas"},
  "booking.waitlist.timeAny": {"en": "Any time", "ru": "Любое", "cs": "Jakýkoli"},
  "booking.waitlist.timeMorning": {"en": "Morning (before 12)", "ru": "Утро (до 12)", "cs": "Ráno (do 12)"},
  "booking.waitlist.timeAfternoon": {"en": "Afternoon (12–17)", "ru": "День (12–17)", "cs": "Odpoledne (12–17)"},
  "booking.waitlist.timeEvening": {"en": "Evening (after 17)", "ru": "Вечер (после 17)", "cs": "Večer (po 17)"},
  "booking.waitlist.dateFrom": {"en": "Earliest date", "ru": "Дата с", "cs": "Datum od"},
  "booking.waitlist.dateTo": {"en": "Latest date", "ru": "Дата по", "cs": "Datum do"},
  "booking.waitlist.processingConsent": {"en": "I agree that the salon may process my details to contact me about this waitlist request.", "ru": "Согласен(на), что салон обработает мои данные, чтобы связаться со мной по этой заявке.", "cs": "Souhlasím, aby salon zpracoval mé údaje pro kontakt ohledně této žádosti."},
  "waitlist.title": {"en": "Waitlist", "ru": "Лист ожидания", "cs": "Seznam čekatelů"},
  "waitlist.subtitle": {"en": "Requests are preferences, not bookings. When a slot frees up, matching guests receive a time-limited offer by email.", "ru": "Заявки — это пожелания, а не записи. Когда окно освобождается, подходящие гости получают письмо с предложением на ограниченный срок.", "cs": "Žádosti jsou preference, ne rezervace. Když se uvolní termín, vhodní hosté dostanou e-mailem nabídku s omezenou platností."},
  "waitlist.filter.status": {"en": "Status", "ru": "Статус", "cs": "Stav"},
  "waitlist.filter.service": {"en": "Service", "ru": "Услуга", "cs": "Služba"},
  "waitlist.filter.anyService": {"en": "All services", "ru": "Все услуги", "cs": "Všechny služby"},
  "waitlist.filter.dateFrom": {"en": "Preferences from", "ru": "Пожелания с", "cs": "Preference od"},
  "waitlist.filter.dateTo": {"en": "Preferences to", "ru": "Пожелания по", "cs": "Preference do"},
  "waitlist.filter.reset": {"en": "Reset filters", "ru": "Сбросить фильтры", "cs": "Zrušit filtry"},
  "waitlist.status.all": {"en": "All statuses", "ru": "Все статусы", "cs": "Všechny stavy"},
  "waitlist.status.active": {"en": "Active", "ru": "Активна", "cs": "Aktivní"},
  "waitlist.status.cancelled": {"en": "Closed", "ru": "Закрыта", "cs": "Uzavřená"},
  "waitlist.status.fulfilled": {"en": "Booked", "ru": "Записана", "cs": "Rezervovaná"},
  "waitlist.offer.pending": {"en": "Offer waiting", "ru": "Ожидает ответа", "cs": "Nabídka čeká"},
  "waitlist.offer.accepted": {"en": "Offer accepted", "ru": "Предложение принято", "cs": "Nabídka přijata"},
  "waitlist.offer.declined": {"en": "Offer declined", "ru": "Предложение отклонено", "cs": "Nabídka odmítnuta"},
  "waitlist.offer.expired": {"en": "Offer expired", "ru": "Предложение истекло", "cs": "Nabídka vypršela"},
  "waitlist.offer.conflict": {"en": "Time taken", "ru": "Время занято", "cs": "Čas obsazen"},
  "waitlist.empty": {"en": "No waitlist requests match these filters.", "ru": "По этим фильтрам заявок нет.", "cs": "Těmto filtrům neodpovídají žádné žádosti."},
  "waitlist.table.guest": {"en": "Guest", "ru": "Гость", "cs": "Host"},
  "waitlist.table.preferences": {"en": "Preferences", "ru": "Пожелания", "cs": "Preference"},
  "waitlist.table.offer": {"en": "Latest offer", "ru": "Последнее предложение", "cs": "Poslední nabídka"},
  "waitlist.table.created": {"en": "Created", "ru": "Создана", "cs": "Vytvořeno"},
  "waitlist.table.actions": {"en": "Actions", "ru": "Действия", "cs": "Akce"},
  "waitlist.table.expires": {"en": "Expires", "ru": "Действует до", "cs": "Platí do"},
  "waitlist.table.noOffer": {"en": "No offers yet", "ru": "Предложений ещё не было", "cs": "Zatím žádná nabídka"},
  "waitlist.cancel": {"en": "Close request", "ru": "Закрыть заявку", "cs": "Uzavřít žádost"},
  "waitlist.cancelConfirm": {"en": "Close this waitlist request? No new offers will be sent.", "ru": "Закрыть эту заявку? Новые предложения приходить не будут.", "cs": "Uzavřít tuto žádost? Nové nabídky už nebudou zasílány."},
  "waitlistOffer.title": {"en": "Waitlist offer", "ru": "Предложение из листа ожидания", "cs": "Nabídka ze seznamu čekatelů"},
  "waitlistOffer.subtitle": {"en": "A free time matched your waitlist request. Review it and confirm if it suits you.", "ru": "Освободилось время по вашей заявке в листе ожидания. Проверьте его и подтвердите, если подходит.", "cs": "Uvolnil se čas odpovídající vaší žádosti. Zkontrolujte jej a potvrďte, pokud vám vyhovuje."},
  "waitlistOffer.unavailableTitle": {"en": "Offer is not available", "ru": "Предложение недоступно", "cs": "Nabídka není dostupná"},
  "waitlistOffer.unavailableText": {"en": "The link is invalid, has expired, or the offer was already answered. Ask the salon to add you to the waitlist again.", "ru": "Ссылка недействительна, истекла или на предложение уже ответили. Попросите салон добавить вас в лист ожидания снова.", "cs": "Odkaz je neplatný, vypršel nebo už na nabídku bylo odpovězeno. Požádejte salon, aby vás znovu zařadil do seznamu čekatelů."},
  "waitlistOffer.loadError": {"en": "Couldn't load the offer", "ru": "Не удалось загрузить предложение", "cs": "Nabídku se nepodařilo načíst"},
  "waitlistOffer.notReserved": {"en": "This time is not reserved for you. It stays open to everyone until you accept the offer.", "ru": "Это время за вами не закреплено. Оно остаётся свободным для всех, пока вы не примете предложение.", "cs": "Tento čas pro vás není blokován. Zůstává volný pro všechny, dokud nabídku nepřijmete."},
  "waitlistOffer.expires": {"en": "Offer valid until", "ru": "Предложение действует до", "cs": "Nabídka platí do"},
  "waitlistOffer.accept": {"en": "Book this time", "ru": "Записаться на это время", "cs": "Rezervovat tento čas"},
  "waitlistOffer.accepting": {"en": "Booking...", "ru": "Записываю...", "cs": "Rezervuji..."},
  "waitlistOffer.decline": {"en": "Not this time", "ru": "Не подходит", "cs": "Tentokrát ne"},
  "waitlistOffer.declining": {"en": "Sending...", "ru": "Отправляю...", "cs": "Odesílám..."},
  "waitlistOffer.acceptedTitle": {"en": "You are booked", "ru": "Вы записаны", "cs": "Rezervace potvrzena"},
  "waitlistOffer.acceptedText": {"en": "The time is now yours. The salon will contact you using the details from your waitlist request.", "ru": "Время закреплено за вами. Салон свяжется с вами по контактам из заявки.", "cs": "Čas je nyní váš. Salon vás bude kontaktovat na údaje z vaší žádosti."},
  "waitlistOffer.declinedTitle": {"en": "Offer declined", "ru": "Предложение отклонено", "cs": "Nabídka odmítnuta"},
  "waitlistOffer.declinedText": {"en": "Your waitlist request stays active, and you may receive another offer if a suitable time frees up.", "ru": "Заявка в листе ожидания остаётся активной — вы можете получить новое предложение, если подходящее время освободится.", "cs": "Vaše žádost zůstává aktivní a můžete dostat další nabídku, když se uvolní vhodný čas."},
  "waitlistOffer.closedText": {"en": "This offer can no longer be accepted. Ask the salon if you would like to join the waitlist again.", "ru": "Это предложение больше нельзя принять. Спросите салон, если хотите снова встать в лист ожидания.", "cs": "Tuto nabídku už nelze přijmout. Pokud se chcete znovu zařadit, kontaktujte salon."},
  "waitlistOffer.actionError": {"en": "Couldn't complete the action. Try again.", "ru": "Не удалось выполнить действие. Попробуйте ещё раз.", "cs": "Akci se nepodařilo dokončit. Zkuste to znovu."},
  "waitlistOffer.status.accepted": {"en": "Offer already accepted", "ru": "Предложение уже принято", "cs": "Nabídka již přijata"},
  "waitlistOffer.status.declined": {"en": "Offer declined", "ru": "Предложение отклонено", "cs": "Nabídka odmítnuta"},
  "waitlistOffer.status.expired": {"en": "Offer expired", "ru": "Предложение истекло", "cs": "Nabídka vypršela"},
  "waitlistOffer.status.conflict": {"en": "Time is already taken", "ru": "Время уже занято", "cs": "Čas je již obsazen"},
  "waitlistOffer.status.cancelled": {"en": "Offer cancelled", "ru": "Предложение отменено", "cs": "Nabídka zrušena"},
  "booking.successTitle": {"en": "You are booked", "ru": "Вы записаны", "cs": "Rezervace potvrzena"},
  "booking.successText": {"en": "The salon will contact you using the details you left. No email confirmation is sent automatically.", "ru": "Салон свяжется с вами по оставленным контактам. Письмо-подтверждение автоматически не отправляется.", "cs": "Salon vás bude kontaktovat na uvedené údaje. Potvrzovací e-mail se automaticky neposílá."},
  "booking.bookingNumber": {"en": "Booking number", "ru": "Номер записи", "cs": "Číslo rezervace"},
  "booking.newBooking": {"en": "Book another time", "ru": "Записаться ещё раз", "cs": "Rezervovat další termín"},
  "booking.manageLink": {"en": "Manage this booking", "ru": "Управление записью", "cs": "Spravovat rezervaci"},
  "booking.manageHint": {"en": "Save this link: you can confirm, reschedule or cancel the visit there.", "ru": "Сохраните ссылку: по ней можно подтвердить, перенести или отменить визит.", "cs": "Uložte si odkaz: můžete tam návštěvu potvrdit, přeložit nebo zrušit."},
  "booking.depositTermsTitle": {"en": "Deposit to confirm", "ru": "Предоплата для подтверждения", "cs": "Záloha pro potvrzení"},
  "booking.depositFixed": {"en": "Fixed deposit", "ru": "Фиксированная предоплата", "cs": "Pevná záloha"},
  "booking.depositPercent": {"en": "{n}% of the price", "ru": "{n}% от стоимости", "cs": "{n} % z ceny"},
  "booking.depositAmount": {"en": "Deposit now", "ru": "Предоплата", "cs": "Záloha"},
  "booking.remainingAmount": {"en": "Remaining at the salon", "ru": "Остаток в салоне", "cs": "Zbytek v salonu"},
  "booking.holdMinutes": {"en": "The slot is held for {n} minutes.", "ru": "Время удерживается {n} мин.", "cs": "Termín držíme {n} min."},
  "booking.holdNote": {"en": "The booking is confirmed only when the payment provider confirms the deposit.", "ru": "Запись подтверждается только после подтверждения оплаты провайдером.", "cs": "Rezervace se potvrdí až po potvrzení platby poskytovatelem."},
  "booking.heldTitle": {"en": "Slot held — pay the deposit", "ru": "Время удержано — внесите предоплату", "cs": "Termín držíme — zaplaťte zálohu"},
  "booking.heldText": {"en": "We are holding this time for you. Pay the deposit to confirm the booking; the rest is paid at the salon.", "ru": "Мы держим это время за вами. Внесите предоплату для подтверждения записи, остаток оплатите в салоне.", "cs": "Tento čas pro vás držíme. Zaplaťte zálohu pro potvrzení rezervace, zbytek uhradíte v salonu."},
  "booking.payDeposit": {"en": "Pay deposit", "ru": "Оплатить предоплату", "cs": "Zaplatit zálohu"},
  "booking.payBefore": {"en": "Pay before", "ru": "Оплатить до", "cs": "Zaplatit do"},
  "payment.deposit": {"en": "Deposit", "ru": "Предоплата", "cs": "Záloha"},
  "payment.remaining": {"en": "Remaining", "ru": "Остаток", "cs": "Zbytek"},
  "payment.sandboxTitle": {"en": "Sandbox checkout", "ru": "Тестовая оплата", "cs": "Testovací platba"},
  "payment.sandboxBadge": {"en": "Test mode — no real money", "ru": "Тестовый режим — реальные деньги не списываются", "cs": "Testovací režim — skutečné peníze se neplatí"},
  "payment.sandboxText": {"en": "The local sandbox provider signs the result and sends it to the booking service. No card is charged.", "ru": "Локальный sandbox-провайдер подписывает результат и отправляет его сервису записи. Карта не используется.", "cs": "Místní sandbox poskytovatel podepíše výsledek a odešle ho rezervační službě. Karta se nepoužívá."},
  "payment.sandboxPay": {"en": "Pay {amount}", "ru": "Оплатить {amount}", "cs": "Zaplatit {amount}"},
  "payment.sandboxFail": {"en": "Simulate a failed payment", "ru": "Смоделировать неуспешную оплату", "cs": "Simulovat neúspěšnou platbu"},
  "payment.sandboxSending": {"en": "Sending the result…", "ru": "Отправляю результат…", "cs": "Odesílám výsledek…"},
  "payment.alreadySettled": {"en": "This payment is already settled. Check its status.", "ru": "Эта оплата уже завершена. Проверьте её статус.", "cs": "Tato platba je již dokončena. Zkontrolujte její stav."},
  "payment.checkStatus": {"en": "Check status", "ru": "Проверить статус", "cs": "Zkontrolovat stav"},
  "payment.invalidLink": {"en": "Payment link is not valid", "ru": "Ссылка на оплату недействительна", "cs": "Odkaz na platbu není platný"},
  "payment.invalidLinkText": {"en": "Open the link from the booking confirmation again.", "ru": "Откройте ссылку из подтверждения записи заново.", "cs": "Otevřete znovu odkaz z potvrzení rezervace."},
  "payment.returnTitle": {"en": "Payment status", "ru": "Статус оплаты", "cs": "Stav platby"},
  "payment.checking": {"en": "Checking the payment status…", "ru": "Проверяю статус оплаты…", "cs": "Kontroluji stav platby…"},
  "payment.waitingTitle": {"en": "Waiting for confirmation", "ru": "Ждём подтверждения", "cs": "Čekáme na potvrzení"},
  "payment.waitingText": {"en": "The provider has not confirmed the payment yet. This page checks the server and never trusts the return URL alone.", "ru": "Провайдер ещё не подтвердил оплату. Страница проверяет сервер и не доверяет одному лишь адресу возврата.", "cs": "Poskytovatel zatím platbu nepotvrdil. Stránka kontroluje server a nespoléhá jen na návratovou adresu."},
  "payment.waitingHint": {"en": "You can close this page and open the link later to check the status.", "ru": "Страницу можно закрыть и открыть ссылку позже, чтобы проверить статус.", "cs": "Stránku můžete zavřít a odkaz otevřít později pro kontrolu stavu."},
  "payment.checkAgain": {"en": "Check again", "ru": "Проверить снова", "cs": "Zkontrolovat znovu"},
  "payment.paidTitle": {"en": "Payment received", "ru": "Оплата получена", "cs": "Platba přijata"},
  "payment.paidText": {"en": "The deposit is paid and the booking is confirmed.", "ru": "Предоплата оплачена, запись подтверждена.", "cs": "Záloha je zaplacena a rezervace potvrzena."},
  "payment.failedTitle": {"en": "Payment was not completed", "ru": "Оплата не прошла", "cs": "Platba neproběhla"},
  "payment.failedText": {"en": "The slot has been released. You can book again or contact the salon.", "ru": "Время освобождено. Можно записаться снова или связаться с салоном.", "cs": "Termín byl uvolněn. Můžete rezervovat znovu nebo kontaktovat salon."},
  "payment.expiredTitle": {"en": "The hold has expired", "ru": "Удержание истекло", "cs": "Rezervace vypršela"},
  "payment.expiredText": {"en": "The slot was released because the deposit was not paid in time. You can book again.", "ru": "Время освобождено, потому что предоплата не поступила вовремя. Можно записаться снова.", "cs": "Termín byl uvolněn, protože záloha nepřišla včas. Můžete rezervovat znovu."},
  "payment.cancelledTitle": {"en": "Payment cancelled", "ru": "Оплата отменена", "cs": "Platba zrušena"},
  "payment.cancelledText": {"en": "The hold was released. You can book again.", "ru": "Удержание снято. Можно записаться снова.", "cs": "Držení termínu bylo zrušeno. Můžete rezervovat znovu."},
  "payment.reviewTitle": {"en": "Payment needs a manual check", "ru": "Оплата требует ручной проверки", "cs": "Platba vyžaduje ruční kontrolu"},
  "payment.reviewText": {"en": "The provider confirmed the payment after the hold changed. The salon will reconcile it with you.", "ru": "Провайдер подтвердил оплату после изменения удержания. Салон сверит платёж с вами.", "cs": "Poskytovatel potvrdil platbu po změně držení termínu. Salon ji s vámi vyrovná."},
  "payment.loadError": {"en": "Could not load the payment.", "ru": "Не удалось загрузить оплату.", "cs": "Platbu se nepodařilo načíst."},
  "payment.status.pending": {"en": "Pending", "ru": "Ожидает", "cs": "Čeká"},
  "payment.status.paid": {"en": "Paid", "ru": "Оплачено", "cs": "Zaplaceno"},
  "payment.status.failed": {"en": "Failed", "ru": "Не прошла", "cs": "Neúspěšná"},
  "payment.status.expired": {"en": "Expired", "ru": "Истекла", "cs": "Vypršela"},
  "payment.status.cancelled": {"en": "Cancelled", "ru": "Отменена", "cs": "Zrušena"},
  "payment.status.reconcile": {"en": "Needs review", "ru": "Нужна сверка", "cs": "Ke kontrole"},
  "payment.status.partially_refunded": {"en": "Partly refunded", "ru": "Частично возвращено", "cs": "Částečně vráceno"},
  "payment.status.refunded": {"en": "Refunded", "ru": "Возвращено", "cs": "Vráceno"},
  "finance.servicePayments.title": {"en": "Guest deposits", "ru": "Предоплаты гостей", "cs": "Zálohy hostů"},
  "finance.servicePayments.subtitle": {"en": "Prepayments from online bookings, separate from your Xtrix subscription.", "ru": "Оплаты онлайн-записей, отдельно от подписки Xtrix.", "cs": "Platby z online rezervací, odděleně od předplatného Xtrix."},
  "finance.servicePayments.empty": {"en": "No deposits yet.", "ru": "Предоплат пока нет.", "cs": "Zatím žádné zálohy."},
  "finance.servicePayments.loadError": {"en": "Could not load guest deposits.", "ru": "Не удалось загрузить предоплаты.", "cs": "Zálohy se nepodařilo načíst."},
  "finance.servicePayments.filter": {"en": "Status", "ru": "Статус", "cs": "Stav"},
  "finance.servicePayments.allStatuses": {"en": "All statuses", "ru": "Все статусы", "cs": "Všechny stavy"},
  "finance.servicePayments.client": {"en": "Client", "ru": "Клиент", "cs": "Klient"},
  "finance.servicePayments.service": {"en": "Service", "ru": "Услуга", "cs": "Služba"},
  "finance.servicePayments.visit": {"en": "Visit", "ru": "Визит", "cs": "Návštěva"},
  "finance.servicePayments.status": {"en": "Status", "ru": "Статус", "cs": "Stav"},
  "finance.servicePayments.amount": {"en": "Deposit", "ru": "Предоплата", "cs": "Záloha"},
  "finance.servicePayments.refunded": {"en": "Refunded", "ru": "Возвращено", "cs": "Vráceno"},
  "finance.servicePayments.refundable": {"en": "Refundable", "ru": "К возврату", "cs": "K vrácení"},
  "finance.servicePayments.holdExpires": {"en": "Hold expires", "ru": "Удержание до", "cs": "Držení do"},
  "finance.servicePayments.refund": {"en": "Refund", "ru": "Вернуть", "cs": "Vrátit"},
  "finance.servicePayments.refundTitle": {"en": "Refund deposit", "ru": "Возврат предоплаты", "cs": "Vrácení zálohy"},
  "finance.servicePayments.amountLabel": {"en": "Amount", "ru": "Сумма", "cs": "Částka"},
  "finance.servicePayments.amountHint": {"en": "Leave empty to refund the remaining amount.", "ru": "Оставьте пустым, чтобы вернуть остаток.", "cs": "Ponechte prázdné pro vrácení zbytku."},
  "finance.servicePayments.reason": {"en": "Reason", "ru": "Причина", "cs": "Důvod"},
  "finance.servicePayments.reasonPlaceholder": {"en": "For example, the guest cancelled", "ru": "Например, гость отменил запись", "cs": "Například host zrušil rezervaci"},
  "finance.servicePayments.submit": {"en": "Refund", "ru": "Вернуть", "cs": "Vrátit"},
  "finance.servicePayments.submitting": {"en": "Refunding…", "ru": "Возвращаю…", "cs": "Vracím…"},
  "finance.servicePayments.cancel": {"en": "Cancel", "ru": "Отмена", "cs": "Zrušit"},
  "finance.servicePayments.done": {"en": "Refund recorded.", "ru": "Возврат записан.", "cs": "Vrácení zaznamenáno."},
  "finance.servicePayments.error": {"en": "Could not refund the deposit.", "ru": "Не удалось вернуть предоплату.", "cs": "Zálohu se nepodařilo vrátit."},
  "finance.servicePayments.refundsTitle": {"en": "Refunds", "ru": "Возвраты", "cs": "Vrácení"},
  "business.publicBooking.depositTitle": {"en": "Deposit for online bookings", "ru": "Предоплата для онлайн-записи", "cs": "Záloha pro online rezervace"},
  "business.publicBooking.depositHint": {"en": "A guest pays part of the price to hold a slot. The rest is paid at the salon.", "ru": "Гость оплачивает часть стоимости, чтобы удержать время. Остаток — в салоне.", "cs": "Host zaplatí část ceny, aby mu termín zůstal. Zbytek zaplatí v salonu."},
  "business.publicBooking.depositType": {"en": "Deposit type", "ru": "Тип предоплаты", "cs": "Typ zálohy"},
  "business.publicBooking.depositNone": {"en": "No deposit", "ru": "Без предоплаты", "cs": "Bez zálohy"},
  "business.publicBooking.depositFixed": {"en": "Fixed amount", "ru": "Фиксированная сумма", "cs": "Pevná částka"},
  "business.publicBooking.depositPercentage": {"en": "Percentage of the price", "ru": "Процент от стоимости", "cs": "Procento z ceny"},
  "business.publicBooking.depositValue": {"en": "Amount", "ru": "Сумма", "cs": "Částka"},
  "business.publicBooking.depositHold": {"en": "Hold, minutes", "ru": "Удержание, минут", "cs": "Držení, minuty"},
  "business.publicBooking.depositSave": {"en": "Save deposit settings", "ru": "Сохранить настройки предоплаты", "cs": "Uložit nastavení zálohy"},
  "business.publicBooking.depositSaving": {"en": "Saving…", "ru": "Сохранение…", "cs": "Ukládám…"},
  "business.publicBooking.depositSaved": {"en": "Deposit settings saved.", "ru": "Настройки предоплаты сохранены.", "cs": "Nastavení zálohy uloženo."},
  "business.publicBooking.depositUnavailable": {"en": "The payment provider is not configured on this server, so guests do not see a deposit.", "ru": "Платёжный провайдер на этом сервере не настроен, поэтому гости не видят предоплату.", "cs": "Poskytovatel plateb není na tomto serveru nastaven, proto hosté zálohu nevidí."},
  "business.publicBooking.depositInvalid": {"en": "Check the deposit amount and hold time.", "ru": "Проверьте сумму предоплаты и время удержания.", "cs": "Zkontrolujte částku zálohy a dobu držení."},
  "portal.title": {"en": "Client area", "ru": "Кабинет клиента", "cs": "Klientský portál"},
  "portal.login.title": {"en": "Sign in to your client area", "ru": "Вход в кабинет клиента", "cs": "Přihlášení do klientského portálu"},
  "portal.login.subtitle": {"en": "See your visits, points and questionnaires. Sign-in is by a one-time link — no password needed.", "ru": "Смотрите свои визиты, баллы и анкеты. Вход по одноразовой ссылке — пароль не нужен.", "cs": "Prohlédněte si návštěvy, body a dotazníky. Přihlášení je jednorázovým odkazem — bez hesla."},
  "portal.login.salon": {"en": "Salon code", "ru": "Код салона", "cs": "Kód salonu"},
  "portal.login.salonHint": {"en": "It is in the address of the page the salon shared with you.", "ru": "Он есть в адресе страницы, которую прислал салон.", "cs": "Najdete ho v adrese stránky, kterou vám salon poslal."},
  "portal.login.email": {"en": "Email", "ru": "Email", "cs": "E-mail"},
  "portal.login.submit": {"en": "Email me a sign-in link", "ru": "Отправить ссылку для входа", "cs": "Poslat odkaz pro přihlášení"},
  "portal.login.sending": {"en": "Sending...", "ru": "Отправляю...", "cs": "Odesílám..."},
  "portal.login.sentTitle": {"en": "Check your email", "ru": "Проверьте почту", "cs": "Zkontrolujte e-mail"},
  "portal.login.sent": {"en": "If this email belongs to a client of the salon, a sign-in link has been sent. It is valid for 30 minutes and can be used once.", "ru": "Если этот email принадлежит клиенту салона, ссылка для входа отправлена. Она действует 30 минут и может быть использована один раз.", "cs": "Pokud tento e-mail patří klientovi salonu, odkaz pro přihlášení byl odeslán. Je platný 30 minut a lze jej použít jednou."},
  "portal.login.another": {"en": "Use another email", "ru": "Использовать другой email", "cs": "Použít jiný e-mail"},
  "portal.login.verifying": {"en": "Opening your client area...", "ru": "Открываю кабинет...", "cs": "Otevírám klientský portál..."},
  "portal.login.invalidLink": {"en": "This sign-in link is invalid, has expired, or has already been used. Request a new one.", "ru": "Ссылка для входа недействительна, истекла или уже использована. Запросите новую.", "cs": "Tento odkaz pro přihlášení je neplatný, vypršel nebo byl již použit. Vyžádejte si nový."},
  "portal.login.failed": {"en": "Couldn't send the sign-in link. Try again.", "ru": "Не удалось отправить ссылку для входа. Попробуйте ещё раз.", "cs": "Odkaz pro přihlášení se nepodařilo odeslat. Zkuste to znovu."},
  "portal.login.needSalon": {"en": "Open the personal link from the salon's email. To get a new one, enter the salon code and your email.", "ru": "Откройте личную ссылку из письма салона. Чтобы получить новую, укажите код салона и свой email.", "cs": "Otevřete osobní odkaz z e-mailu salonu. Pro nový odkaz zadejte kód salonu a svůj e-mail."},
  "portal.signedInAs": {"en": "Signed in as", "ru": "Вы вошли как", "cs": "Přihlášen jako"},
  "portal.logout": {"en": "Sign out", "ru": "Выйти", "cs": "Odhlásit se"},
  "portal.upcoming": {"en": "Upcoming visits", "ru": "Предстоящие визиты", "cs": "Nadcházející návštěvy"},
  "portal.past": {"en": "Past visits", "ru": "Прошлые визиты", "cs": "Proběhlé návštěvy"},
  "portal.noUpcoming": {"en": "No upcoming visits.", "ru": "Предстоящих визитов нет.", "cs": "Žádné nadcházející návštěvy."},
  "portal.noPast": {"en": "No past visits yet.", "ru": "Прошлых визитов пока нет.", "cs": "Zatím žádné proběhlé návštěvy."},
  "portal.manage": {"en": "Manage booking", "ru": "Управление записью", "cs": "Spravovat rezervaci"},
  "portal.openingManage": {"en": "Opening...", "ru": "Открываю...", "cs": "Otevírám..."},
  "portal.manageError": {"en": "Couldn't open booking management. Try again.", "ru": "Не удалось открыть управление записью. Попробуйте ещё раз.", "cs": "Správu rezervace se nepodařilo otevřít. Zkuste to znovu."},
  "portal.manageHint": {"en": "Rescheduling and cancellation follow the salon's booking rules.", "ru": "Перенос и отмена выполняются по правилам салона.", "cs": "Přeložení a zrušení se řídí pravidly salonu."},
  "portal.bookAgain": {"en": "Book again", "ru": "Записаться снова", "cs": "Rezervovat znovu"},
  "portal.bookingDisabled": {"en": "Online booking is currently off. Contact the salon to book again.", "ru": "Онлайн-запись сейчас выключена. Свяжитесь с салоном, чтобы записаться снова.", "cs": "Online rezervace je momentálně vypnutá. Pro novou rezervaci kontaktujte salon."},
  "portal.loyalty.title": {"en": "Loyalty", "ru": "Лояльность", "cs": "Věrnostní program"},
  "portal.loyalty.points": {"en": "Points", "ru": "Баллы", "cs": "Body"},
  "portal.loyalty.cashback": {"en": "Cashback", "ru": "Кэшбэк", "cs": "Cashback"},
  "portal.loyalty.level": {"en": "Level", "ru": "Уровень", "cs": "Úroveň"},
  "portal.loyalty.benefits": {"en": "Benefits", "ru": "Привилегии", "cs": "Výhody"},
  "portal.loyalty.empty": {"en": "The salon hasn't added loyalty points yet.", "ru": "Салон пока не начислил баллы.", "cs": "Salon zatím nepřidal věrnostní body."},
  "portal.forms.title": {"en": "My questionnaires", "ru": "Мои анкеты", "cs": "Moje dotazníky"},
  "portal.forms.empty": {"en": "No submitted questionnaires.", "ru": "Заполненных анкет нет.", "cs": "Žádné vyplněné dotazníky."},
  "portal.forms.version": {"en": "Version", "ru": "Версия", "cs": "Verze"},
  "portal.forms.answers": {"en": "Answers", "ru": "Ответы", "cs": "Odpovědi"},
  "portal.forms.noAnswers": {"en": "No answers", "ru": "Нет ответов", "cs": "Žádné odpovědi"},
  "portal.sessionExpiredTitle": {"en": "Session ended", "ru": "Сессия завершена", "cs": "Relace skončila"},
  "portal.sessionExpiredText": {"en": "The client session is invalid or has expired. Request a new sign-in link.", "ru": "Клиентская сессия недействительна или истекла. Запросите новую ссылку для входа.", "cs": "Klientská relace je neplatná nebo vypršela. Vyžádejte si nový odkaz pro přihlášení."},
  "portal.goToLogin": {"en": "Go to sign-in", "ru": "Перейти ко входу", "cs": "Přejít k přihlášení"},
  "portal.loadError": {"en": "Couldn't load your client area.", "ru": "Не удалось загрузить кабинет.", "cs": "Klientský portál se nepodařilo načíst."},
  "portal.visitNumber": {"en": "Visit", "ru": "Визит", "cs": "Návštěva"},
  "legacy.title": {"en": "Visit history", "ru": "История визитов", "cs": "Historie návštěv"},
  "legacy.subtitle": {"en": "Enter the PIN from the salon to see the visits linked to this QR code.", "ru": "Введите PIN от салона, чтобы увидеть визиты, привязанные к этому QR-коду.", "cs": "Zadejte PIN od salonu pro zobrazení návštěv spojených s tímto QR kódem."},
  "legacy.pin": {"en": "PIN", "ru": "PIN", "cs": "PIN"},
  "legacy.show": {"en": "Show history", "ru": "Показать историю", "cs": "Zobrazit historii"},
  "legacy.showing": {"en": "Checking...", "ru": "Проверяю...", "cs": "Ověřuji..."},
  "legacy.invalid": {"en": "The QR code or PIN is invalid. Check the PIN and try again.", "ru": "QR-код или PIN неверный. Проверьте PIN и попробуйте ещё раз.", "cs": "QR kód nebo PIN je neplatný. Zkontrolujte PIN a zkuste to znovu."},
  "legacy.locked": {"en": "Too many attempts. Try again later or ask the salon.", "ru": "Слишком много попыток. Попробуйте позже или обратитесь в салон.", "cs": "Příliš mnoho pokusů. Zkuste to později nebo kontaktujte salon."},
  "legacy.missingCode": {"en": "This page needs a QR code from the salon.", "ru": "Для этой страницы нужен QR-код от салона.", "cs": "Tato stránka vyžaduje QR kód od salonu."},
  "legacy.client": {"en": "Client", "ru": "Клиент", "cs": "Klient"},
  "legacy.visits": {"en": "Visits", "ru": "Визиты", "cs": "Návštěvy"},
  "legacy.noVisits": {"en": "No visits yet.", "ru": "Визитов пока нет.", "cs": "Zatím žádné návštěvy."},
  "legacy.back": {"en": "Client area", "ru": "Кабинет клиента", "cs": "Klientský portál"},
  "legacy.qr": {"en": "QR code", "ru": "QR-код", "cs": "QR kód"},
  "legacy.qrHint": {"en": "It is filled in from the link. You can paste it manually if needed.", "ru": "Подставляется из ссылки. При необходимости вставьте вручную.", "cs": "Vyplní se z odkazu. V případě potřeby jej vložte ručně."},
  "validation.code.invalid_assistant_name": {"en": "No line breaks or special characters", "ru": "Без переносов строк и спецсимволов", "cs": "Bez zalomení řádků a speciálních znaků"},
  "field.assistant_name": {"en": "Assistant name", "ru": "Имя помощника", "cs": "Jméno asistenta"},
  "field.assistant_gender": {"en": "Assistant gender", "ru": "Род помощника", "cs": "Rod asistenta"},
  "serviceForm.details": {"en": "Service details", "ru": "Параметры услуги", "cs": "Podrobnosti služby"},
  "serviceForm.team": {"en": "Who can provide this service", "ru": "Кто оказывает услугу", "cs": "Kdo poskytuje tuto službu"},
  "serviceForm.name": {"en": "Service Name", "ru": "Название услуги", "cs": "Název služby"},
  "serviceForm.duration": {"en": "Duration (minutes)", "ru": "Длительность (минуты)", "cs": "Délka (minuty)"},
  "serviceForm.primary": {"en": "Primary Specialist", "ru": "Основной специалист", "cs": "Hlavní specialista"},
  "serviceForm.loading": {"en": "Loading specialists...", "ru": "Загрузка специалистов...", "cs": "Načítání specialistů..."},
  "serviceForm.additional": {"en": "Additional Specialists (Optional)", "ru": "Дополнительные специалисты (необязательно)", "cs": "Další specialisté (nepovinné)"},
  "serviceForm.hint": {"en": "Select all specialists who can provide this service", "ru": "Выберите всех специалистов, которые оказывают эту услугу", "cs": "Vyberte všechny specialisty, kteří poskytují tuto službu"},
  "serviceForm.primaryBadge": {"en": "(Primary)", "ru": "(Основной)", "cs": "(Hlavní)"},
  "serviceForm.placeholder": {"en": "e.g., Facial Treatment", "ru": "Например, уход за лицом", "cs": "Např. ošetření pleti"},
  "serviceForm.create": {"en": "Create Service", "ru": "Создать услугу", "cs": "Vytvořit službu"},
  "serviceForm.update": {"en": "Update Service", "ru": "Сохранить услугу", "cs": "Uložit službu"},
  "serviceForm.saveError": {"en": "Failed to save service", "ru": "Не удалось сохранить услугу", "cs": "Službu se nepodařilo uložit"},
  "register.contactRequired": {"en": "At least one of Email or Phone is required", "ru": "Укажите email или телефон — достаточно одного из двух", "cs": "Zadejte e-mail nebo telefon — stačí jeden z údajů"},
  "register.namePlaceholder": {"en": "John Doe", "ru": "Иван Иванов", "cs": "Jan Novák"},
  "employeeForm.passwordInfo": {"en": "A password will be automatically generated and shown after creation", "ru": "Пароль будет создан автоматически и показан после создания сотрудника", "cs": "Heslo se automaticky vygeneruje a zobrazí po vytvoření zaměstnance"},
  "employeeForm.created": {"en": "Employee Created Successfully!", "ru": "Сотрудник создан!", "cs": "Zaměstnanec byl úspěšně vytvořen!"},
  "employeeForm.password": {"en": "Generated Password:", "ru": "Сгенерированный пароль:", "cs": "Vygenerované heslo:"},
  "employeeForm.passwordHint": {"en": "Please save this password and provide it to the employee. They can log in using their email or phone number.", "ru": "Сохраните пароль и передайте сотруднику. Для входа он может использовать email или телефон.", "cs": "Uložte si heslo a předejte ho zaměstnanci. Přihlásit se může pomocí e-mailu nebo telefonu."},
  "employeeForm.copy": {"en": "Copy", "ru": "Копировать", "cs": "Kopírovat"},
  "employeeForm.copied": {"en": "✓ Copied!", "ru": "✓ Скопировано!", "cs": "✓ Zkopírováno!"},
  "register.passwordHint": {"en": "Minimum 8 characters, include uppercase, lowercase, number, and special character", "ru": "Минимум 8 символов: заглавная и строчная буквы, цифра и специальный символ", "cs": "Alespoň 8 znaků, včetně velkého a malého písmene, číslice a speciálního znaku"},
  "register.passwordMismatch": {"en": "Passwords do not match", "ru": "Пароли не совпадают", "cs": "Hesla se neshodují"},
  "register.failed": {"en": "Registration failed", "ru": "Не удалось зарегистрироваться", "cs": "Registrace se nezdařila"},
  "register.creating": {"en": "Creating account...", "ru": "Создание аккаунта...", "cs": "Vytváření účtu..."},
  "import.row": {"en": "Row", "ru": "Строка", "cs": "Řádek"},
  "import.moreErrors": {"en": "more errors", "ru": "ещё ошибок", "cs": "dalších chyb"},
  "import.moreRows": {"en": "more rows", "ru": "ещё строк", "cs": "dalších řádků"},
  "visits.saveError": {"en": "Failed to save visit", "ru": "Не удалось сохранить визит", "cs": "Návštěvu se nepodařilo uložit"},
  "visits.loyaltyError": {"en": "Failed to use loyalty points", "ru": "Не удалось списать бонусные баллы", "cs": "Věrnostní body se nepodařilo uplatnit"},
  "dashboard.remaining": {"en": "Remaining", "ru": "Остальные", "cs": "Ostatní"},
  "dashboard.today": {"en": "Today", "ru": "Сегодня", "cs": "Dnes"},
  "dashboard.versus": {"en": "vs", "ru": "и", "cs": "a"},
  "inventory.businessRequired": {"en": "Create your business first, the stock belongs to it.", "ru": "Сначала создайте бизнес, склад привязан к нему.", "cs": "Nejprve vytvořte firmu, sklad k ní patří."},
  "finance.businessRequired": {"en": "Create your business first, expenses belong to it.", "ru": "Сначала создайте бизнес, расходы привязаны к нему.", "cs": "Nejprve vytvořte firmu, výdaje k ní patří."},
  "inventory.createError": {"en": "Failed to create product. Please try again.", "ru": "Не удалось создать товар. Попробуйте ещё раз.", "cs": "Produkt se nepodařilo vytvořit. Zkuste to znovu."},

  'common.save': { en: 'Save', ru: 'Сохранить', cs: 'Uložit' },
  'common.cancel': { en: 'Cancel', ru: 'Отмена', cs: 'Zrušit' },
  'common.delete': { en: 'Delete', ru: 'Удалить', cs: 'Smazat' },
  'common.edit': { en: 'Edit', ru: 'Редактировать', cs: 'Upravit' },
  'common.create': { en: 'Create', ru: 'Создать', cs: 'Vytvořit' },
  'common.search': { en: 'Search', ru: 'Поиск', cs: 'Hledat' },
  'common.filter': { en: 'Filter', ru: 'Фильтр', cs: 'Filtr' },
  'common.loading': { en: 'Loading...', ru: 'Загрузка...', cs: 'Načítání...' },
  'common.error': { en: 'Error', ru: 'Ошибка', cs: 'Chyba' },
  'common.success': { en: 'Success', ru: 'Успешно', cs: 'Úspěch' },
  'common.export': { en: 'Export', ru: 'Экспорт', cs: 'Export' },
  'common.noData': { en: 'No data available', ru: 'Нет данных', cs: 'Žádná data' },
  'common.print': { en: 'Print', ru: 'Печать', cs: 'Tisk' },
  'common.saving': { en: 'Saving...', ru: 'Сохранение...', cs: 'Ukládání...' },
  'common.view': { en: 'View', ru: 'Просмотр', cs: 'Zobrazit' },
  
  'export.title': { en: 'Export Data', ru: 'Экспорт данных', cs: 'Export dat' },
  'export.format': { en: 'Format', ru: 'Формат', cs: 'Formát' },
  'export.reportType': { en: 'Report Type', ru: 'Тип отчета', cs: 'Typ reportu' },
  'export.export': { en: 'Export', ru: 'Экспортировать', cs: 'Exportovat' },
  'export.print': { en: 'Print', ru: 'Печать', cs: 'Tisk' },
  'export.exporting': { en: 'Exporting...', ru: 'Экспортирование...', cs: 'Exportování...' },
  'export.error': { en: 'Error during export. Please try again.', ru: 'Ошибка при экспорте. Попробуйте снова.', cs: 'Chyba při exportu. Zkuste to znovu.' },
  'export.includeCharts': { en: 'Include charts/graphs', ru: 'Включить графики', cs: 'Zahrnout grafy' },
  'export.itemsCount': { en: 'Items to export', ru: 'Элементов для экспорта', cs: 'Položek k exportu' },
  'export.items': { en: 'items', ru: 'элементов', cs: 'položek' },
  'export.clientReport': { en: 'Client Report', ru: 'Отчет по клиенту', cs: 'Report klienta' },
  'export.clientProfile': { en: 'Profile & Contacts', ru: 'Профиль и контакты', cs: 'Profil a kontakty' },
  'export.clientContacts': { en: 'Contacts', ru: 'Контакты', cs: 'Kontakty' },
  'export.clientVisits': { en: 'Visit History', ru: 'История визитов', cs: 'Historie návštěv' },
  'export.clientFinance': { en: 'Client Finances', ru: 'Финансы клиента', cs: 'Finance klienta' },
  'export.visitsReport': { en: 'Visits Report', ru: 'Отчет по визитам', cs: 'Report návštěv' },
  'export.servicesReport': { en: 'Services Report', ru: 'Отчет по услугам', cs: 'Report služeb' },
  'export.financeReport': { en: 'Financial Report', ru: 'Финансовый отчет', cs: 'Finanční report' },
  'export.payments': { en: 'Payments', ru: 'Платежи', cs: 'Platby' },
  'export.revenue': { en: 'Revenue', ru: 'Выручка', cs: 'Příjmy' },
  'export.periods': { en: 'Periods', ru: 'Периоды', cs: 'Období' },
  'export.employeesReport': { en: 'Employees Report', ru: 'Отчет по сотрудникам', cs: 'Report zaměstnanců' },
  'export.employeeVisits': { en: 'Employee Visits', ru: 'Визиты сотрудника', cs: 'Návštěvy zaměstnance' },
  'export.employeeServices': { en: 'Employee Services', ru: 'Услуги сотрудника', cs: 'Služby zaměstnance' },
  'export.employeeSalary': { en: 'Employee Salary', ru: 'Зарплата сотрудника', cs: 'Plat zaměstnance' },
  'export.analyticsReport': { en: 'Analytics Report', ru: 'Аналитический отчет', cs: 'Analytický report' },
  'export.attendance': { en: 'Attendance', ru: 'Посещаемость', cs: 'Návštěvnost' },
  'export.topMetrics': { en: 'Top Metrics', ru: 'Топ-показатели', cs: 'Nejlepší metriky' },
  'export.inventoryReport': { en: 'Inventory Report', ru: 'Отчет по складу', cs: 'Report skladu' },
  'export.stockRemaining': { en: 'Stock Remaining', ru: 'Остатки товаров', cs: 'Zbývající zásoby' },
  'export.movements': { en: 'Movements', ru: 'Движения', cs: 'Pohyby' },
  'export.writeoffs': { en: 'Writeoffs', ru: 'Списания', cs: 'Odpisy' },
  'export.expensesReport': { en: 'Expenses Report', ru: 'Отчет по расходам', cs: 'Report výdajů' },
  'export.expenseItems': { en: 'Expense Items', ru: 'Статьи расходов', cs: 'Položky výdajů' },
  'export.amounts': { en: 'Amounts', ru: 'Суммы', cs: 'Částky' },
  'export.selectPeriod': { en: 'Select Period', ru: 'Выберите период', cs: 'Vyberte období' },
  'export.selectReportType': { en: 'Select Report Type', ru: 'Выберите тип отчета', cs: 'Vyberte typ reportu' },
  'export.period': { en: 'Period', ru: 'Период', cs: 'Období' },
  'export.fromDate': { en: 'From Date', ru: 'С даты', cs: 'Od data' },
  'export.toDate': { en: 'To Date', ru: 'По дату', cs: 'Do data' },
  'export.personalReport': { en: 'Personal Report', ru: 'Персональный отчет', cs: 'Osobní report' },
  'export.selectData': { en: 'Select Data', ru: 'Выберите данные', cs: 'Vyberte data' },
  'export.allData': { en: 'All Data', ru: 'Все данные', cs: 'Všechna data' },
  'export.filteredData': { en: 'Filtered Data', ru: 'Отфильтрованные данные', cs: 'Filtrovaná data' },
  'export.selectedRows': { en: 'Selected Rows', ru: 'Выбранные строки', cs: 'Vybrané řádky' },
  
  'import.title': { en: 'Import Clients from Excel', ru: 'Импорт клиентов из Excel', cs: 'Import klientů z Excelu' },
  'import.selectFile': { en: 'Select Excel file (.xlsx, .xls)', ru: 'Выберите Excel файл (.xlsx, .xls)', cs: 'Vyberte Excel soubor (.xlsx, .xls)' },
  'import.fileFormat': { en: 'File must contain columns: Name (required), Phone, Email', ru: 'Файл должен содержать колонки: Имя (обязательно), Телефон, Email', cs: 'Soubor musí obsahovat sloupce: Jméno (povinné), Telefon, Email' },
  'import.preview': { en: 'Preview', ru: 'Предварительный просмотр', cs: 'Náhled' },
  'import.selectOtherFile': { en: 'Select another file', ru: 'Выбрать другой файл', cs: 'Vybrat jiný soubor' },
  'import.totalRows': { en: 'Total rows', ru: 'Всего строк', cs: 'Celkem řádků' },
  'import.validRows': { en: 'Valid rows', ru: 'Корректных', cs: 'Platné' },
  'import.errors': { en: 'Errors', ru: 'Ошибок', cs: 'Chyby' },
  'import.validationErrors': { en: 'Validation errors:', ru: 'Ошибки валидации:', cs: 'Chyby validace:' },
  'import.status': { en: 'Status', ru: 'Статус', cs: 'Stav' },
  'import.error': { en: 'Error', ru: 'Ошибка', cs: 'Chyba' },
  'import.ready': { en: 'Ready', ru: 'Готов', cs: 'Připraveno' },
  'import.result': { en: 'Import result:', ru: 'Результат импорта:', cs: 'Výsledek importu:' },
  'import.successCount': { en: 'Successfully added', ru: 'Успешно добавлено', cs: 'Úspěšně přidáno' },
  'import.skippedCount': { en: 'Skipped', ru: 'Пропущено', cs: 'Přeskočeno' },
  'import.import': { en: 'Import', ru: 'Импортировать', cs: 'Importovat' },
  'import.importing': { en: 'Importing...', ru: 'Импорт...', cs: 'Importování...' },
  'import.nameRequired': { en: 'Name is required', ru: 'Имя обязательно', cs: 'Jméno je povinné' },
  'import.invalidEmail': { en: 'Invalid email format', ru: 'Неверный формат email', cs: 'Neplatný formát emailu' },
  'import.invalidPhone': { en: 'Invalid phone format', ru: 'Неверный формат телефона', cs: 'Neplatný formát telefonu' },
  'import.duplicateInFile': { en: 'Duplicate in file', ru: 'Дубликат в файле', cs: 'Duplicitní v souboru' },
  'import.duplicateExists': { en: 'Client with this phone/email already exists', ru: 'Клиент с таким телефоном/email уже существует', cs: 'Klient s tímto telefonem/emailem již existuje' },
  'import.emptyFile': { en: 'File is empty', ru: 'Файл пустой', cs: 'Soubor je prázdný' },
  'import.nameColumnNotFound': { en: 'Name column not found', ru: 'Колонка с именем не найдена', cs: 'Sloupec s názvem nenalezen' },
  'import.parseError': { en: 'Error reading file', ru: 'Ошибка при чтении файла', cs: 'Chyba při čtení souboru' },
  'import.importWithErrors': { en: 'There are validation errors. Continue with import?', ru: 'Есть ошибки валидации. Продолжить импорт?', cs: 'Existují chyby validace. Pokračovat s importem?' },
  'import.importError': { en: 'Import error', ru: 'Ошибка импорта', cs: 'Chyba importu' },
  
  'specialistType.massage': { en: 'Massage Therapist', ru: 'Массажист', cs: 'Masér' },
  'specialistType.cosmetologist': { en: 'Cosmetologist', ru: 'Косметолог', cs: 'Kosmetička' },
  'specialistType.barber': { en: 'Barber', ru: 'Барбер', cs: 'Holič' },
  'specialistType.hairdresser': { en: 'Hairdresser', ru: 'Парикмахер', cs: 'Kadeřník' },
  'specialistType.esthetician': { en: 'Esthetician', ru: 'Эстетист', cs: 'Estetička' },
  'specialistType.nailTechnician': { en: 'Nail Technician', ru: 'Мастер маникюра/педикюра', cs: 'Manikérka' },
  'specialistType.lashTechnician': { en: 'Lash & Brow Technician', ru: 'Мастер по ресницам и бровям', cs: 'Technička řas a obočí' },
  'specialistType.makeupArtist': { en: 'Makeup Artist', ru: 'Визажист', cs: 'Vizážistka' },
  'specialistType.pmuArtist': { en: 'Permanent Makeup Artist', ru: 'Мастер перманентного макияжа', cs: 'Permanentní make-up' },
  'specialistType.depilationSpecialist': { en: 'Hair Removal Specialist', ru: 'Мастер депиляции', cs: 'Depilace a epilace' },
  
  'specialistType.physiotherapist': { en: 'Physiotherapist', ru: 'Физиотерапевт', cs: 'Fyzioterapeut' },
  'specialistType.nutritionist': { en: 'Nutritionist', ru: 'Нутрициолог', cs: 'Výživový poradce' },
  'specialistType.aromatherapist': { en: 'Aromatherapist', ru: 'Ароматерапевт', cs: 'Aromaterapeut' },
  'specialistType.fitnessCoach': { en: 'Fitness Coach', ru: 'Фитнес-тренер', cs: 'Fitness trenér' },
  'specialistType.yogaInstructor': { en: 'Yoga Instructor', ru: 'Инструктор йоги', cs: 'Instruktor jógy' },
  'specialistType.psychologist': { en: 'Psychologist', ru: 'Психолог', cs: 'Psycholog' },
  'specialistType.psychotherapist': { en: 'Psychotherapist', ru: 'Психотерапевт', cs: 'Psychoterapeut' },
  
  'specialistType.therapist': { en: 'Therapist', ru: 'Терапевт', cs: 'Terapeut' },
  'specialistType.dentist': { en: 'Dentist', ru: 'Стоматолог', cs: 'Zubař' },
  'specialistType.dermatologist': { en: 'Dermatologist', ru: 'Дерматолог', cs: 'Dermatolog' },
  'specialistType.doctor': { en: 'Doctor', ru: 'Врач-специалист', cs: 'Lékař' },
  'specialistType.cardiologist': { en: 'Cardiologist', ru: 'Кардиолог', cs: 'Kardiolog' },
  'specialistType.neurologist': { en: 'Neurologist', ru: 'Невролог', cs: 'Neurolog' },
  'specialistType.orthopedist': { en: 'Orthopedist', ru: 'Ортопед', cs: 'Ortoped' },
  'specialistType.gynecologist': { en: 'Gynecologist', ru: 'Гинеколог', cs: 'Gynekolog' },
  'specialistType.urologist': { en: 'Urologist', ru: 'Уролог', cs: 'Urolog' },
  'specialistType.ophthalmologist': { en: 'Ophthalmologist', ru: 'Офтальмолог', cs: 'Oftalmolog' },
  'specialistType.endocrinologist': { en: 'Endocrinologist', ru: 'Эндокринолог', cs: 'Endokrinolog' },
  'specialistType.pediatrician': { en: 'Pediatrician', ru: 'Педиатр', cs: 'Pediatr' },
  'specialistType.surgeon': { en: 'Surgeon', ru: 'Хирург', cs: 'Chirurg' },
  'specialistType.oncologist': { en: 'Oncologist', ru: 'Онколог', cs: 'Onkolog' },
  
  'category.beauty': { en: 'Beauty', ru: 'Красота', cs: 'Krása' },
  'category.wellness': { en: 'Wellness', ru: 'Велнес', cs: 'Wellness' },
  'category.healthcare': { en: 'Healthcare', ru: 'Здравоохранение', cs: 'Zdravotní péče' },
  
  'businessType.individual': { en: 'Individual Specialist', ru: 'Индивидуальный специалист', cs: 'Individuální specialista' },
  'businessType.salon': { en: 'Beauty Salon', ru: 'Салон красоты', cs: 'Kosmetický salón' },
  'businessType.clinic': { en: 'Clinic', ru: 'Клиника', cs: 'Klinika' },
  'businessType.medical': { en: 'Medical Center', ru: 'Медицинский центр', cs: 'Zdravotní středisko' },
  'businessType.dental': { en: 'Dental Clinic', ru: 'Стоматология', cs: 'Zubní ordinace' },
  'businessType.hospital': { en: 'Hospital', ru: 'Больница', cs: 'Nemocnice' },
  'businessType.barbershop': { en: 'Barbershop', ru: 'Барбершоп', cs: 'Holičství' },
  'businessType.rehabCenter': { en: 'Rehabilitation Center', ru: 'Реабилитационный центр', cs: 'Rehabilitační centrum' },
  
  'register.title': { en: 'Create your account', ru: 'Создайте свой аккаунт', cs: 'Vytvořte si účet' },
  'register.trial_badge': { en: '7 days CRM trial · No credit card required', ru: '7 дней CRM без карты · Без скрытых списаний', cs: '7 dní CRM zdarma · Bez platební karty' },
  'register.trial_desc': {"en": "Try CRM with up to 300 visits and AI for 7 days. No payment card is required.", "ru": "Попробуйте CRM с лимитом 300 визитов и ИИ на 7 дней. Банковская карта не нужна.", "cs": "Vyzkoušejte CRM s limitem 300 návštěv a AI na 7 dní. Platební karta není potřeba."},
  'register.ai_bonus': {"en": "AI is included for 7 days: 50 requests per day.", "ru": "ИИ включён на 7 дней: 50 запросов в день.", "cs": "AI je zahrnuta na 7 dní: 50 požadavků denně."},
  'register.fullName': { en: 'Full Name', ru: 'Полное имя', cs: 'Celé jméno' },
  'register.email': { en: 'Email', ru: 'Email', cs: 'Email' },
  'register.phone': { en: 'Phone', ru: 'Телефон', cs: 'Telefon' },
  'register.password': { en: 'Password', ru: 'Пароль', cs: 'Heslo' },
  'register.confirmPassword': { en: 'Confirm Password', ru: 'Подтвердите пароль', cs: 'Potvrďte heslo' },
  'register.role': { en: 'Role', ru: 'Роль', cs: 'Role' },
  'role.admin': { en: 'Administrator', ru: 'Администратор', cs: 'Správce' },
  'role.businessOwner': { en: 'Business owner', ru: 'Владелец бизнеса', cs: 'Majitel podniku' },
  'role.specialist': { en: 'Specialist', ru: 'Специалист', cs: 'Specialista' },
  'role.employee': { en: 'Employee', ru: 'Сотрудник', cs: 'Zaměstnanec' },
  'role.client': { en: 'Client', ru: 'Клиент', cs: 'Klient' },
  'register.specialistType': { en: 'Specialist Type', ru: 'Тип специалиста', cs: 'Typ specialisty' },
  'register.selectSpecialistType': { en: 'Select specialist type', ru: 'Выберите тип специалиста', cs: 'Vyberte typ specialisty' },
  'register.createAccount': { en: 'Create Account', ru: 'Создать аккаунт', cs: 'Vytvořit účet' },
  'register.alreadyHaveAccount': { en: 'Already have an account?', ru: 'Уже есть аккаунт?', cs: 'Již máte účet?' },
  'register.signIn': { en: 'Sign in', ru: 'Войти', cs: 'Přihlásit se' },
  'register.accountCreatedSignIn': { en: 'Your account has been created. Please sign in.', ru: 'Аккаунт создан. Войдите в систему.', cs: 'Účet byl vytvořen. Přihlaste se prosím.' },
  'register.specialistTypeRequired': { en: 'Please select your specialist type', ru: 'Пожалуйста, выберите тип специалиста', cs: 'Vyberte prosím typ specialisty' },
  
  'clientForm.allergies': { en: 'Allergies', ru: 'Аллергии', cs: 'Alergie' },
  'clientForm.chronicDiseases': { en: 'Chronic Diseases', ru: 'Хронические заболевания', cs: 'Chronická onemocnění' },
  'clientForm.messageLanguage': { en: 'Language of messages to the client', ru: 'Язык сообщений клиенту', cs: 'Jazyk zpráv klientovi' },
  'clientForm.messageLanguageHint': { en: 'Reminders and greetings go out in this language. It doesn\'t depend on your interface language.', ru: 'На этом языке клиенту уходят напоминания и поздравления. От языка интерфейса не зависит.', cs: 'V tomto jazyce chodí klientovi připomínky a přání. Na jazyku rozhraní nezávisí.' },
  'clientForm.healthcareRequired': { en: 'Required for Healthcare Specialists', ru: 'Обязательно для медицинских специалистов', cs: 'Povinné pro zdravotnické specialisty' },
  'clientForm.healthcareRequiredDescription': { en: 'For healthcare specialists, allergies and chronic diseases are required fields.', ru: 'Для медицинских специалистов поля аллергии и хронических заболеваний являются обязательными.', cs: 'Pro zdravotnické specialisty jsou pole alergie a chronická onemocnění povinná.' },
  
  'specialistProfile.title': { en: 'My Specialist Profile', ru: 'Мой профиль специалиста', cs: 'Můj profil specialisty' },
  'specialistProfile.notFound': { en: 'Specialist profile not found. Please create your profile.', ru: 'Профиль специалиста не найден. Пожалуйста, создайте профиль.', cs: 'Profil specialisty nebyl nalezen. Vytvořte prosím profil.' },
  'specialistProfile.verificationPending': { en: 'Your profile is pending verification.', ru: 'Ваш профиль ожидает верификации.', cs: 'Váš profil čeká na ověření.' },
  'specialistProfile.verified': { en: 'Your profile is verified.', ru: 'Ваш профиль верифицирован.', cs: 'Váš profil je ověřen.' },
  'specialistProfile.basicInfo': { en: 'Basic Information', ru: 'Основная информация', cs: 'Základní informace' },
  'specialistProfile.specialistType': { en: 'Specialist Type', ru: 'Тип специалиста', cs: 'Typ specialisty' },
  'specialistProfile.category': { en: 'Category', ru: 'Категория', cs: 'Kategorie' },
  'specialistProfile.specialization': { en: 'Specialization', ru: 'Специализация', cs: 'Specializace' },
  'specialistProfile.specializationPlaceholder': { en: 'Describe your specialization...', ru: 'Опишите вашу специализацию...', cs: 'Popište svou specializaci...' },
  'specialistProfile.experience': { en: 'Experience', ru: 'Опыт работы', cs: 'Zkušenosti' },
  'specialistProfile.experienceYears': { en: 'Years of Experience', ru: 'Лет опыта', cs: 'Let zkušeností' },
  'specialistProfile.years': { en: 'years', ru: 'лет', cs: 'let' },
  'specialistProfile.education': { en: 'Education', ru: 'Образование', cs: 'Vzdělání' },
  'specialistProfile.educationPlaceholder': { en: 'Your education background...', ru: 'Ваше образование...', cs: 'Vaše vzdělání...' },
  'specialistProfile.certifications': { en: 'Certifications', ru: 'Сертификаты', cs: 'Certifikáty' },
  'specialistProfile.certificationsPlaceholder': { en: 'Your certifications and licenses...', ru: 'Ваши сертификаты и лицензии...', cs: 'Vaše certifikáty a licence...' },
  'specialistProfile.businessInfo': { en: 'Business Information', ru: 'Информация о бизнесе', cs: 'Obchodní informace' },
  'specialistProfile.businessName': { en: 'Business Name', ru: 'Название бизнеса', cs: 'Název podniku' },
  'specialistProfile.businessType': { en: 'Business Type', ru: 'Тип бизнеса', cs: 'Typ podniku' },
  'specialistProfile.address': { en: 'Address', ru: 'Адрес', cs: 'Adresa' },
  'specialistProfile.additionalInfo': { en: 'Additional Information', ru: 'Дополнительная информация', cs: 'Další informace' },
  'specialistProfile.description': { en: 'Description', ru: 'Описание', cs: 'Popis' },
  'specialistProfile.descriptionPlaceholder': { en: 'Public description...', ru: 'Публичное описание...', cs: 'Veřejný popis...' },
  'specialistProfile.languages': { en: 'Languages', ru: 'Языки', cs: 'Jazyky' },
  'specialistProfile.languagesPlaceholder': { en: 'e.g., English, Russian, Czech', ru: 'например, Английский, Русский, Чешский', cs: 'např. Angličtina, Ruština, Čeština' },
  
  'nav.dashboard': { en: 'Today', ru: 'Сегодня', cs: 'Dnes' },
  'nav.clients': { en: 'Clients', ru: 'Клиенты', cs: 'Klienti' },
  'nav.visits': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy' },
  'nav.calendar': { en: 'Calendar', ru: 'Календарь', cs: 'Kalendář' },
  'nav.services': { en: 'Services', ru: 'Услуги', cs: 'Služby' },
  'nav.waitlist': { en: 'Waitlist', ru: 'Лист ожидания', cs: 'Seznam čekatelů' },
  'nav.profile': { en: 'Profile', ru: 'Профиль', cs: 'Profil' },
  'nav.logout': { en: 'Logout', ru: 'Выйти', cs: 'Odhlásit se' },
  
  'login.title': { en: 'Sign in to your account', ru: 'Войдите в свой аккаунт', cs: 'Přihlaste se ke svému účtu' },
  'login.subtitle': { en: 'Sign in to your account', ru: 'Войдите в свой аккаунт', cs: 'Přihlaste se ke svému účtu' },
  'login.email': { en: 'Email', ru: 'Email', cs: 'Email' },
  'login.password': { en: 'Password', ru: 'Пароль', cs: 'Heslo' },
  'login.signIn': { en: 'Sign in', ru: 'Войти', cs: 'Přihlásit se' },
  'login.loggingIn': { en: 'Logging in...', ru: 'Вход...', cs: 'Přihlašování...' },
  'login.dontHaveAccount': { en: "Don't have an account?", ru: 'Нет аккаунта?', cs: 'Nemáte účet?' },
  'login.signUp': { en: 'Sign up', ru: 'Зарегистрироваться', cs: 'Registrovat se' },
  'login.failed': { en: 'Login failed', ru: 'Ошибка входа', cs: 'Přihlášení se nezdařilo' },
  'login.forgotPassword': { en: 'Forgot password?', ru: 'Забыли пароль?', cs: 'Zapomněli jste heslo?' },
  'forgot.subtitle': {
    en: 'Enter your email and we will send a reset link if an account exists.',
    ru: 'Укажите email — мы отправим ссылку для сброса, если аккаунт существует.',
    cs: 'Zadejte e-mail a pokud účet existuje, pošleme odkaz pro obnovení.',
  },
  'forgot.email': { en: 'Email', ru: 'Email', cs: 'Email' },
  'forgot.submit': { en: 'Send reset link', ru: 'Отправить ссылку', cs: 'Odeslat odkaz' },
  'forgot.sending': { en: 'Sending...', ru: 'Отправка...', cs: 'Odesílání...' },
  'forgot.successTitle': { en: 'Check your email', ru: 'Проверьте почту', cs: 'Zkontrolujte e-mail' },
  'forgot.success': {
    en: 'If an account with this email exists, a reset link has been sent. The link is valid for 30 minutes.',
    ru: 'Если аккаунт с таким email существует, ссылка для сброса отправлена. Ссылка действует 30 минут.',
    cs: 'Pokud účet s tímto e-mailem existuje, odkaz pro obnovení byl odeslán. Odkaz je platný 30 minut.',
  },
  'forgot.backToLogin': { en: 'Back to sign in', ru: 'Вернуться ко входу', cs: 'Zpět k přihlášení' },
  'forgot.failed': {
    en: 'Could not send the reset link. Try again later.',
    ru: 'Не удалось отправить ссылку для сброса. Попробуйте позже.',
    cs: 'Odkaz pro obnovení se nepodařilo odeslat. Zkuste to později.',
  },
  'reset.subtitle': { en: 'Choose a new password for your account.', ru: 'Придумайте новый пароль для аккаунта.', cs: 'Zvolte nové heslo pro svůj účet.' },
  'reset.newPassword': { en: 'New password', ru: 'Новый пароль', cs: 'Nové heslo' },
  'reset.confirmPassword': { en: 'Repeat new password', ru: 'Повторите новый пароль', cs: 'Zopakujte nové heslo' },
  'reset.submit': { en: 'Change password', ru: 'Изменить пароль', cs: 'Změnit heslo' },
  'reset.saving': { en: 'Saving...', ru: 'Сохранение...', cs: 'Ukládání...' },
  'reset.successTitle': { en: 'Password changed', ru: 'Пароль изменён', cs: 'Heslo změněno' },
  'reset.success': {
    en: 'Your password has been changed. Sign in with the new password; other sessions were signed out.',
    ru: 'Пароль изменён. Войдите с новым паролем; остальные сеансы завершены.',
    cs: 'Heslo bylo změněno. Přihlaste se novým heslem; ostatní relace byly odhlášeny.',
  },
  'reset.invalidTitle': { en: 'Link is not valid', ru: 'Ссылка недействительна', cs: 'Odkaz není platný' },
  'reset.invalid': {
    en: 'This reset link is invalid, has expired, or has already been used.',
    ru: 'Эта ссылка для сброса недействительна, истекла или уже была использована.',
    cs: 'Tento odkaz pro obnovení je neplatný, vypršel nebo už byl použit.',
  },
  'reset.requestNew': { en: 'Request a new link', ru: 'Запросить новую ссылку', cs: 'Vyžádat nový odkaz' },
  'reset.backToLogin': { en: 'Back to sign in', ru: 'Вернуться ко входу', cs: 'Zpět k přihlášení' },
  'reset.failed': {
    en: 'Could not change the password. Try again later.',
    ru: 'Не удалось изменить пароль. Попробуйте позже.',
    cs: 'Heslo se nepodařilo změnit. Zkuste to později.',
  },
  
  'dashboard.title': { en: 'Workday', ru: 'Рабочий день', cs: 'Pracovní den' },
  'dashboard.subtitle': { en: 'Appointments and the work ahead, in one place.', ru: 'Записи и дела на сегодня — в одном месте.', cs: 'Dnešní návštěvy a práce na jednom místě.' },
  'dashboard.greeting.morning': {"en":"Good morning","ru":"Доброе утро","cs":"Dobré ráno"},
  'dashboard.greeting.afternoon': {"en":"Good afternoon","ru":"Добрый день","cs":"Dobré odpoledne"},
  'dashboard.greeting.evening': {"en":"Good evening","ru":"Добрый вечер","cs":"Dobrý večer"},
  'dashboard.monthlyRevenue': { en: 'Monthly Revenue', ru: 'Месячный доход', cs: 'Měsíční příjem' },
  'dashboard.monthlyProfit': { en: 'Monthly Profit', ru: 'Месячная прибыль', cs: 'Měsíční zisk' },
  'dashboard.monthlyExpenses': { en: 'Monthly Expenses', ru: 'Месячные расходы', cs: 'Měsíční výdaje' },
  'dashboard.profitMargin': { en: 'Profit Margin', ru: 'Рентабельность', cs: 'Zisková marže' },
  'dashboard.margin': { en: 'Margin', ru: 'Маржа', cs: 'Marže' },
  'dashboard.thisMonth': { en: 'This month', ru: 'Этот месяц', cs: 'Tento měsíc' },
  'dashboard.reservations': { en: 'Reservations', ru: 'Бронирования', cs: 'Rezervace' },
  'dashboard.totalVisits': { en: 'Total Visits', ru: 'Всего визитов', cs: 'Celkem návštěv' },
  'dashboard.completedVisits': { en: 'Completed', ru: 'Завершено', cs: 'Dokončeno' },
  'dashboard.plannedVisits': { en: 'Planned', ru: 'Запланировано', cs: 'Plánováno' },
  'dashboard.cancelledVisits': { en: 'Cancelled', ru: 'Отменено', cs: 'Zrušeno' },
  'dashboard.totalClients': { en: 'Total Clients', ru: 'Всего клиентов', cs: 'Celkem klientů' },
  'dashboard.newClients': { en: 'New Clients', ru: 'Новые клиенты', cs: 'Noví klienti' },
  'dashboard.averageSpending': { en: 'Average Spending', ru: 'Средние траты', cs: 'Průměrné výdaje' },
  'dashboard.quickStatus': { en: 'Quick Status', ru: 'Быстрый статус', cs: 'Rychlý status' },
  'dashboard.noVisits': { en: 'No visits yet', ru: 'Пока нет визитов', cs: 'Zatím žádné návštěvy' },
  'dashboard.noVisitsDescription': { en: 'Create your first visit to see statistics here', ru: 'Создайте первый визит, чтобы увидеть статистику', cs: 'Vytvořte první návštěvu, abyste zde viděli statistiky' },
  'dashboard.noClients': { en: 'No clients yet', ru: 'Пока нет клиентов', cs: 'Zatím žádní klienti' },
  'dashboard.noClientsDescription': { en: 'Add your first client to see statistics here', ru: 'Добавьте первого клиента, чтобы увидеть статистику', cs: 'Přidejte svého prvního klienta, abyste zde viděli statistiky' },
  'dashboard.noData': { en: 'No data available', ru: 'Нет данных', cs: 'Žádná data' },
  'dashboard.noProfitData': { en: 'No profit data available for this month', ru: 'Нет данных о прибыли за этот месяц', cs: 'Žádná data o zisku za tento měsíc' },
  
  'clients.title': { en: 'Clients', ru: 'Клиенты', cs: 'Klienti' },
  'clients.addClient': { en: 'Add Client', ru: 'Добавить клиента', cs: 'Přidat klienta' },
  'clients.searchPlaceholder': { en: 'Search by name, phone, or email...', ru: 'Поиск по имени, телефону или email...', cs: 'Hledat podle jména, telefonu nebo emailu...' },
  'clients.allGenders': { en: 'All Genders', ru: 'Любой пол', cs: 'Všechna pohlaví' },
  'clients.male': { en: 'Male', ru: 'Мужской', cs: 'Muž' },
  'clients.female': { en: 'Female', ru: 'Женский', cs: 'Žena' },
  'clients.other': { en: 'Other', ru: 'Другое', cs: 'Jiné' },
  'clients.clearFilters': { en: 'Clear filters', ru: 'Очистить фильтры', cs: 'Vymazat filtry' },
  'clients.noClientsMatch': { en: 'No clients match your filters', ru: 'Нет клиентов, соответствующих фильтрам', cs: 'Žádní klienti neodpovídají filtru' },
  'clients.noClientsFound': { en: 'No clients found', ru: 'Клиенты не найдены', cs: 'Klienti nenalezeni' },
  'clients.name': { en: 'Name', ru: 'Имя', cs: 'Jméno' },
  'clients.phone': { en: 'Phone', ru: 'Телефон', cs: 'Telefon' },
  'clients.email': { en: 'Email', ru: 'Email', cs: 'Email' },
  'clients.open': { en: 'Open', ru: 'Открыть', cs: 'Otevřít' },
  'clientWorkspace.fullPage': { en: 'Open full page', ru: 'Открыть отдельной страницей', cs: 'Otevřít samostatnou stránku' },
  'clientWorkspace.record': { en: 'Client record', ru: 'Карточка клиента', cs: 'Karta klienta' },
  'clientWorkspace.back': { en: 'Back to clients', ru: 'К списку клиентов', cs: 'Zpět na klienty' },
  'clientWorkspace.totalVisits': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy' },
  'clientWorkspace.completedVisits': { en: 'Completed', ru: 'Завершено', cs: 'Dokončeno' },
  'clientWorkspace.cancelledVisits': { en: 'Cancelled', ru: 'Отменено', cs: 'Zrušeno' },
  'clientWorkspace.paidTotal': { en: 'Paid', ru: 'Оплачено', cs: 'Zaplaceno' },
  'clientWorkspace.nextVisit': { en: 'Next visit', ru: 'Ближайший визит', cs: 'Nejbližší návštěva' },
  'clientWorkspace.noUpcoming': { en: 'No upcoming visits', ru: 'Ближайших визитов нет', cs: 'Žádná nadcházející návštěva' },
  'clientWorkspace.history': { en: 'Visit history', ru: 'История визитов', cs: 'Historie návštěv' },
  'clientWorkspace.historyLimited': { en: 'Showing the latest {count} past visits', ru: 'Показаны последние {count} прошедших визитов', cs: 'Zobrazeno posledních {count} proběhlých návštěv' },
  'clientWorkspace.lastVisit': { en: 'Last visit', ru: 'Последний визит', cs: 'Poslední návštěva' },
  'clientWorkspace.noVisits': { en: 'No visits yet', ru: 'Визитов пока нет', cs: 'Zatím žádné návštěvy' },
  'clientWorkspace.details': { en: 'Details', ru: 'Подробнее', cs: 'Podrobnosti' },
  'clientWorkspace.hideDetails': { en: 'Hide', ru: 'Скрыть', cs: 'Skrýt' },
  'clientWorkspace.questionnaire': { en: 'Questionnaire', ru: 'Анкета', cs: 'Dotazník' },
  'clientWorkspace.noQuestionnaire': { en: 'No questionnaire filled in', ru: 'Анкета не заполнена', cs: 'Dotazník není vyplněn' },
  'clientWorkspace.attachments': { en: 'Files', ru: 'Файлы', cs: 'Soubory' },
  'clientWorkspace.noAttachments': { en: 'No files', ru: 'Файлов нет', cs: 'Žádné soubory' },
  'clientWorkspace.notes': { en: 'Notes', ru: 'Заметки', cs: 'Poznámky' },
  'clientWorkspace.noNotes': { en: 'No notes yet', ru: 'Заметок пока нет', cs: 'Zatím žádné poznámky' },
  'clientWorkspace.notePlaceholder': { en: 'A note only your team can see', ru: 'Заметка, которую видит только команда', cs: 'Poznámka viditelná jen pro váš tým' },
  'clientWorkspace.addNote': { en: 'Add note', ru: 'Добавить заметку', cs: 'Přidat poznámku' },
  'clientWorkspace.deleteNoteConfirm': { en: 'Delete this note?', ru: 'Удалить эту заметку?', cs: 'Smazat tuto poznámku?' },
  'clientWorkspace.noteError': { en: 'Could not save the note', ru: 'Не удалось сохранить заметку', cs: 'Poznámku se nepodařilo uložit' },
  'clientWorkspace.tags': { en: 'Tags', ru: 'Теги', cs: 'Štítky' },
  'clientWorkspace.noTags': { en: 'No tags yet', ru: 'Тегов пока нет', cs: 'Zatím žádné štítky' },
  'clientWorkspace.tagPlaceholder': { en: 'Add a tag', ru: 'Добавить тег', cs: 'Přidat štítek' },
  'clientWorkspace.addTag': { en: 'Add', ru: 'Добавить', cs: 'Přidat' },
  'clientWorkspace.preferences': { en: 'Preferences', ru: 'Предпочтения', cs: 'Preference' },
  'clientWorkspace.preferencesPlaceholder': { en: 'Anything the team should know before a visit', ru: 'Что команде важно знать до визита', cs: 'Co má tým vědět před návštěvou' },
  'clientWorkspace.saveProfile': { en: 'Save tags and preferences', ru: 'Сохранить теги и предпочтения', cs: 'Uložit štítky a preference' },
  'clientWorkspace.profileError': { en: 'Could not save tags and preferences', ru: 'Не удалось сохранить теги и предпочтения', cs: 'Štítky a preference se nepodařilo uložit' },
  'clientWorkspace.forbidden': { en: 'You do not have permission to change this client', ru: 'Недостаточно прав для изменения клиента', cs: 'Nemáte oprávnění měnit tohoto klienta' },
  'clientWorkspace.dataUnavailable': { en: 'This section is unavailable', ru: 'Этот раздел недоступен', cs: 'Tato část není dostupná' },
  
  'services.subtitle': { en: 'Your service catalogue, with duration and pricing.', ru: 'Каталог услуг, длительность и стоимость.', cs: 'Katalog služeb, délka a ceny.' },
  'services.editService': { en: 'Edit service', ru: 'Редактирование услуги', cs: 'Upravit službu' },
  'services.title': { en: 'Services', ru: 'Услуги', cs: 'Služby' },
  'services.stats.total': {"en":"All services","ru":"Все услуги","cs":"Všechny služby"},
  'services.stats.avgPrice': {"en":"Average price","ru":"Средняя цена","cs":"Průměrná cena"},
  'services.stats.avgDuration': {"en":"Average length","ru":"Средняя длительность","cs":"Průměrná délka"},
  'services.addService': { en: 'Add Service', ru: 'Добавить услугу', cs: 'Přidat službu' },
  'services.searchPlaceholder': { en: 'Search by service name...', ru: 'Поиск по названию услуги...', cs: 'Hledat podle názvu služby...' },
  'services.allServices': { en: 'All Services', ru: 'Все услуги', cs: 'Všechny služby' },
  'services.activeOnly': { en: 'Active Only', ru: 'Только активные', cs: 'Pouze aktivní' },
  'services.inactiveOnly': { en: 'Inactive Only', ru: 'Только неактивные', cs: 'Pouze neaktivní' },
  'services.clearFilters': { en: 'Clear filters', ru: 'Очистить фильтры', cs: 'Vymazat filtry' },
  'services.noServicesMatch': { en: 'No services match your filters', ru: 'Нет услуг, соответствующих фильтрам', cs: 'Žádné služby neodpovídají filtru' },
  'services.noServicesFound': { en: 'No services found', ru: 'Услуги не найдены', cs: 'Služby nenalezeny' },
  'services.name': { en: 'Name', ru: 'Название', cs: 'Název' },
  'services.duration': { en: 'Duration', ru: 'Длительность', cs: 'Délka trvání' },
  'services.price': { en: 'Price', ru: 'Цена', cs: 'Cena' },
  'services.status': { en: 'Status', ru: 'Статус', cs: 'Stav' },
  'services.active': { en: 'Active', ru: 'Активна', cs: 'Aktivní' },
  'services.inactive': { en: 'Inactive', ru: 'Неактивна', cs: 'Neaktivní' },
  'services.min': { en: 'min', ru: 'мин', cs: 'min' },
  
  'visits.title': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy' },
  'visits.editVisit': { en: 'Edit visit', ru: 'Редактирование визита', cs: 'Upravit návštěvu' },
  'visits.newVisit': { en: 'New Visit', ru: 'Новый визит', cs: 'Nová návštěva' },
  'visits.searchPlaceholder': { en: 'Search by service or client name...', ru: 'Поиск по услуге или клиенту...', cs: 'Hledat podle služby nebo klienta...' },
  'visits.allStatuses': { en: 'All Statuses', ru: 'Все статусы', cs: 'Všechny stavy' },
  'visits.planned': { en: 'Planned', ru: 'Запланирован', cs: 'Plánováno' },
  'visits.inProgress': { en: 'In Progress', ru: 'В процессе', cs: 'Probíhá' },
  'visits.completed': { en: 'Completed', ru: 'Завершен', cs: 'Dokončeno' },
  'visits.cancelled': { en: 'Cancelled', ru: 'Отменен', cs: 'Zrušeno' },
  'visits.clearFilters': { en: 'Clear filters', ru: 'Очистить фильтры', cs: 'Vymazat filtry' },
  'visits.fromDate': { en: 'From date', ru: 'С даты', cs: 'Od data' },
  'visits.toDate': { en: 'To date', ru: 'По дату', cs: 'Do data' },
  'visits.noVisitsMatch': { en: 'No visits match your filters', ru: 'Нет визитов, соответствующих фильтрам', cs: 'Žádné návštěvy neodpovídají filtru' },
  'visits.noVisitsFound': { en: 'No visits found', ru: 'Визиты не найдены', cs: 'Návštěvy nenalezeny' },
  'visits.date': { en: 'Date', ru: 'Дата', cs: 'Datum' },
  'visits.service': { en: 'Service', ru: 'Услуга', cs: 'Služba' },
  'visits.specialist': { en: 'Specialist', ru: 'Специалист', cs: 'Specialista' },
  'visits.status': { en: 'Status', ru: 'Статус', cs: 'Stav' },
  'visits.client': { en: 'Client', ru: 'Клиент', cs: 'Klient' },
  'visits.clientList': { en: 'Client List', ru: 'Список клиентов', cs: 'Seznam klientů' },
  'visits.clientSearch': { en: 'Search Client', ru: 'Поиск клиента', cs: 'Vyhledat klienta' },
  'visits.searchClientPlaceholder': { en: 'Phone, email or client name...', ru: 'Телефон, email или имя клиента...', cs: 'Telefon, email nebo jméno klienta...' },
  'visits.clientNotFound': { en: 'No such client among yours', ru: 'Среди ваших клиентов такого нет', cs: 'Mezi vašimi klienty takový není' },
  'visits.searching': { en: 'Searching...', ru: 'Поиск...', cs: 'Vyhledávání...' },
  'visits.clientFromOtherBusiness': { en: 'Client from another business', ru: 'Клиент из другого бизнеса', cs: 'Klient z jiného podniku' },
  'visits.addToMyBusiness': { en: 'Add to my business', ru: 'Добавить в мой бизнес', cs: 'Přidat do mého podniku' },
  'visits.basicMedicalInfo': { en: 'Basic Medical Information', ru: 'Базовая медицинская информация', cs: 'Základní lékařské informace' },
  'visits.serviceName': { en: 'Service Name (if custom)', ru: 'Название услуги (если нестандартная)', cs: 'Název služby (pokud vlastní)' },
  'visits.startDateTime': { en: 'Start Date & Time', ru: 'Дата и время начала', cs: 'Datum a čas začátku' },
  'visits.endDateTime': { en: 'End Date & Time', ru: 'Дата и время окончания', cs: 'Datum a čas konce' },
  'visits.price': { en: 'Price', ru: 'Цена', cs: 'Cena' },
  'visits.notes': { en: 'Notes', ru: 'Примечания', cs: 'Poznámky' },
  'visits.selectClient': { en: 'Select client...', ru: 'Выберите клиента...', cs: 'Vyberte klienta...' },
  'visits.selectService': { en: 'Select service...', ru: 'Выберите услугу...', cs: 'Vyberte službu...' },
  'visits.createVisit': { en: 'Create Visit', ru: 'Создать визит', cs: 'Vytvořit návštěvu' },
  'visits.updateVisit': { en: 'Update Visit', ru: 'Обновить визит', cs: 'Aktualizovat návštěvu' },
  'visits.addService': { en: 'Add service', ru: 'Добавить услугу', cs: 'Přidat službu' },
  'visits.removeService': { en: 'Remove service', ru: 'Убрать услугу', cs: 'Odebrat službu' },
  'visits.moveServiceUp': { en: 'Move up', ru: 'Выше', cs: 'Nahoru' },
  'visits.moveServiceDown': { en: 'Move down', ru: 'Ниже', cs: 'Dolů' },
  'visits.chainHint': { en: 'Services run one after another from the start time. The server calculates the end, duration and total.', ru: 'Услуги идут подряд от времени начала. Конец, длительность и сумму считает сервер.', cs: 'Služby jdou po sobě od času začátku. Konec, délku a celkovou cenu počítá server.' },
  'visits.moreOptions': { en: 'More options', ru: 'Дополнительно', cs: 'Další možnosti' },
  'visits.moreOptionsHint': { en: 'Own service name, gift certificate, loyalty points', ru: 'Своё название услуги, подарочный сертификат, баллы', cs: 'Vlastní název služby, dárkový poukaz, body' },
  'visits.created': { en: 'Visit created', ru: 'Визит создан', cs: 'Návštěva vytvořena' },
  'visits.openVisit': { en: 'Open visit', ru: 'Открыть визит', cs: 'Otevřít návštěvu' },
  'visits.itemsIncomplete': { en: 'Choose a service for every row', ru: 'Выберите услугу в каждой строке', cs: 'Vyberte službu v každém řádku' },
  'visits.chainTotal': { en: 'Total', ru: 'Итого', cs: 'Celkem' },
  'visits.chainDuration': { en: 'Total duration', ru: 'Общая длительность', cs: 'Celková délka' },
  'visits.chainEnd': { en: 'Ends around', ru: 'Окончание около', cs: 'Konec kolem' },
  'visits.selectPaymentMethod': { en: 'Select payment method', ru: 'Выберите способ оплаты', cs: 'Vyberte způsob platby' },
  'visits.paymentOther': { en: 'Other', ru: 'Другое', cs: 'Jiné' },
  
  'calendar.view': { en: 'Calendar view', ru: 'Вид календаря', cs: 'Zobrazení kalendáře' },
  'calendar.timeGrid': { en: 'Day schedule, all 24 hours', ru: 'Расписание дня, все 24 часа', cs: 'Denní rozvrh, všech 24 hodin' },
  'calendar.title': { en: 'Calendar', ru: 'Календарь', cs: 'Kalendář' },
  'calendar.simpleViewDescription': { en: 'Click on a date to create a visit, or click on an existing visit to edit it.', ru: 'Нажмите на дату, чтобы создать визит, или нажмите на существующий визит, чтобы отредактировать его.', cs: 'Klikněte na datum pro vytvoření návštěvy nebo klikněte na existující návštěvu pro úpravu.' },
  'calendar.advancedViewDescription': { en: 'Click on a time slot to create a visit, or click on an existing visit to edit it.', ru: 'Нажмите на временной слот, чтобы создать визит, или нажмите на существующий визит, чтобы отредактировать его.', cs: 'Klikněte na časový slot pro vytvoření návštěvy nebo klikněte na existující návštěvu pro úpravu.' },
  'calendar.simpleView': { en: 'Month · day list', ru: 'Месяц · список дня', cs: 'Měsíc · seznam dne' },
  'calendar.advancedView': { en: 'Month · grid', ru: 'Месяц · сетка', cs: 'Měsíc · mřížka' },
  'calendar.noVisits': { en: 'No visits on this date', ru: 'Нет визитов на эту дату', cs: 'Na tento den žádné návštěvy' },
  'calendar.visit': { en: 'visit', ru: 'визит', cs: 'návštěva' },
  'calendar.visits': { en: 'visits', ru: 'визитов', cs: 'návštěv' },
  'calendar.backToCalendar': { en: 'Back to Calendar', ru: 'Назад к календарю', cs: 'Zpět do kalendáře' },
  'calendar.previous': { en: 'Previous', ru: 'Назад', cs: 'Předchozí' },
  'calendar.next': { en: 'Next', ru: 'Вперёд', cs: 'Další' },
  'calendar.more': { en: 'more', ru: 'еще', cs: 'více' },
  'calendar.monthView': { en: 'Month view', ru: 'Вид месяца', cs: 'Měsíční zobrazení' },
  'calendar.eventsThisMonth': { en: 'events this month', ru: 'событий в этом месяце', cs: 'událostí tento měsíc' },
  'calendar.selectedDay': { en: 'Selected day', ru: 'Выбранный день', cs: 'Vybraný den' },
  'calendar.insights': { en: 'Insights', ru: 'Аналитика', cs: 'Přehledy' },
  'calendar.insightsTitle': { en: 'This month breakdown', ru: 'Разбивка этого месяца', cs: 'Rozpis tohoto měsíce' },
  'calendar.searchEvents': { en: 'Search events...', ru: 'Поиск событий...', cs: 'Hledat události...' },
  'calendar.dayView': { en: 'Day', ru: 'День', cs: 'Den' },
  'calendar.dayViewDescription': { en: 'One day at a glance: time, client, price and status of every visit.', ru: 'Один день целиком: время, клиент, цена и статус каждого визита.', cs: 'Jeden den přehledně: čas, klient, cena a stav každé návštěvy.' },
  'calendar.daySchedule': { en: 'Daily schedule', ru: 'Расписание на день', cs: 'Denní rozvrh' },
  'calendar.today': { en: 'Today', ru: 'Сегодня', cs: 'Dnes' },
  'calendar.staffColumns': { en: 'By specialist', ru: 'По мастерам', cs: 'Podle specialistů' },
  'calendar.noStaff': { en: 'No specialists to show', ru: 'Нет мастеров для отображения', cs: 'Žádní specialisté k zobrazení' },
  'calendar.weekView': { en: 'Week', ru: 'Неделя', cs: 'Týden' },
  'calendar.weekViewDescription': { en: 'Seven days side by side, every visit at its own time.', ru: 'Семь дней рядом, каждый визит на своём времени.', cs: 'Sedm dní vedle sebe, každá návštěva ve svém čase.' },
  'calendar.chain': { en: 'Chain of services', ru: 'Цепочка услуг', cs: 'Řetěz služeb' },
  'calendar.chainPosition': { en: '{position} of {total}', ru: '{position} из {total}', cs: '{position} z {total}' },
  'calendar.chainServices': { en: 'Services in this visit', ru: 'Услуги в этом визите', cs: 'Služby v této návštěvě' },
  'calendar.free': { en: 'Free', ru: 'Свободно', cs: 'Volno' },
  'calendar.blocked': { en: 'Blocked', ru: 'Заблокировано', cs: 'Blokováno' },
  'calendar.nonWorking': { en: 'Non-working hours', ru: 'Нерабочие часы', cs: 'Nepracovní hodiny' },
  'calendar.detailsTitle': { en: 'Visit details', ru: 'Детали визита', cs: 'Detail návštěvy' },
  'calendar.detailsServices': { en: 'Services', ru: 'Услуги', cs: 'Služby' },
  'calendar.editVisit': { en: 'Edit visit', ru: 'Изменить визит', cs: 'Upravit návštěvu' },
  'calendar.moveFromTo': { en: 'Move: {from} → {to}', ru: 'Перенос: {from} → {to}', cs: 'Přesun: {from} → {to}' },
  'calendar.earlierVisits': { en: 'Earlier: {count}', ru: 'Раньше: {count}', cs: 'Dříve: {count}' },
  'calendar.laterVisits': { en: 'Later: {count}', ru: 'Позже: {count}', cs: 'Později: {count}' },
  'calendar.moveTitle': { en: 'Move visit', ru: 'Перенести визит', cs: 'Přesunout návštěvu' },
  'calendar.moveDate': { en: 'Date', ru: 'Дата', cs: 'Datum' },
  'calendar.moveTime': { en: 'Time', ru: 'Время', cs: 'Čas' },
  'calendar.moveSubmit': { en: 'Move', ru: 'Перенести', cs: 'Přesunout' },
  'calendar.moving': { en: 'Moving...', ru: 'Переносим...', cs: 'Přesouvám...' },
  'calendar.moveConflict': { en: 'This time is already taken. The visit stayed where it was.', ru: 'Это время уже занято. Визит остался на прежнем месте.', cs: 'Tento čas je již obsazen. Návštěva zůstala na původním místě.' },
  'calendar.moveError': { en: 'Could not move the visit', ru: 'Не удалось перенести визит', cs: 'Návštěvu se nepodařilo přesunout' },
  'calendar.moveInvalidTime': { en: 'Choose a valid date and time', ru: 'Укажите корректные дату и время', cs: 'Zadejte platné datum a čas' },
  
  'employees.title': { en: 'Employees', ru: 'Сотрудники', cs: 'Zaměstnanci' },
  'employees.add_employee': { en: 'Add Employee', ru: 'Добавить сотрудника', cs: 'Přidat zaměstnance' },
  'employees.search_placeholder': { en: 'Search employees...', ru: 'Поиск сотрудников...', cs: 'Hledat zaměstnance...' },
  'employees.active_only': { en: 'Active only', ru: 'Только активные', cs: 'Pouze aktivní' },
  'employees.employee': { en: 'Employee', ru: 'Сотрудник', cs: 'Zaměstnanec' },
  'employees.position': { en: 'Position', ru: 'Должность', cs: 'Pozice' },
  'employees.commission': { en: 'Commission', ru: 'Комиссия', cs: 'Provize' },
  'employees.base_salary': { en: 'Base Salary', ru: 'Базовая зарплата', cs: 'Základní plat' },
  'employees.status': { en: 'Status', ru: 'Статус', cs: 'Stav' },
  'employees.hired_at': { en: 'Hired At', ru: 'Дата найма', cs: 'Nástup' },
  'employees.actions': { en: 'Actions', ru: 'Действия', cs: 'Akce' },
  'employees.no_employees': { en: 'No employees found', ru: 'Сотрудники не найдены', cs: 'Žádní zaměstnanci nenalezeni' },
  'employees.unknown': { en: 'Unknown', ru: 'Неизвестно', cs: 'Neznámý' },
  'employees.active': { en: 'Active', ru: 'Активен', cs: 'Aktivní' },
  'employees.inactive': { en: 'Inactive', ru: 'Неактивен', cs: 'Neaktivní' },
  'employees.edit_employee': { en: 'Edit Employee', ru: 'Редактировать сотрудника', cs: 'Upravit zaměstnance' },
  'employees.fire': { en: 'Fire', ru: 'Уволить', cs: 'Propustit' },
  'employees.confirm_fire': { en: 'Are you sure you want to fire {name}?', ru: 'Вы уверены, что хотите уволить {name}?', cs: 'Opravdu chcete propustit {name}?' },
  'employees.salary': { en: 'Salary', ru: 'Зарплата', cs: 'Plat' },
  'employees.form_coming_soon': { en: 'Employee management form is coming soon', ru: 'Форма управления сотрудниками скоро появится', cs: 'Formulář pro správu zaměstnanců brzy přijde' },
  'employees.access_denied': { en: 'You do not have permission to view this page', ru: 'У вас нет доступа к этой странице', cs: 'Nemáte oprávnění k zobrazení této stránky' },
  'employees.select_user': { en: 'Select User', ru: 'Выберите пользователя', cs: 'Vyberte uživatele' },
  'employees.select_user_placeholder': { en: 'Select a user...', ru: 'Выберите пользователя...', cs: 'Vyberte uživatele...' },
  'employees.select_user_required': { en: 'Please select a user', ru: 'Пожалуйста, выберите пользователя', cs: 'Prosím vyberte uživatele' },
  'employees.no_available_users': { en: 'No available users found', ru: 'Доступные пользователи не найдены', cs: 'Nebyli nalezeni dostupní uživatelé' },
  'employees.position_placeholder': { en: 'e.g., Massage Therapist, Administrator', ru: 'например, Массажист, Администратор', cs: 'např. Masér, Administrátor' },
  'employees.permissions': { en: 'Permissions', ru: 'Права доступа', cs: 'Oprávnění' },
  'employees.permission_create_visits': { en: 'Can create visits', ru: 'Может создавать визиты', cs: 'Může vytvářet návštěvy' },
  'employees.permission_edit_clients': { en: 'Can edit clients', ru: 'Может редактировать клиентов', cs: 'Může upravovat klienty' },
  'employees.permission_view_financials': { en: 'Can view financial information', ru: 'Может просматривать финансовую информацию', cs: 'Může zobrazovat finanční informace' },
  'employees.permission_manage_services': { en: 'Can manage services', ru: 'Может управлять услугами', cs: 'Může spravovat služby' },
  'employees.edit_salary': { en: 'Edit Salary', ru: 'Редактировать зарплату', cs: 'Upravit plat' },
  'employees.search_user': { en: 'Search by name, email or phone...', ru: 'Поиск по имени, email или телефону...', cs: 'Vyhledat podle jména, emailu nebo telefonu...' },
  'employees.no_users_found': { en: 'No users found', ru: 'Пользователи не найдены', cs: 'Uživatelé nenalezeni' },
  'employees.commission_invalid_range': { en: 'Commission must be between 0 and 100%', ru: 'Комиссия должна быть от 0 до 100%', cs: 'Provize musí být mezi 0 a 100%' },
  'employees.base_salary_invalid': { en: 'Base salary cannot be negative', ru: 'Базовая зарплата не может быть отрицательной', cs: 'Základní plat nemůže být záporný' },
  
  'salary.my_salary': { en: 'My Salary', ru: 'Моя зарплата', cs: 'Můj plat' },
  'salary.current_unpaid': { en: 'Current Unpaid Salary', ru: 'Текущая невыплаченная зарплата', cs: 'Aktuální nevyplacený plat' },
  'salary.unpaid': { en: 'Unpaid', ru: 'Не выплачено', cs: 'Nevyplaceno' },
  'salary.period': { en: 'Period', ru: 'Период', cs: 'Období' },
  'salary.total_visits': { en: 'Total Visits', ru: 'Всего визитов', cs: 'Celkem návštěv' },
  'salary.completed': { en: 'Completed', ru: 'Завершено', cs: 'Dokončeno' },
  'salary.total': { en: 'Total', ru: 'Всего', cs: 'Celkem' },
  'salary.total_revenue': { en: 'Total Revenue', ru: 'Общий доход', cs: 'Celkový příjem' },
  'salary.total_salary': { en: 'Total Salary', ru: 'Итоговая зарплата', cs: 'Celkový plat' },
  'salary.base': { en: 'Base', ru: 'Базовая', cs: 'Základ' },
  'salary.commission': { en: 'Commission', ru: 'Комиссия', cs: 'Provize' },
  'salary.notes': { en: 'Notes', ru: 'Заметки', cs: 'Poznámky' },
  'salary.calculated_at': { en: 'Calculated at', ru: 'Рассчитано', cs: 'Vypočítáno' },
  'salary.no_unpaid_salary': { en: 'You have no unpaid salary at the moment', ru: 'У вас нет невыплаченной зарплаты', cs: 'Momentálně nemáte nevyplacený plat' },
  'salary.history': { en: 'Salary History', ru: 'История зарплат', cs: 'Historie platů' },
  'salary.visits': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy' },
  'salary.revenue': { en: 'Revenue', ru: 'Доход', cs: 'Příjem' },
  'salary.salary': { en: 'Salary', ru: 'Зарплата', cs: 'Plat' },
  'salary.status': { en: 'Status', ru: 'Статус', cs: 'Stav' },
  'salary.paid_at': { en: 'Paid At', ru: 'Выплачено', cs: 'Vyplaceno' },
  'salary.cancelled': { en: 'cancelled', ru: 'отменено', cs: 'zrušeno' },
  'salary.paid': { en: 'Paid', ru: 'Выплачено', cs: 'Vyplaceno' },
  'salary.access_denied': { en: 'You do not have permission to view this page', ru: 'У вас нет доступа к этой странице', cs: 'Nemáte oprávnění k zobrazení této stránky' },
  'salary.no_history': { en: 'No salary history available', ru: 'История зарплат отсутствует', cs: 'Historie platů není k dispozici' },
  'salary.mark_paid': { en: 'Mark as Paid', ru: 'Отметить как выплаченную', cs: 'Označit jako vyplacenou' },
  'salary.mark_paid_confirm': { en: 'Are you sure you want to mark this salary as paid?', ru: 'Вы уверены, что хотите отметить эту зарплату как выплаченную?', cs: 'Opravdu chcete označit tento plat jako vyplacený?' },
  'salary.calculate_salary': { en: 'Calculate Salary', ru: 'Рассчитать зарплату', cs: 'Vypočítat plat' },
  'salary.calculate_success': { en: 'Salary calculated successfully', ru: 'Зарплата успешно рассчитана', cs: 'Plat byl úspěšně vypočítán' },
  'salary.calculate_error': { en: 'Failed to calculate salary', ru: 'Не удалось рассчитать зарплату', cs: 'Nepodařilo se vypočítat plat' },
  'salary.mark_paid_success': { en: 'Salary marked as paid', ru: 'Зарплата отмечена как выплаченная', cs: 'Plat byl označen jako vyplacený' },
  'salary.mark_paid_error': { en: 'Failed to mark salary as paid', ru: 'Не удалось отметить зарплату как выплаченную', cs: 'Nepodařilo se označit plat jako vyplacený' },
  'salary.view_details': { en: 'View Details', ru: 'Просмотреть детали', cs: 'Zobrazit detaily' },
  'salary.calculated_by': { en: 'Calculated by', ru: 'Рассчитано', cs: 'Vypočítáno' },
  'salary.adjustments': { en: 'Adjustments', ru: 'Начисления/удержания', cs: 'Příplatky a srážky' },
  'salary.adjustments_total': { en: 'Adjustments Total', ru: 'Итого начислений', cs: 'Celkem příplatků' },
  'salary.total_with_adjustments': { en: 'Total with Adjustments', ru: 'Итого с начислениями', cs: 'Celkem s příplatky' },
  'salary.paid_amount': { en: 'Paid Amount', ru: 'Выплачено', cs: 'Vyplaceno' },
  'salary.remaining': { en: 'Remaining', ru: 'Остаток', cs: 'Zbývá' },
  'salary.payment_status': { en: 'Payment Status', ru: 'Статус выплаты', cs: 'Stav platby' },
  'salary.status.unpaid': { en: 'Unpaid', ru: 'Не выплачено', cs: 'Nevyplaceno' },
  'salary.status.partial': { en: 'Partially Paid', ru: 'Частично выплачено', cs: 'Částečně vyplaceno' },
  'salary.status.paid': { en: 'Paid', ru: 'Выплачено', cs: 'Vyplaceno' },
  'salary.status.completed': { en: 'Completed', ru: 'Завершено', cs: 'Dokončeno' },
  'salary.status.pending': { en: 'Pending', ru: 'Ожидается', cs: 'Čeká se' },
  'salary.status.failed': { en: 'Failed', ru: 'Не удалось', cs: 'Selhalo' },
  'salary.addAdjustment': { en: 'Add Adjustment', ru: 'Добавить начисление/удержание', cs: 'Přidat příplatek / srážku' },
  'salary.adjustmentType': { en: 'Type', ru: 'Тип', cs: 'Typ' },
  'salary.amount': { en: 'Amount', ru: 'Сумма', cs: 'Částka' },
  'salary.description': { en: 'Description', ru: 'Описание', cs: 'Popis' },
  'salary.bonus': { en: 'Bonus', ru: 'Бонус', cs: 'Bonus' },
  'salary.penalty': { en: 'Penalty', ru: 'Штраф', cs: 'Pokuta' },
  'salary.overtime': { en: 'Overtime', ru: 'Переработка', cs: 'Přesčasy' },
  'salary.allowance': { en: 'Allowance', ru: 'Надбавка', cs: 'Příplatek' },
  'salary.deduction': { en: 'Deduction', ru: 'Удержание', cs: 'Srážka' },
  'salary.willBeAdded': { en: 'Will be added to salary', ru: 'Будет добавлено к зарплате', cs: 'Bude přidáno k platu' },
  'salary.willBeDeducted': { en: 'Will be deducted from salary', ru: 'Будет вычтено из зарплаты', cs: 'Bude odečteno z platu' },
  'salary.adjustmentDescription': { en: 'Adjustment description', ru: 'Описание начисления/удержания', cs: 'Popis příplatku nebo srážky' },
  'salary.invalidAmount': { en: 'Invalid amount', ru: 'Неверная сумма', cs: 'Neplatná částka' },
  'salary.pending': { en: 'Pending', ru: 'Ожидается', cs: 'Čeká se' },
  'salary.failed': { en: 'Failed', ru: 'Не удалось', cs: 'Selhalo' },
  'salary.payments': { en: 'Payments', ru: 'Выплаты', cs: 'Platby' },
  'salary.recordPayment': { en: 'Record Payment', ru: 'Зарегистрировать выплату', cs: 'Zaznamenat platbu' },
  'salary.paymentDate': { en: 'Payment Date', ru: 'Дата выплаты', cs: 'Datum platby' },
  'salary.paymentMethod': { en: 'Payment Method', ru: 'Способ оплаты', cs: 'Způsob platby' },
  'salary.paymentMethod.cash': { en: 'Cash', ru: 'Наличные', cs: 'Hotovost' },
  'salary.paymentMethod.card': { en: 'Card', ru: 'Карта', cs: 'Karta' },
  'salary.paymentMethod.transfer': { en: 'Transfer', ru: 'Перевод', cs: 'Převod' },
  'salary.paymentMethod.other': { en: 'Other', ru: 'Другое', cs: 'Jiné' },
  'salary.allMethods': { en: 'All Methods', ru: 'Все методы', cs: 'Všechny způsoby platby' },
  'salary.transfer': { en: 'Transfer', ru: 'Перевод', cs: 'Převod' },
  'salary.remainingAmount': { en: 'Remaining Amount', ru: 'Остаток к выплате', cs: 'Zbývající částka' },
  'salary.exceedsRemaining': { en: 'Amount exceeds remaining amount', ru: 'Сумма превышает остаток', cs: 'Částka překračuje zbývající částku' },
  'salary.paymentNotes': { en: 'Payment notes', ru: 'Дополнительная информация о выплате', cs: 'Poznámky k platbě' },
  'salary.deleteAdjustmentConfirm': { en: 'Delete this adjustment?', ru: 'Удалить начисление?', cs: 'Smazat tento příplatek?' },
  'salary.noAdjustments': { en: 'No adjustments', ru: 'Нет начислений/удержаний', cs: 'Žádné příplatky ani srážky' },
  'salary.noPayments': { en: 'No payments', ru: 'Нет выплат', cs: 'Žádné platby' },
  'salary.tabs.current': { en: 'Current', ru: 'Текущая', cs: 'Aktuální' },
  'salary.tabs.adjustments': { en: 'Adjustments', ru: 'Начисления', cs: 'Příplatky' },
  'salary.tabs.payments': { en: 'Payments', ru: 'Выплаты', cs: 'Platby' },
  'salary.tabs.history': { en: 'History', ru: 'История', cs: 'Historie' },
  'salary.tabs.details': { en: 'Details', ru: 'Детализация', cs: 'Detaily' },
  'salary.tabs.export': { en: 'Export', ru: 'Экспорт', cs: 'Export' },
  'salary.currentCalculation': { en: 'Current Calculation', ru: 'Текущий расчет', cs: 'Aktuální výpočet' },
  'salary.currentSalary': { en: 'Current Salary', ru: 'Текущая зарплата', cs: 'Aktuální plat' },
  'salary.viewSalaryDetails': { en: 'View salary details', ru: 'Просмотр начислений и выплат', cs: 'Přehled výpočtu a výplat' },
  'salary.breakdown': { en: 'Breakdown', ru: 'Детализация', cs: 'Rozpis' },
  'salary.bonuses': { en: 'Bonuses', ru: 'Бонусы', cs: 'Bonusy' },
  'salary.totalVisits': { en: 'Total Visits', ru: 'Всего визитов', cs: 'Celkem návštěv' },
  'salary.totalRevenue': { en: 'Total Revenue', ru: 'Общий доход', cs: 'Celkový příjem' },
  'salary.periodStart': { en: 'Period Start', ru: 'Начало периода', cs: 'Začátek období' },
  'salary.periodEnd': { en: 'Period End', ru: 'Конец периода', cs: 'Konec období' },
  'salary.calculatedAt': { en: 'Calculated at', ru: 'Рассчитано', cs: 'Vypočítáno' },
  'salary.noUnpaidSalary': { en: 'No unpaid salary', ru: 'Нет невыплаченной зарплаты', cs: 'Žádný nevyplacený plat' },
  'salary.noHistory': { en: 'No history', ru: 'Нет истории зарплат', cs: 'Žádná historie' },
  'salary.export': { en: 'Export', ru: 'Экспорт отчета', cs: 'Export reportu' },
  'salary.exportDescription': { en: 'Export detailed salary report', ru: 'Экспортируйте детализированный отчет о зарплате', cs: 'Exportujte podrobný report o platu' },
  'salary.mySalaryReport': { en: 'My Salary Report', ru: 'Отчет по зарплате', cs: 'Report o platu' },
  'salary.personalReport': { en: 'Personal Report', ru: 'Персональный отчет', cs: 'Osobní report' },
  'salary.deleteAdjustment': { en: 'Delete Adjustment', ru: 'Удалить начисление', cs: 'Smazat příplatek' },
  'salary.mySalary': { en: 'My Salary', ru: 'Моя зарплата', cs: 'Můj plat' },
  'salary.fillPeriod': { en: 'Please fill in the period', ru: 'Заполните период', cs: 'Vyplňte období' },
  'salary.selectSalary': { en: 'Select salary from history', ru: 'Выберите зарплату из истории', cs: 'Vyberte plat z historie' },
  
  'nav.business': { en: 'Business', ru: 'Бизнес', cs: 'Podnikání' },
  'nav.employees': { en: 'Employees', ru: 'Сотрудники', cs: 'Zaměstnanci' },
  'nav.my_salary': { en: 'My Salary', ru: 'Моя зарплата', cs: 'Můj plat' },
  'nav.subscription': { en: 'Billing', ru: 'Биллинг', cs: 'Fakturace' },
  'nav.inventory': { en: 'Products', ru: 'Продукты', cs: 'Produkty' },
  'nav.finance': { en: 'Payments', ru: 'Платежи', cs: 'Platby' },
  'nav.analytics': { en: 'Analytics', ru: 'Аналитика', cs: 'Analytika' },
  'nav.loyalty': { en: 'Loyalty', ru: 'Лояльность', cs: 'Věrnost' },
  'nav.settings': { en: 'Settings', ru: 'Настройки', cs: 'Nastavení' },
  'nav.notifications': { en: 'Notifications', ru: 'Уведомления', cs: 'Oznámení' },
  'nav.collapse_menu': { en: 'Collapse menu', ru: 'Свернуть меню', cs: 'Sbalit nabídku' },
  'nav.expand_menu': { en: 'Expand menu', ru: 'Развернуть меню', cs: 'Rozbalit nabídku' },
  'nav.quick': { en: 'Quick navigation', ru: 'Быстрая навигация', cs: 'Rychlá navigace' },
  'nav.more': { en: 'More', ru: 'Ещё', cs: 'Nabídka' },
  'nav.primary': { en: 'PRIMARY', ru: 'ОСНОВНОЕ', cs: 'ZÁKLADNÍ' },
  'nav.menu': { en: 'Menu', ru: 'Меню', cs: 'Menu' },
  'nav.manage': { en: 'MANAGE', ru: 'УПРАВЛЕНИЕ', cs: 'SPRÁVA' },
  'nav.system': { en: 'SYSTEM', ru: 'СИСТЕМА', cs: 'SYSTÉM' },
  'nav.reports': { en: 'REPORTS', ru: 'ОТЧЁТЫ', cs: 'REPORTY' },
  
  'settings.title': { en: 'Settings', ru: 'Настройки', cs: 'Nastavení' },
  "settings.telegram.title": {"en": "Telegram", "ru": "Telegram", "cs": "Telegram"},
  "settings.telegram.hint": {"en": "Service messages from Xtrix in Telegram. The link works once, for 15 minutes.", "ru": "Служебные сообщения Xtrix в Telegram. Ссылка одноразовая и действует 15 минут.", "cs": "Servisní zprávy Xtrix v Telegramu. Odkaz funguje jednou, 15 minut."},
  "settings.telegram.link": {"en": "Link Telegram", "ru": "Привязать Telegram", "cs": "Propojit Telegram"},
  "settings.telegram.open": {"en": "Open the bot in Telegram", "ru": "Открыть бота в Telegram", "cs": "Otevřít bota v Telegramu"},
  "settings.telegram.pressStart": {"en": "Press Start in the bot, then come back here.", "ru": "Нажмите в боте «Start» и вернитесь сюда.", "cs": "V botovi stiskněte Start a vraťte se sem."},
  "settings.telegram.check": {"en": "I pressed Start", "ru": "Я нажал «Start»", "cs": "Stiskl jsem Start"},
  "settings.telegram.linkedAs": {"en": "Linked: @{username}", "ru": "Привязан: @{username}", "cs": "Propojeno: @{username}"},
  "settings.telegram.linked": {"en": "Linked", "ru": "Привязан", "cs": "Propojeno"},
  "settings.telegram.unlink": {"en": "Unlink", "ru": "Отвязать", "cs": "Odpojit"},
  "settings.telegram.failed": {"en": "Could not reach Telegram linking. Try again.", "ru": "Не удалось привязать Telegram. Попробуйте ещё раз.", "cs": "Propojení s Telegramem se nepodařilo. Zkuste to znovu."},
  "settings.telegram.codesHint": {"en": "Login codes: after the password, Xtrix asks for a code the bot sends to this chat.", "ru": "Коды входа: после пароля Xtrix спросит код, который бот пришлёт в этот чат.", "cs": "Přihlašovací kódy: po hesle Xtrix požádá o kód, který bot pošle do tohoto chatu."},
  "settings.telegram.codesOn": {"en": "Login codes are on: signing in needs the code from this chat.", "ru": "Коды входа включены: для входа нужен код из этого чата.", "cs": "Přihlašovací kódy jsou zapnuté: přihlášení vyžaduje kód z tohoto chatu."},
  "settings.telegram.turnOn": {"en": "Turn on login codes", "ru": "Включить коды входа", "cs": "Zapnout přihlašovací kódy"},
  "settings.telegram.turnOff": {"en": "Turn off login codes", "ru": "Выключить коды входа", "cs": "Vypnout přihlašovací kódy"},
  "settings.telegram.codeLabel": {"en": "Code from the bot", "ru": "Код от бота", "cs": "Kód od bota"},
  "settings.telegram.codeSent": {"en": "The bot has sent a 6-digit code to this chat. It works for 5 minutes.", "ru": "Бот прислал в этот чат 6-значный код. Он действует 5 минут.", "cs": "Bot poslal do tohoto chatu 6místný kód. Platí 5 minut."},
  "settings.telegram.confirm": {"en": "Confirm", "ru": "Подтвердить", "cs": "Potvrdit"},
  "settings.telegram.cancel": {"en": "Cancel", "ru": "Отмена", "cs": "Zrušit"},
  "settings.password.title": {"en": "Password", "ru": "Пароль", "cs": "Heslo"},
  "settings.password.googleOnly": {"en": "You sign in with Google. Add a password to sign in with your email as well.", "ru": "Вы входите через Google. Добавьте пароль, чтобы входить и по email.", "cs": "Přihlašujete se přes Google. Přidejte heslo, abyste se mohli přihlásit i e-mailem."},
  "settings.password.set": {"en": "Set password", "ru": "Установить пароль", "cs": "Nastavit heslo"},
  "settings.password.sending": {"en": "Sending…", "ru": "Отправляем…", "cs": "Odesíláme…"},
  "settings.password.linkSent": {"en": "We sent a link to {email}. Open it within 30 minutes to choose your password.", "ru": "Мы отправили ссылку на {email}. Откройте её в течение 30 минут и задайте пароль.", "cs": "Poslali jsme odkaz na {email}. Otevřete ho do 30 minut a zvolte si heslo."},
  "settings.password.linkFailed": {"en": "Could not send the link. Try again later.", "ru": "Не удалось отправить ссылку. Попробуйте позже.", "cs": "Odkaz se nepodařilo odeslat. Zkuste to později."},
  "settings.password.change": {"en": "Change password", "ru": "Сменить пароль", "cs": "Změnit heslo"},
  "settings.password.changeHint": {"en": "Other devices will be signed out after the change.", "ru": "После смены пароля другие устройства выйдут из аккаунта.", "cs": "Po změně budou ostatní zařízení odhlášena."},
  "settings.password.current": {"en": "Current password", "ru": "Текущий пароль", "cs": "Současné heslo"},
  "settings.password.new": {"en": "New password", "ru": "Новый пароль", "cs": "Nové heslo"},
  "settings.password.confirm": {"en": "Repeat new password", "ru": "Повторите новый пароль", "cs": "Zopakujte nové heslo"},
  "settings.password.saving": {"en": "Saving…", "ru": "Сохраняем…", "cs": "Ukládáme…"},
  "settings.password.changed": {"en": "Password changed.", "ru": "Пароль изменён.", "cs": "Heslo bylo změněno."},
  "settings.password.failed": {"en": "Could not change the password.", "ru": "Не удалось сменить пароль.", "cs": "Heslo se nepodařilo změnit."},
  "booking.otherCategory": {"en": "Other", "ru": "Другое", "cs": "Ostatní"},
  "booking.categorySelected": {"en": "{n} selected", "ru": "выбрано: {n}", "cs": "vybráno: {n}"},
  'settings.subtitle': { en: 'Manage your account preferences', ru: 'Управляйте настройками аккаунта', cs: 'Spravujte nastavení účtu' },
  'settings.language': { en: 'Language', ru: 'Язык', cs: 'Jazyk' },
  'settings.language_description': { en: 'Select your preferred language for the interface', ru: 'Выберите предпочитаемый язык интерфейса', cs: 'Vyberte preferovaný jazyk rozhraní' },
  'settings.currency': { en: 'Currency', ru: 'Валюта', cs: 'Měna' },
  'settings.currency_description': { en: 'Select the currency for displaying amounts throughout the application', ru: 'Выберите валюту для отображения сумм во всем приложении', cs: 'Vyberte měnu pro zobrazení částek v celé aplikaci' },
  'settings.currency_eur': { en: 'Euro', ru: 'Евро', cs: 'Euro' },
  'settings.currency_usd': { en: 'US Dollar', ru: 'Доллар США', cs: 'Americký dolar' },
  'settings.currency_czk': { en: 'Czech Koruna', ru: 'Чешская крона', cs: 'Česká koruna' },
  'settings.currency_rub': { en: 'Russian Ruble', ru: 'Российский рубль', cs: 'Ruský rubl' },
  'settings.currency_uah': { en: 'Ukrainian Hryvnia', ru: 'Украинская гривна', cs: 'Ukrajinská hřivna' },
  'settings.saving': { en: 'Saving...', ru: 'Сохранение...', cs: 'Ukládání...' },
  'settings.saved': { en: 'Settings saved successfully', ru: 'Настройки успешно сохранены', cs: 'Nastavení úspěšně uloženo' },
  'settings.error_saving': { en: 'Error saving settings', ru: 'Ошибка при сохранении настроек', cs: 'Chyba při ukládání nastavení' },
  'settings.theme': { en: 'Theme', ru: 'Тема оформления', cs: 'Téma' },
  'settings.theme_description': { en: 'Select the appearance theme', ru: 'Выберите тему оформления', cs: 'Vyberte téma vzhledu' },
  'settings.theme_light': { en: 'Light', ru: 'Светлая', cs: 'Světlá' },
  'settings.theme_dark': { en: 'Dark', ru: 'Тёмная', cs: 'Tmavá' },
  'settings.theme_system': { en: 'System', ru: 'Системная', cs: 'Systémová' },
  'settings.timezone': { en: 'Timezone', ru: 'Часовой пояс', cs: 'Časové pásmo' },
  'settings.timezone_description': { en: 'Select your timezone for displaying dates and times', ru: 'Выберите часовой пояс для отображения дат и времени', cs: 'Vyberte časové pásmo pro zobrazení dat a času' },
  'settings.date_time_format': { en: 'Date and Time Format', ru: 'Формат даты и времени', cs: 'Formát data a času' },
  'settings.date_format': { en: 'Date Format', ru: 'Формат даты', cs: 'Formát data' },
  'settings.time_format': { en: 'Time Format', ru: 'Формат времени', cs: 'Formát času' },
  'settings.notifications': { en: 'Notifications', ru: 'Уведомления', cs: 'Oznámení' },
  'settings.email_notifications': { en: 'Email Notifications', ru: 'Email-уведомления', cs: 'E-mailová oznámení' },
  'settings.email_notifications_description': { en: 'Receive notifications via email', ru: 'Получать уведомления по электронной почте', cs: 'Přijímat oznámení e-mailem' },
  'settings.push_notifications': { en: 'Push Notifications', ru: 'Push-уведомления', cs: 'Push oznámení' },
  'settings.push_notifications_description': { en: 'Receive push notifications in browser', ru: 'Получать push-уведомления в браузере', cs: 'Přijímat push oznámení v prohlížeči' },
  'settings.auto_save': { en: 'Auto-save', ru: 'Автосохранение', cs: 'Automatické ukládání' },
  'settings.auto_save_enabled': { en: 'Enable Auto-save', ru: 'Включить автосохранение', cs: 'Povolit automatické ukládání' },
  'settings.auto_save_description': { en: 'Automatically save form data while editing', ru: 'Автоматически сохранять данные форм при редактировании', cs: 'Automaticky ukládat data formulářů při úpravách' },
  'settings.auto_save_interval': { en: 'Auto-save Interval', ru: 'Интервал автосохранения', cs: 'Interval automatického ukládání' },
  'settings.seconds': { en: 'seconds', ru: 'в секундах', cs: 'v sekundách' },
  'settings.export_format': { en: 'Export Format', ru: 'Формат экспорта', cs: 'Formát exportu' },
  'settings.export_format_description': { en: 'Default format for exporting data', ru: 'Формат по умолчанию для экспорта данных', cs: 'Výchozí formát pro export dat' },
  
  'inventory.title': { en: 'Inventory Management', ru: 'Управление складом', cs: 'Správa skladu' },
  'inventory.add_product': { en: 'Add Product', ru: 'Добавить товар', cs: 'Přidat produkt' },
  'inventory.edit_product': { en: 'Edit Product', ru: 'Редактировать товар', cs: 'Upravit produkt' },
  'inventory.name': { en: 'Name', ru: 'Название', cs: 'Název' },
  'inventory.description': { en: 'Description', ru: 'Описание', cs: 'Popis' },
  'inventory.category': { en: 'Category', ru: 'Категория', cs: 'Kategorie' },
  'inventory.quantity': { en: 'Quantity', ru: 'Количество', cs: 'Množství' },
  'inventory.min_quantity': { en: 'Min Quantity', ru: 'Мин. количество', cs: 'Min. množství' },
  'inventory.unit': { en: 'Unit', ru: 'Единица', cs: 'Jednotka' },
  'inventory.price': { en: 'Price', ru: 'Цена', cs: 'Cena' },
  'inventory.barcode': { en: 'Barcode', ru: 'Штрихкод', cs: 'Čárový kód' },
  'inventory.supplier': { en: 'Supplier', ru: 'Поставщик', cs: 'Dodavatel' },
  'inventory.location': { en: 'Location', ru: 'Место хранения', cs: 'Umístění' },
  'inventory.actions': { en: 'Actions', ru: 'Действия', cs: 'Akce' },
  'inventory.edit': { en: 'Edit', ru: 'Редактировать', cs: 'Upravit' },
  'inventory.confirm_delete': { en: 'Are you sure you want to delete this product?', ru: 'Вы уверены, что хотите удалить этот товар?', cs: 'Opravdu chcete smazat tento produkt?' },
  'inventory.delete': { en: 'Delete', ru: 'Удалить', cs: 'Smazat' },
  'inventory.add_quantity': { en: 'Add Quantity', ru: 'Добавить количество', cs: 'Přidat množství' },
  'inventory.add_quantity_to': { en: 'Add Quantity to', ru: 'Добавить количество в', cs: 'Přidat množství do' },
  'inventory.low_stock': { en: 'Low Stock', ru: 'Низкий остаток', cs: 'Nízký stav' },
  'inventory.low_stock_warning': { en: 'Low Stock Warning: {count} product(s) need restocking', ru: 'Предупреждение: {count} товар(ов) нуждается в пополнении', cs: 'Varování: {count} produktů potřebuje doplnění' },
  'inventory.low_stock_description': { en: 'Some products are running low. Please restock to avoid shortages.', ru: 'Некоторые товары заканчиваются. Пожалуйста, пополните склад.', cs: 'Některé produkty docházejí. Prosím doplňte sklad.' },
  'inventory.low_stock_only': { en: 'Low Stock Only', ru: 'Только низкий остаток', cs: 'Jen nízká zásoba' },
  'inventory.search_placeholder': { en: 'Search products...', ru: 'Поиск товаров...', cs: 'Hledat produkty...' },
  'inventory.no_products': { en: 'No products found', ru: 'Товары не найдены', cs: 'Produkty nenalezeny' },
  
  'analytics.title': { en: 'Analytics', ru: 'Аналитика', cs: 'Analytika' },
  'analytics.subtitle': { en: 'Advanced analytics and insights for your business', ru: 'Расширенная аналитика и выводы для вашего бизнеса', cs: 'Pokročilá analytika a poznatky pro váš podnik' },
  'analytics.retention': { en: 'Retention', ru: 'Удержание', cs: 'Retence' },
  'analytics.cohorts': { en: 'Cohorts', ru: 'Когорты', cs: 'Kohorty' },
  'analytics.trends': { en: 'Trends', ru: 'Тренды', cs: 'Trendy' },
  'analytics.forecast': { en: 'Forecast', ru: 'Прогноз', cs: 'Předpověď' },
  'analytics.services_specialists': { en: 'Services & Specialists', ru: 'Услуги и мастера', cs: 'Služby a specialisté' },
  'analytics.insights': { en: 'Insights', ru: 'Выводы', cs: 'Poznatky' },
  'analytics.benchmarks': { en: 'Benchmarks', ru: 'Сравнение с рынком', cs: 'Srovnávací hodnoty' },
  'analytics.byService': { en: 'By service', ru: 'По услугам', cs: 'Podle služeb' },
  'analytics.bySpecialist': { en: 'By specialist', ru: 'По мастерам', cs: 'Podle specialistů' },
  'analytics.forecastPeriod': { en: 'Period', ru: 'Период', cs: 'Období' },
  'analytics.forecastValue': { en: 'Forecast', ru: 'Прогноз', cs: 'Předpověď' },
  'analytics.retention_7_days': { en: '7-Day Retention', ru: 'Удержание за 7 дней', cs: '7denní retence' },
  'analytics.retention_30_days': { en: '30-Day Retention', ru: 'Удержание за 30 дней', cs: '30denní retence' },
  'analytics.retention_90_days': { en: '90-Day Retention', ru: 'Удержание за 90 дней', cs: '90denní retence' },
  'analytics.repeat_rate': { en: 'Repeat Rate', ru: 'Процент повторных клиентов', cs: 'Míra opakování' },
  'analytics.avg_days_between_visits': { en: 'Avg Days Between Visits', ru: 'Среднее дней между визитами', cs: 'Průměr dní mezi návštěvami' },
  'analytics.total_clients': { en: 'Total Clients', ru: 'Всего клиентов', cs: 'Celkem klientů' },
  'analytics.repeat_clients': { en: 'Repeat Clients', ru: 'Повторные клиенты', cs: 'Opakující se klienti' },
  'analytics.cohort_month': { en: 'Cohort Month', ru: 'Месяц когорты', cs: 'Měsíc kohorty' },
  'analytics.trend_metric': { en: 'Metric', ru: 'Метрика', cs: 'Metrika' },
  'analytics.trend_comparison': { en: 'Comparison', ru: 'Сравнение', cs: 'Porovnání' },
  'analytics.current_value': { en: 'Current', ru: 'Текущее', cs: 'Aktuální' },
  'analytics.previous_value': { en: 'Previous', ru: 'Предыдущее', cs: 'Předchozí' },
  'analytics.change': { en: 'Change', ru: 'Изменение', cs: 'Změna' },
  'analytics.change_percent': { en: 'Change %', ru: 'Изменение %', cs: 'Změna %' },
  'analytics.trend_up': { en: 'Up', ru: 'Вверх', cs: 'Nahoru' },
  'analytics.trend_down': { en: 'Down', ru: 'Вниз', cs: 'Dolů' },
  'analytics.trend_stable': { en: 'Stable', ru: 'Стабильно', cs: 'Stabilní' },
  'analytics.forecast_type': { en: 'Forecast Type', ru: 'Тип прогноза', cs: 'Typ předpovědi' },
  'analytics.forecast_periods': { en: 'Periods', ru: 'Периоды', cs: 'Období' },
  'analytics.historical_average': { en: 'Historical Average', ru: 'Историческое среднее', cs: 'Historický průměr' },
  'analytics.last_value': { en: 'Last Value', ru: 'Последнее значение', cs: 'Poslední hodnota' },
  'analytics.service_name': { en: 'Service', ru: 'Услуга', cs: 'Služba' },
  'analytics.visit_count': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy' },
  'analytics.total_revenue': { en: 'Total Revenue', ru: 'Общая выручка', cs: 'Celkový příjem' },
  'analytics.avg_price': { en: 'Avg Price', ru: 'Средняя цена', cs: 'Průměrná cena' },
  'analytics.unique_clients': { en: 'Unique Clients', ru: 'Уникальные клиенты', cs: 'Unikátní klienti' },
  'analytics.ltv_per_client': { en: 'LTV per Client', ru: 'LTV на клиента', cs: 'LTV na klienta' },
  'analytics.visits_per_client': { en: 'Visits per Client', ru: 'Визиты на клиента', cs: 'Návštěvy na klienta' },
  'analytics.specialist_name': { en: 'Specialist', ru: 'Мастер', cs: 'Specialista' },
  'analytics.avg_check': { en: 'Avg Check', ru: 'Средний чек', cs: 'Průměrná útrata' },
  'analytics.revenue_per_client': { en: 'Revenue per Client', ru: 'Выручка на клиента', cs: 'Příjem na klienta' },
  'analytics.insight_type_info': { en: 'Info', ru: 'Информация', cs: 'Informace' },
  'analytics.insight_type_warning': { en: 'Warning', ru: 'Предупреждение', cs: 'Varování' },
  'analytics.insight_type_success': { en: 'Success', ru: 'Успех', cs: 'Úspěch' },
  'analytics.insight_priority_low': { en: 'Low', ru: 'Низкий', cs: 'Nízký' },
  'analytics.insight_priority_medium': { en: 'Medium', ru: 'Средний', cs: 'Střední' },
  'analytics.insight_priority_high': { en: 'High', ru: 'Высокий', cs: 'Vysoký' },
  'analytics.benchmarks_available': { en: 'Benchmarks Available', ru: 'Сравнение с рынком доступно', cs: 'Srovnávací hodnoty dostupné' },
  'analytics.benchmarks_not_available': { en: 'Not enough data for benchmarks', ru: 'Недостаточно данных для сравнения с рынком', cs: 'Nedostatek dat pro srovnávací hodnoty' },
  'analytics.business_count': { en: 'Businesses Analyzed', ru: 'Бизнесов проанализировано', cs: 'Analyzovaných podniků' },
  'analytics.avg_check_benchmark': { en: 'Avg Check', ru: 'Средний чек', cs: 'Průměrná útrata' },
  'analytics.avg_visits_per_client': { en: 'Avg Visits per Client', ru: 'Среднее визитов на клиента', cs: 'Průměr návštěv na klienta' },
  'analytics.avg_retention_rate': { en: 'Avg Retention Rate', ru: 'Средняя удерживаемость', cs: 'Průměrná retence' },
  'analytics.avg_daily_load': { en: 'Avg Daily Load', ru: 'Средняя дневная загрузка', cs: 'Průměrné denní zatížení' },
  'analytics.no_data': { en: 'No data available', ru: 'Нет данных', cs: 'Žádná data' },
  'analytics.loading': { en: 'Loading...', ru: 'Загрузка...', cs: 'Načítání...' },
  'analytics.date_from': { en: 'Date From', ru: 'Дата от', cs: 'Datum od' },
  'analytics.date_to': { en: 'Date To', ru: 'Дата до', cs: 'Datum do' },
  'analytics.metric_revenue': { en: 'Revenue', ru: 'Выручка', cs: 'Příjem' },
  'analytics.metric_clients': { en: 'Clients', ru: 'Клиенты', cs: 'Klienti' },
  'analytics.metric_visits': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy' },
  'analytics.metric_average_check': { en: 'Average Check', ru: 'Средний чек', cs: 'Průměrná útrata' },
  'analytics.metric_load': { en: 'Load', ru: 'Загрузка', cs: 'Zatížení' },
  'analytics.comparison_mom': { en: 'Month over Month', ru: 'Месяц к месяцу', cs: 'Měsíc k měsíci' },
  'analytics.comparison_wow': { en: 'Week over Week', ru: 'Неделя к неделе', cs: 'Týden k týdnu' },
  'analytics.comparison_yoy': { en: 'Year over Year', ru: 'Год к году', cs: 'Rok k roku' },
  'analytics.forecast_revenue': { en: 'Revenue', ru: 'Выручка', cs: 'Příjem' },
  'analytics.forecast_visits': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy' },
  
  'finance.title': { en: 'Financial Reports', ru: 'Финансовые отчёты', cs: 'Finanční zprávy' },
  'finance.subtitle': { en: 'Revenue, expenses, and profit analysis', ru: 'Анализ доходов, расходов и прибыли', cs: 'Analýza příjmů, výdajů a zisku' },
  'finance.revenue': { en: 'Revenue', ru: 'Доходы', cs: 'Příjmy' },
  'finance.expenses': { en: 'Expenses', ru: 'Расходы', cs: 'Výdaje' },
  'finance.profit': { en: 'Profit', ru: 'Прибыль', cs: 'Zisk' },
  'finance.profit_margin': { en: 'Profit Margin', ru: 'Рентабельность', cs: 'Zisková marže' },
  'finance.date_from': { en: 'Date From', ru: 'Дата от', cs: 'Datum od' },
  'finance.date_to': { en: 'Date To', ru: 'Дата до', cs: 'Datum do' },
  'finance.category': { en: 'Category', ru: 'Категория', cs: 'Kategorie' },
  'finance.all_categories': { en: 'All Categories', ru: 'Все категории', cs: 'Všechny kategorie' },
  'finance.add_expense': { en: 'Add Expense', ru: 'Добавить расход', cs: 'Přidat výdaj' },
  'finance.expenses_by_category': { en: 'Expenses by Category', ru: 'Расходы по категориям', cs: 'Výdaje podle kategorií' },
  'finance.expenses_list': { en: 'Expenses List', ru: 'Список расходов', cs: 'Seznam výdajů' },
  'finance.no_expenses': { en: 'No expenses found', ru: 'Расходы не найдены', cs: 'Výdaje nenalezeny' },
  'finance.date': { en: 'Date', ru: 'Дата', cs: 'Datum' },
  'finance.description': { en: 'Description', ru: 'Описание', cs: 'Popis' },
  'finance.amount': { en: 'Amount', ru: 'Сумма', cs: 'Částka' },
  'finance.payment_method': { en: 'Payment Method', ru: 'Способ оплаты', cs: 'Způsob platby' },
  'finance.actions': { en: 'Actions', ru: 'Действия', cs: 'Akce' },
  'finance.confirm_delete': { en: 'Are you sure you want to delete this expense?', ru: 'Вы уверены, что хотите удалить этот расход?', cs: 'Opravdu chcete smazat tento výdaj?' },
  'finance.form_coming_soon': { en: 'Expense form is coming soon', ru: 'Форма добавления расхода скоро появится', cs: 'Formulář pro přidání výdaje brzy přijde' },
  'finance.currency': { en: 'Currency', ru: 'Валюта', cs: 'Měna' },
  'finance.no_category': { en: 'No Category', ru: 'Без категории', cs: 'Bez kategorie' },
  'finance.amount_required': { en: 'Amount is required and must be greater than 0', ru: 'Сумма обязательна и должна быть больше 0', cs: 'Částka je povinná a musí být větší než 0' },
  'finance.date_required': { en: 'Date is required', ru: 'Дата обязательна', cs: 'Datum je povinné' },
  'finance.description_placeholder': { en: 'Enter expense description (optional)', ru: 'Введите описание расхода (необязательно)', cs: 'Zadejte popis výdaje (volitelné)' },
  'finance.payment_cash': { en: 'Cash', ru: 'Наличные', cs: 'Hotovost' },
  'finance.payment_card': { en: 'Card', ru: 'Карта', cs: 'Karta' },
  'finance.payment_transfer': { en: 'Bank Transfer', ru: 'Банковский перевод', cs: 'Bankovní převod' },
  'finance.payment_other': { en: 'Other', ru: 'Прочее', cs: 'Jiné' },
  'finance.payments_volume': { en: 'Payments volume', ru: 'Объем платежей', cs: 'Objem plateb' },
  'finance.completed': { en: 'completed', ru: 'завершено', cs: 'dokončeno' },
  'finance.total': { en: 'Total', ru: 'Итого', cs: 'Celkem' },
  
  'subscription.title': { en: 'Subscription Management', ru: 'Управление подпиской', cs: 'Správa předplatného' },
  'trial.banner_active': { en: 'Trial period: {days} days remaining (until {date})', ru: 'Пробный период: осталось {days} дн. (до {date})', cs: 'Zkušební období: zbývá {days} dní (do {date})' },
  'trial.banner_cta': { en: 'Choose Plan', ru: 'Выбрать тариф', cs: 'Vybrat tarif' },
  'trial.banner_expired': { en: 'Trial ended. Your salon data is preserved. Choose a plan to continue.', ru: 'Пробный период завершён. Ваши данные сохранены. Выберите тариф для продолжения.', cs: 'Zkušební období skončilo. Vaše data jsou uložena. Vyberte tarif pro pokračování.' },
  'subscription.usage_title': { en: 'Plan Usage and Entitlements', ru: 'Использование тарифа и лимиты', cs: 'Využití tarifu a limity' },
  'subscription.crm_usage': {"en": "CRM: Visits this month", "ru": "CRM: визиты за месяц", "cs": "CRM: návštěvy tento měsíc"},
  'subscription.ai_usage': { en: 'AI Sasha: Daily Requests', ru: 'ИИ Сашенька: запросы за сегодня', cs: 'AI Saška: dnešní dotazy' },
  'subscription.within_limit': { en: 'Within limit', ru: 'В пределах тарифа', cs: 'V rámci limitu' },
  'subscription.limit_exceeded': { en: 'Limit reached', ru: 'Лимит исчерпан', cs: 'Limit vyčerpán' },
  'subscription.notRequired': { en: 'Subscription is not required for your role', ru: 'Подписка не требуется для вашей роли', cs: 'Předplatné není vyžadováno pro vaši roli' },
  'subscription.currentSubscription': { en: 'Current Subscription', ru: 'Текущая подписка', cs: 'Aktuální předplatné' },
  'subscription.trialActive': { en: 'Trial period is active', ru: 'Пробный период активен', cs: 'Zkušební období je aktivní' },
  'subscription.trialEnds': { en: 'Trial ends', ru: 'Пробный период заканчивается', cs: 'Zkušební období končí' },
  'subscription.availablePlans': { en: 'Available Plans', ru: 'Доступные тарифы', cs: 'Dostupné tarify' },
  'subscription.currentPlan': { en: 'Current Plan', ru: 'Текущий план', cs: 'Aktuální plán' },
  'subscription.subscribe': { en: 'Subscribe', ru: 'Подписаться', cs: 'Předplatit' },
  'subscription.noSubscription': { en: 'No active subscription', ru: 'Нет активной подписки', cs: 'Žádné aktivní předplatné' },
  'subscription.selectPlan': { en: 'Please select a plan above to subscribe', ru: 'Пожалуйста, выберите план выше для подписки', cs: 'Vyberte prosím plán výše pro předplatné' },
  'subscription.noPlansAvailable': { en: 'No subscription plans available for your role', ru: 'Нет доступных планов для вашей роли', cs: 'Žádné dostupné plány pro vaši roli' },
  'subscription.contactAdmin': { en: 'Please contact administrator to create subscription plans', ru: 'Обратитесь к администратору для создания планов подписки', cs: 'Kontaktujte správce pro vytvoření plánů předplatného' },
  'subscription.cancel': { en: 'Cancel Subscription', ru: 'Отменить подписку', cs: 'Zrušit předplatné' },
  'subscription.cancelled': { en: 'Cancelled', ru: 'Отменена', cs: 'Zrušeno' },
  'subscription.reactivate': { en: 'Reactivate', ru: 'Возобновить', cs: 'Obnovit' },
  'subscription.pendingCancellation': { en: 'Pending Cancellation', ru: 'Ожидает отмены', cs: 'Čeká na zrušení' },
  'subscription.transactionHistory': { en: 'Transaction History', ru: 'История транзакций', cs: 'Historie transakcí' },
  'subscription.history': { en: 'Subscription History', ru: 'История подписок', cs: 'Historie předplatného' },
  'subscription.status_label': { en: 'Status', ru: 'Статус', cs: 'Stav' },
  'subscription.status.active': { en: 'Active', ru: 'Активна', cs: 'Aktivní' },
  'subscription.status.cancelled': { en: 'Cancelled', ru: 'Отменена', cs: 'Zrušeno' },
  'subscription.status.expired': { en: 'Expired', ru: 'Истекла', cs: 'Vypršelo' },
  'subscription.status.past_due': { en: 'Payment overdue', ru: 'Платёж просрочен', cs: 'Platba po splatnosti' },
  'subscription.transaction.succeeded': { en: 'Paid', ru: 'Оплачено', cs: 'Vyplaceno' },
  'subscription.transaction.pending': { en: 'Pending', ru: 'В обработке', cs: 'Zpracovává se' },
  'subscription.transaction.failed': { en: 'Failed', ru: 'Не прошёл', cs: 'Selhalo' },
  'subscription.transaction.refunded': { en: 'Refunded', ru: 'Возвращён', cs: 'Vráceno' },
  'subscription.checkoutCancelled': { en: "Checkout was cancelled. You can choose a plan again.", ru: "Оплата отменена. Можно снова выбрать тариф.", cs: "Platba byla zrušena. Můžete znovu vybrat tarif." },
  'subscription.checkoutVerifyError': { en: "Could not verify the payment. Please try again.", ru: "Не удалось проверить оплату. Попробуйте ещё раз.", cs: "Platbu se nepodařilo ověřit. Zkuste to znovu." },
  'subscription.checkoutActive': { en: "Your paid subscription is active.", ru: "Оплаченная подписка активна.", cs: "Vaše placené předplatné je aktivní." },
  'subscription.checkoutPending': { en: "Payment received. Waiting for subscription activation…", ru: "Оплата получена. Ожидаем активации подписки…", cs: "Platba přijata. Čekáme na aktivaci předplatného…" },
  'subscription.checkoutUnpaid': { en: "Payment has not been completed.", ru: "Оплата ещё не завершена.", cs: "Platba ještě nebyla dokončena." },
  'subscription.checkoutChecking': { en: "Checking payment…", ru: "Проверяем оплату…", cs: "Ověřujeme platbu…" },
  'subscription.checkoutRetry': { en: "Check again", ru: "Проверить ещё раз", cs: "Zkontrolovat znovu" },
  'subscription.checkoutUnavailable': { en: 'Online payment is not available right now, please try again later', ru: 'Онлайн-оплата сейчас недоступна, попробуйте позже', cs: 'Online platba teď není dostupná, zkuste to prosím později' },
  'subscription.cancellation_date': { en: 'Cancellation Date', ru: 'Дата отмены', cs: 'Datum zrušení' },
  'subscription.days_remaining': { en: '{days} left', ru: 'осталось {days}', cs: 'ještě {days}' },
  'subscription.trial_period': { en: 'Trial Period', ru: 'Пробный период', cs: 'Zkušební období' },
  'subscription.trial_period_active': { en: 'Active', ru: 'Активен', cs: 'Aktivní' },
  'subscription.period_ends': { en: 'Period Ends', ru: 'Период заканчивается', cs: 'Období končí' },
  'subscription.per_month': { en: '/ month', ru: ' / месяц', cs: ' / měsíc' },
  'subscription.per_year': { en: '/ year', ru: ' / год', cs: ' / rok' },
  'subscription.period_days': { en: 'Period', ru: 'Период', cs: 'Období' },
  'subscription.plan_label': { en: 'Plan', ru: 'План', cs: 'Plán' },
  'subscription.created_label': { en: 'Created', ru: 'Создано', cs: 'Vytvořeno' },
  'subscription.period_end_label': { en: 'Period End', ru: 'Конец периода', cs: 'Konec období' },
  'subscription.plan_number': { en: 'Plan', ru: 'План', cs: 'Plán' },
  'subscription.failed_subscribe': { en: 'Failed to subscribe', ru: 'Не удалось подписаться', cs: 'Nepodařilo se přihlásit' },
  'subscription.failed_cancel': { en: 'Failed to cancel subscription', ru: 'Не удалось отменить подписку', cs: 'Nepodařilo se zrušit předplatné' },
  'subscription.failed_reactivate': { en: 'Failed to reactivate subscription', ru: 'Не удалось возобновить подписку', cs: 'Nepodařilo se obnovit předplatné' },
  'subscription.active_label': { en: 'Active', ru: 'Активен', cs: 'Aktivní' },
  
  'loyalty.title': { en: 'Loyalty Program', ru: 'Программа лояльности', cs: 'Věrnostní program' },
  'loyalty.subtitle': { en: 'Manage loyalty program, levels, and promotions', ru: 'Управление программой лояльности, уровнями и акциями', cs: 'Správa věrnostního programu, úrovní a akcí' },
  'loyalty.program_settings': { en: 'Program Settings', ru: 'Настройки программы', cs: 'Nastavení programu' },
  'loyalty.levels': { en: 'Loyalty Levels', ru: 'Уровни лояльности', cs: 'Úrovně věrnosti' },
  'loyalty.promotions': { en: 'Promotions', ru: 'Акции', cs: 'Akce' },
  'loyalty.transactions': { en: 'Transactions', ru: 'Транзакции', cs: 'Transakce' },
  'loyalty.program_type': { en: 'Program Type', ru: 'Тип программы', cs: 'Typ programu' },
  'loyalty.program_points': { en: 'Points', ru: 'Баллы', cs: 'Body' },
  'loyalty.program_cashback': { en: 'Cashback', ru: 'Кэшбэк', cs: 'Cashback' },
  'loyalty.program_hybrid': { en: 'Hybrid (Points + Cashback)', ru: 'Гибрид (Баллы + Кэшбэк)', cs: 'Hybrid (Body + Cashback)' },
  'loyalty.points_per_currency': { en: 'Points per Currency Unit', ru: 'Баллов за единицу валюты', cs: 'Bodů za jednotku měny' },
  'loyalty.points_name': { en: 'Points Name', ru: 'Название баллов', cs: 'Název bodů' },
  'loyalty.currency_per_point': { en: 'Currency per Point', ru: 'Валюта за балл', cs: 'Měna za bod' },
  'loyalty.cashback_percent': { en: 'Cashback Percentage', ru: 'Процент кэшбэка', cs: 'Procento cashbacku' },
  'loyalty.use_levels': { en: 'Use Levels', ru: 'Использовать уровни', cs: 'Použít úrovně' },
  'loyalty.points_expiry_days': { en: 'Points Expiry (days)', ru: 'Срок действия баллов (дней)', cs: 'Platnost bodů (dny)' },
  'loyalty.birthday_bonus_enabled': { en: 'Enable Birthday Bonus', ru: 'Включить бонус ко дню рождения', cs: 'Povolit narozeninový bonus' },
  'loyalty.birthday_bonus_points': { en: 'Birthday Bonus Points', ru: 'Бонусные баллы ко дню рождения', cs: 'Narozeninové bonusové body' },
  'loyalty.birthday_bonus_percent': { en: 'Birthday Bonus Cashback %', ru: 'Бонусный кэшбэк ко дню рождения %', cs: 'Narozeninový cashback %' },
  'loyalty.max_bonus_payment_percent': { en: 'Max Bonus Payment %', ru: 'Макс. % оплаты бонусами', cs: 'Max. % platby bonusy' },
  'loyalty.is_active': { en: 'Active', ru: 'Активна', cs: 'Aktivní' },
  'loyalty.create_program': { en: 'Create Program', ru: 'Создать программу', cs: 'Vytvořit program' },
  'loyalty.edit_program': { en: 'Edit Program', ru: 'Редактировать программу', cs: 'Upravit program' },
  'loyalty.delete_program': { en: 'Delete Program', ru: 'Удалить программу', cs: 'Smazat program' },
  'loyalty.confirm_delete_program': { en: 'Are you sure you want to delete the loyalty program?', ru: 'Вы уверены, что хотите удалить программу лояльности?', cs: 'Opravdu chcete smazat věrnostní program?' },
  'loyalty.confirm_delete_level': { en: 'Are you sure you want to delete this level?', ru: 'Вы уверены, что хотите удалить этот уровень?', cs: 'Opravdu chcete smazat tuto úroveň?' },
  'loyalty.confirm_delete_promotion': { en: 'Are you sure you want to delete this promotion?', ru: 'Вы уверены, что хотите удалить эту акцию?', cs: 'Opravdu chcete smazat tuto akci?' },
  'loyalty.add_level': { en: 'Add Level', ru: 'Добавить уровень', cs: 'Přidat úroveň' },
  'loyalty.edit_level': { en: 'Edit Level', ru: 'Редактировать уровень', cs: 'Upravit úroveň' },
  'loyalty.level_name': { en: 'Level Name', ru: 'Название уровня', cs: 'Název úrovně' },
  'loyalty.level_number': { en: 'Level Number', ru: 'Номер уровня', cs: 'Číslo úrovně' },
  'loyalty.min_spending': { en: 'Minimum Spending', ru: 'Минимальные траты', cs: 'Minimální výdaje' },
  'loyalty.points_multiplier': { en: 'Points Multiplier', ru: 'Множитель баллов', cs: 'Násobitel bodů' },
  'loyalty.cashback_multiplier': { en: 'Cashback Multiplier', ru: 'Множитель кэшбэка', cs: 'Násobitel cashbacku' },
  'loyalty.benefits': { en: 'Benefits', ru: 'Привилегии', cs: 'Výhody' },
  'loyalty.color': { en: 'Color', ru: 'Цвет', cs: 'Barva' },
  'loyalty.add_promotion': { en: 'Add Promotion', ru: 'Добавить акцию', cs: 'Přidat akci' },
  'loyalty.edit_promotion': { en: 'Edit Promotion', ru: 'Редактировать акцию', cs: 'Upravit akci' },
  'loyalty.promotion_name': { en: 'Promotion Name', ru: 'Название акции', cs: 'Název akce' },
  'loyalty.promotion_type': { en: 'Promotion Type', ru: 'Тип акции', cs: 'Typ akce' },
  'loyalty.promotion_double_points': { en: 'Double Points', ru: 'Двойные баллы', cs: 'Dvojité body' },
  'loyalty.promotion_extra_cashback': { en: 'Extra Cashback', ru: 'Дополнительный кэшбэк', cs: 'Extra cashback' },
  'loyalty.promotion_bonus_points': { en: 'Bonus Points', ru: 'Бонусные баллы', cs: 'Bonusové body' },
  'loyalty.promotion_discount': { en: 'Discount', ru: 'Скидка', cs: 'Sleva' },
  'loyalty.bonus_points': { en: 'Bonus Points', ru: 'Бонусные баллы', cs: 'Bonusové body' },
  'loyalty.discount_percent': { en: 'Discount %', ru: 'Скидка %', cs: 'Sleva %' },
  'loyalty.start_date': { en: 'Start Date', ru: 'Дата начала', cs: 'Datum začátku' },
  'loyalty.end_date': { en: 'End Date', ru: 'Дата окончания', cs: 'Datum konce' },
  'loyalty.min_amount': { en: 'Minimum Amount', ru: 'Минимальная сумма', cs: 'Minimální částka' },
  'loyalty.for_all_clients': { en: 'For All Clients', ru: 'Для всех клиентов', cs: 'Pro všechny klienty' },
  'loyalty.for_specific_client': { en: 'For Specific Client', ru: 'Для конкретного клиента', cs: 'Pro konkrétního klienta' },
  'loyalty.client_balance': { en: 'Client Balance', ru: 'Баланс клиента', cs: 'Zůstatek klienta' },
  'loyalty.points': { en: 'Points', ru: 'Баллы', cs: 'Body' },
  'loyalty.stats.participants': { en: 'Total Participants', ru: 'Участников', cs: 'Účastníků celkem' },
  'loyalty.stats.earned': { en: 'Points Earned', ru: 'Начислено баллов', cs: 'Získané body' },
  'loyalty.stats.spent': { en: 'Points Spent', ru: 'Списано баллов', cs: 'Utracené body' },
  'loyalty.stats.active': { en: 'Active Points', ru: 'Активные баллы', cs: 'Aktivní body' },
  'loyalty.cashback': { en: 'Cashback', ru: 'Кэшбэк', cs: 'Cashback' },
  'loyalty.current_level': { en: 'Current Level', ru: 'Текущий уровень', cs: 'Aktuální úroveň' },
  'loyalty.transaction_history': { en: 'Transaction History', ru: 'История транзакций', cs: 'Historie transakcí' },
  'loyalty.transaction_type': { en: 'Type', ru: 'Тип', cs: 'Typ' },
  'loyalty.transaction_earned': { en: 'Earned', ru: 'Начислено', cs: 'Získáno' },
  'loyalty.transaction_spent': { en: 'Spent', ru: 'Потрачено', cs: 'Utráceno' },
  'loyalty.transaction_birthday': { en: 'Birthday Bonus', ru: 'Бонус ко дню рождения', cs: 'Narozeninový bonus' },
  'loyalty.transaction_level_up': { en: 'Level Up', ru: 'Повышение уровня', cs: 'Povýšení úrovně' },
  'loyalty.use_points': { en: 'Use Points', ru: 'Использовать баллы', cs: 'Použít body' },
  'loyalty.points_to_use': { en: 'Points to Use', ru: 'Баллов к использованию', cs: 'Body k použití' },
  'loyalty.cashback_to_use': { en: 'Cashback to Use', ru: 'Кэшбэк к использованию', cs: 'Cashback k použití' },
  'loyalty.discount_amount': { en: 'Discount Amount', ru: 'Сумма скидки', cs: 'Výše slevy' },
  'loyalty.no_program': { en: 'No loyalty program created', ru: 'Программа лояльности не создана', cs: 'Věrnostní program není vytvořen' },
  'loyalty.program_not_active': { en: 'Program is not active', ru: 'Программа не активна', cs: 'Program není aktivní' },
  'loyalty.activate_program': { en: 'Activate Program', ru: 'Активировать программу', cs: 'Aktivovat program' },
  'loyalty.deactivate_program': { en: 'Deactivate Program', ru: 'Деактивировать программу', cs: 'Deaktivovat program' },
  'loyalty.no_levels': { en: 'No levels created', ru: 'Уровни не созданы', cs: 'Úrovně nejsou vytvořeny' },
  'loyalty.no_promotions': { en: 'No promotions', ru: 'Акций нет', cs: 'Žádné akce' },
  'loyalty.no_transactions': { en: 'No transactions', ru: 'Транзакций нет', cs: 'Žádné transakce' },
  'loyalty.service_ids': { en: 'Service IDs (comma-separated)', ru: 'ID услуг (через запятую)', cs: 'ID služeb (oddělené čárkou)' },
  'loyalty.service_ids_placeholder': { en: 'e.g., 1, 2, 3 (leave empty for all services)', ru: 'например, 1, 2, 3 (оставьте пустым для всех услуг)', cs: 'např. 1, 2, 3 (ponechte prázdné pro všechny služby)' },
  
  'common.currency': { en: 'CZK', ru: 'CZK', cs: 'CZK' },
  'common.close': { en: 'Close', ru: 'Закрыть', cs: 'Zavřít' },
  'common.days': { en: 'days', ru: 'дней', cs: 'dny' },
  'common.actions': { en: 'Actions', ru: 'Действия', cs: 'Akce' },
  'common.moreActions': { en: 'More actions', ru: 'Другие действия', cs: 'Další akce' },
  'common.required_field': { en: 'is a required field', ru: 'обязательное поле', cs: 'je povinné pole' },
  'common.error_saving': { en: 'Error saving', ru: 'Ошибка при сохранении', cs: 'Chyba při ukládání' },
  'common.loadError': { en: 'Unable to load data', ru: 'Не удалось загрузить данные', cs: 'Data se nepodařilo načíst' },
  'common.retry': { en: 'Retry', ru: 'Повторить', cs: 'Zkusit znovu' },
  'common.offline': { en: 'No internet connection', ru: 'Нет подключения к сети', cs: 'Bez připojení k internetu' },

  'landing.preview.sampleNotice': { en: 'Illustrative workspace · fictional appointments and clients', ru: 'Пример рабочего пространства · вымышленные визиты и клиенты', cs: 'Ukázka pracovního prostoru · smyšlené návštěvy a klienti' },
  'landing.nav.toggleMenu': { en: 'Navigation menu', ru: 'Меню навигации', cs: 'Navigační nabídka' },

  'landing.hero.title': {
    en: 'Smart CRM & AI Assistant for Salons, Clinics and Car Services',
    ru: 'Умная CRM и AI-ассистент для салонов, клиник и автосервисов',
    cs: 'Chytré CRM a AI asistent pro salony, kliniky i autoservisy',
  },
  'landing.hero.subtitle': {
    en: 'Streamline client booking, schedules, analytics, and assistant tasks in one clean workspace.',
    ru: 'Онлайн-запись, расписание мастеров, клиентская база и ассистент Сашенька в едином рабочем пространстве.',
    cs: 'Online rezervace, rozvrh specialistů, klientská databáze a asistentka v jednom pracovním prostoru.',
  },
  'landing.hero.badge': {
    en: 'One platform for every business that runs on appointments',
    ru: 'Единая платформа для любого бизнеса по записи',
    cs: 'Jedna platforma pro každé podnikání na objednávku',
  },
  'landing.hero.cta_start': {
    en: 'Try for free',
    ru: 'Попробовать бесплатно',
    cs: 'Vyzkoušet zdarma',
  },
  'landing.hero.cta_login': {
    en: 'Log in',
    ru: 'Войти',
    cs: 'Přihlásit se',
  },
  'landing.hero.cta_app': {
    en: 'Open CRM',
    ru: 'Открыть CRM',
    cs: 'Otevřít CRM',
  },
  'landing.hero.preview_title': {
    en: 'Real-time schedule overview',
    ru: 'Обзор расписания в реальном времени',
    cs: 'Přehled rozvrhu v reálném čase',
  },
  'landing.hero.preview_slot1': {
    en: 'Hair styling & care · Anna · 10:00',
    ru: 'Стрижка и уход · Анна · 10:00',
    cs: 'Střih a péče · Anna · 10:00',
  },
  'landing.hero.preview_slot2': {
    en: 'Manicure · Elena · 11:30',
    ru: 'Маникюр · Елена · 11:30',
    cs: 'Manikúra · Elena · 11:30',
  },

  'landing.features.title': {
    en: 'Everything your business needs to run smoothly',
    ru: 'Всё необходимое для чёткой работы бизнеса',
    cs: 'Vše potřebné pro hladký provoz vašeho podniku',
  },
  'landing.features.subtitle': {
    en: 'Key tools for specialists, teams and owners — from salons to clinics and workshops.',
    ru: 'Ключевые инструменты для мастеров, команд и владельцев — от салонов до клиник и сервисов.',
    cs: 'Klíčové nástroje pro specialisty, týmy i majitele — od salonů po kliniky a servisy.',
  },
  'landing.features.booking_title': {
    en: 'Direct Online Booking',
    ru: 'Прямая онлайн-запись',
    cs: 'Přímá online rezervace',
  },
  'landing.features.booking_desc': {
    en: 'Turn on the public booking link in your business settings so clients can pick a service and a free slot.',
    ru: 'Включите публичную ссылку записи в настройках бизнеса — клиенты выберут услугу и свободное время.',
    cs: 'Zapněte veřejný rezervační odkaz v nastavení podniku, aby si klienti vybrali službu a volný termín.',
  },
  'landing.features.calendar_title': {
    en: 'Master Schedule Grid',
    ru: 'Журнал расписания мастеров',
    cs: 'Rozvrh a kalendář specialistů',
  },
  'landing.features.calendar_desc': {
    en: 'Visual day and week views showing appointments, buffers, and specialist shifts.',
    ru: 'Наглядная сетка дня и недели с визитами, перерывами и рабочими сменами специалистов.',
    cs: 'Přehledná mřížka dne a týdne s návštěvami, přestávkami a směnami specialistů.',
  },
  'landing.features.clients_title': {
    en: 'Client History & Profiles',
    ru: 'Клиентская база и история',
    cs: 'Klientská databáze a historie',
  },
  'landing.features.clients_desc': {
    en: 'Keep complete visit history, contact preferences, loyalty balances, and service notes.',
    ru: 'Хранение истории визитов, контактных данных, баланса лояльности и персональных заметок.',
    cs: 'Ukládání historie návštěv, kontaktních údajů, věrnostního zůstatku a poznámek.',
  },
  'landing.features.assistant_title': {
    en: 'AI Assistant Sashenka',
    ru: 'AI-ассистент Сашенька',
    cs: 'AI asistentka Saška',
  },
  'landing.features.assistant_desc': {
    en: 'Ask questions about schedule, client history, or routine tasks with natural dialogue.',
    ru: 'Диалог на естественном языке для быстрых справок по расписанию, визитам и задачам.',
    cs: 'Přirozený dialog pro rychlé dotazy na rozvrh, návštěvy a provozní úkoly.',
  },
  'landing.features.analytics_title': {
    en: 'Actionable Analytics',
    ru: 'Понятная аналитика',
    cs: 'Přehledná analytika',
  },
  'landing.features.analytics_desc': {
    en: 'Track revenue, visit dynamics, popular services, and employee productivity.',
    ru: 'Отслеживание выручки, динамики записей, популярных услуг и загрузки сотрудников.',
    cs: 'Sledování tržeb, dynamiky návštěv, oblíbených služeb a vytížení personálu.',
  },
  'landing.features.finance_title': {
    en: 'Finance & Salary Accounting',
    ru: 'Финансы и расчёт зарплат',
    cs: 'Finance a výpočet mezd',
  },
  'landing.features.finance_desc': {
    en: 'Transparent expense tracking, master commission rates, and salary calculation.',
    ru: 'Учёт расходов, прозрачный расчёт комиссий мастеров и заработной платы.',
    cs: 'Evidence výdajů, transparentní výpočet provizí specialistů a mezd.',
  },

  'landing.tour.title': {
    en: 'A closer look at the actual interface',
    ru: 'Реальный интерфейс системы',
    cs: 'Skutečné rozhraní systému',
  },
  'landing.tour.subtitle': {
    en: 'Clean, focused, and responsive — built for high-speed salon operation.',
    ru: 'Лаконичный, быстрый и отзывчивый — создан для удобной повседневной работы.',
    cs: 'Jednoduchý, rychlý a responzivní — vytvořen pro pohodlnou každodenní práci.',
  },
  'landing.tour.calendar_tab': {
    en: 'Calendar & Visits',
    ru: 'Календарь и визиты',
    cs: 'Kalendář a návštěvy',
  },
  'landing.tour.clients_tab': {
    en: 'Clients & Cards',
    ru: 'Клиенты и карточки',
    cs: 'Klienti a karty',
  },
  'landing.tour.assistant_tab': {
    en: 'Assistant Chat',
    ru: 'Чат ассистента',
    cs: 'Chat asistentky',
  },
  'landing.tour.step1_title': {
    en: 'Interactive timetable grid',
    ru: 'Интерактивная сетка расписания',
    cs: 'Interaktivní mřížka rozvrhu',
  },
  'landing.tour.step1_desc': {
    en: 'Instant slot selection, status indicators, and drag-and-drop support.',
    ru: 'Мгновенный выбор свободного времени, статусы визитов и быстрое редактирование.',
    cs: 'Okamžitý výběr volného času, stavy návštěv a rychlá úprava.',
  },
  'landing.tour.step2_title': {
    en: 'Comprehensive client profiles',
    ru: 'Подробная карточка клиента',
    cs: 'Podrobná karta klienta',
  },
  'landing.tour.step2_desc': {
    en: 'Search by phone or name, review past visits, tags, and preferences.',
    ru: 'Быстрый поиск по имени или телефону, история процедур, теги и предпочтения.',
    cs: 'Rychlé hledání podle jména nebo telefonu, historie procedur a preference.',
  },
  'landing.tour.step3_title': {
    en: 'Voice & text assistant dialogs',
    ru: 'Голосовые и текстовые диалоги',
    cs: 'Hlasové a textové dialogy s asistentem',
  },
  'landing.tour.step3_desc': {
    en: 'Get quick answers about today’s schedule without navigating multiple menus.',
    ru: 'Быстрый ответ о расписании на сегодня без долгих поисков по меню.',
    cs: 'Rychlá odpověď o rozvrhu na dnešek bez zdlouhavého hledání v menu.',
  },

  'landing.faq.title': {
    en: 'Frequently Asked Questions',
    ru: 'Часто задаваемые вопросы',
    cs: 'Často kladené otázky',
  },
  'landing.faq.subtitle': {
    en: 'Clear answers about start, trials, pricing, and your salon data.',
    ru: 'Ответы о начале работы, пробном периоде, тарифах и безопасности данных.',
    cs: 'Jasné odpovědi o začátku práce, zkušebním období, tarifech a bezpečnosti dat.',
  },
  'landing.faq.q1': {
    en: 'How does the free trial work?',
    ru: 'Как работает бесплатный пробный период?',
    cs: 'Jak funguje bezplatné zkušební období?',
  },
  'landing.faq.a1': {"en": "New salons and specialists receive 7 days of CRM and AI without a card: up to 300 visits and 50 AI requests per day.", "ru": "Новые салоны и мастера получают 7 дней CRM и ИИ без карты: до 300 визитов и 50 запросов ИИ в день.", "cs": "Nové salony a specialisté získají 7 dní CRM a AI bez karty: až 300 návštěv a 50 požadavků AI denně."},
  'landing.faq.q2': {
    en: 'Can solo specialists use Xtrix without hiring employees?',
    ru: 'Может ли частный специалист работать без сотрудников?',
    cs: 'Může soukromý specialista pracovat bez zaměstnanců?',
  },
  'landing.faq.a2': {
    en: 'Yes, Xtrix is fully adapted for solo practitioners who manage their own bookings, clients, and services.',
    ru: 'Да, Xtrix полностью адаптирован для индивидуальной работы мастера со своими клиентами, услугами и расписанием.',
    cs: 'Ano, Xtrix je plně přizpůsoben pro samostatnou práci specialisty s vlastními klienty, službami a rozvrhem.',
  },
  'landing.faq.q3': {
    en: 'How are client data and privacy protected?',
    ru: 'Как защищены данные клиентов и салона?',
    cs: 'Jak jsou chráněna data klientů a salonu?',
  },
  'landing.faq.a3': {"en": "Access to salon records is restricted by business and user role. Medical questionnaires are not included in the pilot.", "ru": "Доступ к записям ограничен салоном и ролью пользователя. Медицинские анкеты в пилот не входят.", "cs": "Přístup k záznamům je omezen salonem a rolí uživatele. Lékařské dotazníky nejsou součástí pilotu."},
  'landing.faq.q4': {
    en: 'What happens after the trial ends?',
    ru: 'Что происходит после завершения пробного периода?',
    cs: 'Co se stane po skončení zkušebního období?',
  },
  'landing.faq.a4': {"en": "After the 7-day trial, you have 3 days of viewing without editing, AI or exports. Workspace data is then unavailable until a subscription is activated.", "ru": "После 7 дней пробного периода доступны ещё 3 дня просмотра без изменений, ИИ и выгрузки. Затем доступ к данным закрывается до подключения подписки.", "cs": "Po 7denním zkušebním období máte ještě 3 dny prohlížení bez úprav, AI a exportu. Poté jsou data nedostupná do aktivace předplatného."},
  'landing.faq.q5': {"en": "When can I export data?", "ru": "Когда доступна выгрузка данных?", "cs": "Kdy lze exportovat data?"},
  'landing.faq.a5': {"en": "Exports are available while your trial or CRM subscription is active. Exports are unavailable during the three-day viewing period and after access is paused.", "ru": "Выгрузка доступна во время активного пробного периода или подписки CRM. В трёхдневном режиме просмотра и после закрытия доступа выгрузка недоступна.", "cs": "Export je dostupný během aktivního zkušebního období nebo předplatného CRM. Během tří dnů prohlížení a po pozastavení přístupu není export dostupný."},

  'landing.nav.features': {
    en: 'Features',
    ru: 'Возможности',
    cs: 'Funkce',
  },
  'landing.nav.tour': {
    en: 'Interface',
    ru: 'Интерфейс',
    cs: 'Rozhraní',
  },
  'landing.nav.faq': {
    en: 'FAQ',
    ru: 'Вопросы',
    cs: 'Časté dotazy',
  },
  'landing.nav.pricing': {
    en: 'Pricing',
    ru: 'Тарифы',
    cs: 'Ceník',
  },
  'landing.pricing.title': {
    en: 'Simple and Transparent Pricing',
    ru: 'Простые и прозрачные тарифы',
    cs: 'Jednoduchý a přehledný ceník',
  },
  'landing.pricing.subtitle': {
    en: 'Independent products for CRM and AI assistant. Pay only for what your business needs.',
    ru: 'Независимые продукты для CRM и ИИ ассистента. Выбирайте только то, что нужно вашему бизнесу.',
    cs: 'Nezávislé produkty pro CRM a AI asistentku. Plaťte jen za to, co vaše podnikání potřebuje.',
  },
  'landing.pricing.crm_tab': {
    en: 'CRM Platform',
    ru: 'CRM система',
    cs: 'CRM platforma',
  },
  'landing.pricing.ai_tab': {
    en: 'AI Assistant Sasha',
    ru: 'ИИ ассистент Сашенька',
    cs: 'AI asistentka Saška',
  },
  'landing.pricing.per_month': {
    en: '/ month',
    ru: '/ месяц',
    cs: '/ měsíc',
  },
  'landing.pricing.choose_plan': {
    en: 'Get Started',
    ru: 'Выбрать тариф',
    cs: 'Vybrat tarif',
  },
  'landing.pricing.draft_badge': {
    en: 'Draft (D01)',
    ru: 'Черновик (D01)',
    cs: 'Návrh (D01)',
  },
  'landing.pricing.loading': {
    en: 'Loading pricing plans...',
    ru: 'Загрузка тарифов...',
    cs: 'Načítání ceníku...',
  },
  'landing.pricing.error': {
    en: 'Failed to load pricing plans',
    ru: 'Не удалось загрузить тарифы',
    cs: 'Nepodařilo se načíst ceník',
  },
  'landing.nav.contact': {
    en: 'Contact',
    ru: 'Контакты',
    cs: 'Kontakt',
  },

  'landing.footer.rights': {
    en: 'All rights reserved.',
    ru: 'Все права защищены.',
    cs: 'Všechna práva vyhrazena.',
  },
  'landing.footer.privacy': {
    en: 'Privacy Policy',
    ru: 'Политика конфиденциальности',
    cs: 'Zásady ochrany osobních údajů',
  },
  'landing.footer.terms': {
    en: 'Terms of Service',
    ru: 'Условия использования',
    cs: 'Obchodní podmínky',
  },
  'landing.footer.status_preview': {
    en: 'Legal documentation preview',
    ru: 'Предварительный просмотр документов',
    cs: 'Náhled právní dokumentace',
  },
  'landing.footer.privacy_preview': {
    en: 'Xtrix isolates salon and client records. Personal data is used only to provide booking and client management services for the relevant business.',
    ru: 'Xtrix обеспечивает изоляцию данных салонов и клиентов. Персональные данные используются исключительно для предоставления услуг бронирования и ведения клиентской базы соответствующего бизнеса.',
    cs: 'Xtrix odděluje záznamy salonů a klientů. Osobní údaje se používají výhradně k poskytování rezervací a správě klientské databáze příslušného podniku.',
  },
  'landing.footer.terms_preview': {
    en: 'Subscription terms and security rules govern use of the service. The project is under active development; business details will be published before public payments are enabled.',
    ru: 'Использование сервиса регулируется условиями подписки и правилами безопасности. Настоящий проект находится в активной разработке, коммерческие реквизиты будут опубликованы до запуска публичных платежей.',
    cs: 'Používání služby se řídí podmínkami předplatného a bezpečnostními pravidly. Projekt se aktivně vyvíjí; obchodní údaje budou zveřejněny před spuštěním veřejných plateb.',
  },
  'landing.footer.contact_support': {
    en: 'Support & Questions',
    ru: 'Поддержка и вопросы',
    cs: 'Podpora a dotazy',
  },

  'notfound.title': {
    en: 'Page not found',
    ru: 'Страница не найдена',
    cs: 'Stránka nebyla nalezena',
  },
  'notfound.subtitle': {
    en: 'The requested page does not exist or has been moved.',
    ru: 'Запрошенная страница не существует или была перемещена.',
    cs: 'Požadovaná stránka neexistuje nebo byla přesunuta.',
  },
  'notfound.to_home': {
    en: 'Go to Homepage',
    ru: 'На главную страницу',
    cs: 'Na hlavní stránku',
  },
  'notfound.to_app': {
    en: 'Go to CRM Workspace',
    ru: 'В рабочее пространство CRM',
    cs: 'Do pracovního prostoru CRM',
  },
  'onboarding.welcome.ownerTitle': { en: 'Welcome to Xtrix', ru: 'Добро пожаловать в Xtrix', cs: 'Vítejte v Xtrixu' },
  'onboarding.welcome.ownerBody': { en: 'Create your business, add the first service and set working hours. You can stop and continue later.', ru: 'Создайте бизнес, добавьте первую услугу и настройте рабочие часы. Можно остановиться и продолжить позже.', cs: 'Vytvořte firmu, přidejte první službu a nastavte pracovní hodiny. Můžete přestat a pokračovat později.' },
  'onboarding.welcome.ownerContinueBody': { en: 'Your business is set up. A few setup steps are left, pick up where you stopped.', ru: 'Бизнес уже создан. Осталось несколько шагов настройки, продолжите с того места, где остановились.', cs: 'Firma je založená. Zbývá pár kroků nastavení, pokračujte tam, kde jste skončili.' },
  'onboarding.welcome.soloTitle': { en: 'Welcome to Xtrix', ru: 'Добро пожаловать в Xtrix', cs: 'Vítejte v Xtrixu' },
  'onboarding.welcome.soloBody': { en: 'Start with the first service. The workspace is already yours — no employee needed.', ru: 'Начните с первой услуги. Рабочее пространство уже ваше — сотрудник не обязателен.', cs: 'Začněte první službou. Pracovní prostor je váš — zaměstnanec není potřeba.' },
  'onboarding.welcome.staffTitle': { en: 'Welcome to the team workspace', ru: 'Добро пожаловать в рабочее пространство команды', cs: 'Vítejte v týmovém pracovním prostoru' },
  'onboarding.welcome.staffBody': { en: 'The owner has set up the business. Here you will find visits, clients and your schedule.', ru: 'Владелец уже настроил бизнес. Здесь будут визиты, клиенты и ваше расписание.', cs: 'Majitel už firmu nastavil. Najdete zde návštěvy, klienty a svůj rozvrh.' },
  'onboarding.welcome.start': { en: 'Start setup', ru: 'Начать настройку', cs: 'Začít nastavení' },
  'onboarding.welcome.open': { en: 'Open workspace', ru: 'Открыть рабочее пространство', cs: 'Otevřít pracovní prostor' },
  'onboarding.welcome.later': { en: 'Maybe later', ru: 'Позже', cs: 'Později' },
  'onboarding.checklist.expand': { en: 'Show all steps', ru: 'Все шаги настройки', cs: 'Zobrazit všechny kroky' },
  'onboarding.checklist.collapse': { en: 'Collapse steps', ru: 'Свернуть шаги', cs: 'Sbalit kroky' },
  'onboarding.checklist.title': { en: 'Getting started', ru: 'С чего начать', cs: 'Jak začít' },
  'onboarding.checklist.description': { en: 'Hide them any time and bring them back in {settings}.', ru: 'Шаги можно скрыть и вернуть в {settings}.', cs: 'Kroky můžete skrýt a vrátit je v {settings}.' },
  'onboarding.checklist.settingsLink': { en: 'Settings', ru: 'настройках', cs: 'Nastavení' },
  'onboarding.checklist.progressLabel': { en: 'Completed', ru: 'Выполнено', cs: 'Hotovo' },
  'onboarding.checklist.hide': { en: 'Hide checklist', ru: 'Скрыть список', cs: 'Skrýt seznam' },
  'onboarding.checklist.locked': { en: 'Available in an upcoming release', ru: 'Появится в ближайшем обновлении', cs: 'Bude v některé z příštích aktualizací' },
  'onboarding.checklist.done': { en: 'Done', ru: 'Готово', cs: 'Hotovo' },
  'onboarding.checklist.next': { en: 'Next step', ru: 'Следующий шаг', cs: 'Další krok' },
  'onboarding.checklist.allDone': { en: 'Setup is complete', ru: 'Настройка завершена', cs: 'Nastavení je hotové' },
  'onboarding.step.business.title': { en: 'Create your business', ru: 'Создайте бизнес', cs: 'Vytvořte firmu' },
  'onboarding.step.business.body': { en: 'Name, currency and contacts — used on documents and on the booking page.', ru: 'Название, валюта и контакты — для документов и страницы записи.', cs: 'Název, měna a kontakty — pro dokumenty a rezervační stránku.' },
  'onboarding.step.business.cta': { en: 'Create business', ru: 'Создать бизнес', cs: 'Vytvořit firmu' },
  'onboarding.step.service.title': { en: 'Add your first service', ru: 'Добавьте первую услугу', cs: 'Přidejte první službu' },
  'onboarding.step.service.body': { en: 'Price and duration are shown to clients before booking.', ru: 'Цену и длительность клиент видит до записи.', cs: 'Cenu a délku klient uvidí před rezervací.' },
  'onboarding.step.service.cta': { en: 'Add service', ru: 'Добавить услугу', cs: 'Přidat službu' },
  'onboarding.step.staff.title': { en: 'Add your team', ru: 'Добавьте команду', cs: 'Přidejte tým' },
  'onboarding.step.staff.body': { en: 'Invite a master, or keep the service assigned to you and work on your own.', ru: 'Добавьте мастера или оставьте услугу на себе и работайте сами.', cs: 'Přidejte specialistu, nebo si službu nechte a pracujte sami.' },
  'onboarding.step.staff.cta': { en: 'Add master', ru: 'Добавить мастера', cs: 'Přidat specialistu' },
  'onboarding.step.staff.soloTitle': { en: 'I work alone', ru: 'Работаю сам', cs: 'Pracuji sám' },
  'onboarding.step.staff.workAlone': { en: 'I work alone', ru: 'Работаю сам', cs: 'Pracuji sám' },
  'onboarding.step.schedule.title': { en: 'Set working hours', ru: 'Настройте рабочие часы', cs: 'Nastavte pracovní hodiny' },
  'onboarding.step.schedule.body': { en: 'Clients only see slots inside your working hours.', ru: 'Клиенты видят только окна внутри вашего графика.', cs: 'Klienti vidí jen termíny v rámci vašich hodin.' },
  'onboarding.step.schedule.cta': { en: 'Set schedule', ru: 'Настроить график', cs: 'Nastavit rozvrh' },
  'onboarding.step.booking.title': { en: 'Turn on online booking', ru: 'Включите онлайн-запись', cs: 'Zapněte online rezervace' },
  'onboarding.step.booking.body': { en: 'Share your link and let clients book a free slot themselves.', ru: 'Поделитесь ссылкой — клиенты сами выберут свободное время.', cs: 'Sdílejte odkaz a klienti si sami vyberou volný termín.' },
  'onboarding.step.booking.cta': { en: 'Set up booking', ru: 'Настроить запись', cs: 'Nastavit rezervace' },
  'onboarding.step.cancel': { en: 'Cancel', ru: 'Отмена', cs: 'Zrušit' },
  'onboarding.hint.clients.title': { en: 'Start with your first client', ru: 'Начните с первого клиента', cs: 'Začněte prvním klientem' },
  'onboarding.hint.clients.body': { en: 'A client card keeps contacts, visits and notes in one place.', ru: 'Карточка клиента хранит контакты, визиты и заметки вместе.', cs: 'Karta klienta drží kontakty, návštěvy a poznámky na jednom místě.' },
  'onboarding.hint.clients.cta': { en: 'Add client', ru: 'Добавить клиента', cs: 'Přidat klienta' },
  'onboarding.hint.services.title': { en: 'Add your first service', ru: 'Добавьте первую услугу', cs: 'Přidejte první službu' },
  'onboarding.hint.services.body': { en: 'Name, price and duration — clients see them before booking.', ru: 'Название, цена и длительность — клиент видит их до записи.', cs: 'Název, cena a délka — klient je uvidí před rezervací.' },
  'onboarding.hint.services.cta': { en: 'Add service', ru: 'Добавить услугу', cs: 'Přidat službu' },
  'onboarding.hint.calendar.title': { en: 'No visits yet', ru: 'Визитов пока нет', cs: 'Zatím žádné návštěvy' },
  'onboarding.hint.calendar.body': { en: 'Create a visit to see it on the calendar.', ru: 'Создайте визит, чтобы он появился в календаре.', cs: 'Vytvořte návštěvu, aby se objevila v kalendáři.' },
  'onboarding.hint.calendar.cta': { en: 'Create visit', ru: 'Создать визит', cs: 'Vytvořit návštěvu' },
  'onboarding.hint.dismiss': { en: 'Dismiss', ru: 'Скрыть', cs: 'Skrýt' },
  'onboarding.tour.title': { en: 'Quick tour', ru: 'Короткий тур', cs: 'Krátká prohlídka' },
  'onboarding.tour.dashboard': { en: 'Dashboard shows revenue, visits and clients at a glance.', ru: 'Панель показывает выручку, визиты и клиентов.', cs: 'Nástěnka ukazuje tržby, návštěvy a klienty.' },
  'onboarding.tour.clients': { en: 'Clients keeps cards and visit history.', ru: 'Клиенты — карточки и история визитов.', cs: 'Klienti — karty a historie návštěv.' },
  'onboarding.tour.calendar': { en: 'Calendar is your working day.', ru: 'Календарь — ваш рабочий день.', cs: 'Kalendář je váš pracovní den.' },
  'onboarding.tour.dashboardBody': { en: 'The dashboard shows the state of the business at a glance.', ru: 'На дашборде видно состояние бизнеса с первого взгляда.', cs: 'Na přehledu vidíte stav firmy na první pohled.' },
  'onboarding.tour.clientsBody': { en: 'Client cards keep contacts, visits and notes in one place.', ru: 'Карточки клиентов хранят контакты, визиты и заметки вместе.', cs: 'Karty klientů drží kontakty, návštěvy a poznámky na jednom místě.' },
  'onboarding.tour.calendarBody': { en: 'The calendar shows visits by day and by master.', ru: 'Календарь показывает визиты по дням и мастерам.', cs: 'Kalendář ukazuje návštěvy podle dnů a specialistů.' },
  'onboarding.tour.assistantBody': { en: 'Sashka helps with plans and everyday questions.', ru: 'Сашенька помогает с планами и повседневными вопросами.', cs: 'Saška pomáhá s plány a každodenními otázkami.' },
  'onboarding.tour.assistant': { en: 'The assistant plans visits and other actions from plain words.', ru: 'Ассистент планирует визиты и другие действия по тексту.', cs: 'Asistent naplánuje návštěvy a další akce z běžného textu.' },
  'onboarding.tour.next': { en: 'Next', ru: 'Дальше', cs: 'Další' },
  'onboarding.tour.back': { en: 'Back', ru: 'Назад', cs: 'Zpět' },
  'onboarding.tour.skip': { en: 'Skip', ru: 'Пропустить', cs: 'Přeskočit' },
  'onboarding.tour.done': { en: 'Got it', ru: 'Понятно', cs: 'Rozumím' },
  'onboarding.settings.title': { en: 'Hints and tour', ru: 'Подсказки и тур', cs: 'Tipy a prohlídka' },
  'onboarding.settings.description': { en: 'Show the first-run checklist and the navigation tour again. Business data is not changed.', ru: 'Снова показать чек-лист первого входа и тур по навигации. Данные бизнеса не меняются.', cs: 'Znovu zobrazit úvodní seznam a prohlídku navigace. Data firmy se nemění.' },
  'onboarding.settings.showTour': { en: 'Show tour again', ru: 'Показать тур снова', cs: 'Zobrazit prohlídku znovu' },
  'onboarding.settings.showChecklist': { en: 'Show checklist again', ru: 'Показать чек-лист снова', cs: 'Zobrazit seznam znovu' },
  'onboarding.settings.saved': { en: 'Updated', ru: 'Обновлено', cs: 'Aktualizováno' },
  'onboarding.settings.saveError': { en: 'Failed to update settings', ru: 'Не удалось обновить настройки', cs: 'Nastavení se nepodařilo aktualizovat' },
  'onboarding.error.save': { en: 'Could not save the choice. Try again.', ru: 'Не удалось сохранить выбор. Попробуйте ещё раз.', cs: 'Volbu se nepodařilo uložit. Zkuste to znovu.' },

  'nav.schedule': { en: 'Schedule', ru: 'График', cs: 'Rozvrh' },
  'schedule.title': { en: 'Work schedule', ru: 'График работы', cs: 'Pracovní rozvrh' },
  'schedule.subtitle': { en: 'Weekly hours, days off and booking rules for each master.', ru: 'Недельные часы, выходные и правила записи для каждого мастера.', cs: 'Týdenní hodiny, volné dny a pravidla rezervace pro každého specialistu.' },
  'schedule.noAccess': { en: 'Only the owner or a master can manage work schedules.', ru: 'Графиком могут управлять только владелец или мастер.', cs: 'Rozvrh mohou spravovat pouze majitel nebo specialista.' },
  'schedule.specialist': { en: 'Master', ru: 'Мастер', cs: 'Specialista' },
  'schedule.timezone': { en: 'Time zone', ru: 'Часовой пояс', cs: 'Časové pásmo' },
  'schedule.tab.weekly': { en: 'Weekly hours', ru: 'Недельные часы', cs: 'Týdenní hodiny' },
  'schedule.tab.exceptions': { en: 'Days off and blocks', ru: 'Выходные и блоки', cs: 'Volné dny a blokace' },
  'schedule.tab.rules': { en: 'Booking rules', ru: 'Правила записи', cs: 'Pravidla rezervace' },
  'schedule.weekly.hint': { en: 'Add one or more working windows per day. Times are shown in the business time zone.', ru: 'Добавьте одно или несколько рабочих окон на день. Время показано в часовом поясе бизнеса.', cs: 'Přidejte jedno nebo více pracovních oken na den. Časy jsou v časovém pásmu firmy.' },
  'schedule.weekday.mon': { en: 'Monday', ru: 'Понедельник', cs: 'Pondělí' },
  'schedule.weekday.tue': { en: 'Tuesday', ru: 'Вторник', cs: 'Úterý' },
  'schedule.weekday.wed': { en: 'Wednesday', ru: 'Среда', cs: 'Středa' },
  'schedule.weekday.thu': { en: 'Thursday', ru: 'Четверг', cs: 'Čtvrtek' },
  'schedule.weekday.fri': { en: 'Friday', ru: 'Пятница', cs: 'Pátek' },
  'schedule.weekday.sat': { en: 'Saturday', ru: 'Суббота', cs: 'Sobota' },
  'schedule.weekday.sun': { en: 'Sunday', ru: 'Воскресенье', cs: 'Neděle' },
  'schedule.dayOff': { en: 'Day off', ru: 'Выходной', cs: 'Volno' },
  'schedule.addWindow': { en: 'Add hours', ru: 'Добавить часы', cs: 'Přidat hodiny' },
  'schedule.start': { en: 'Start', ru: 'Начало', cs: 'Začátek' },
  'schedule.end': { en: 'End', ru: 'Конец', cs: 'Konec' },
  'schedule.reason': { en: 'Note', ru: 'Заметка', cs: 'Poznámka' },
  'schedule.reasonPlaceholder': { en: 'e.g. vacation', ru: 'например, отпуск', cs: 'např. dovolená' },
  'schedule.confirmDelete': { en: 'Confirm delete', ru: 'Подтвердить удаление', cs: 'Potvrdit smazání' },
  'schedule.error.nonexistentTime': { en: 'This time does not exist in the business time zone because the clocks change. Choose another time.', ru: 'Такого времени нет в часовом поясе бизнеса из-за перевода часов. Выберите другое время.', cs: 'Tento čas v časovém pásmu firmy kvůli změně času neexistuje. Vyberte jiný čas.' },
  'schedule.error.timeRange': { en: 'The end must be at least an hour after the start.', ru: 'Конец должен быть минимум на час позже начала.', cs: 'Konec musí být alespoň o hodinu po začátku.' },
  'schedule.error.bufferRange': { en: 'Buffers must be whole minutes from 0 to 1440.', ru: 'Буферы — целые минуты от 0 до 1440.', cs: 'Časové rezervy jsou celé minuty od 0 do 1440.' },
  'schedule.error.horizonRange': { en: 'The horizon must be from 1 to 365 days.', ru: 'Горизонт должен быть от 1 до 365 дней.', cs: 'Horizont musí být 1 až 365 dní.' },
  'schedule.error.leadRange': { en: 'Lead time must be from 0 to 10080 minutes.', ru: 'Время до записи должно быть от 0 до 10080 минут.', cs: 'Čas před rezervací musí být 0 až 10080 minut.' },
  'schedule.error.save': { en: 'Could not save the changes. Try again.', ru: 'Не удалось сохранить изменения. Попробуйте ещё раз.', cs: 'Změny se nepodařilo uložit. Zkuste to znovu.' },
  'schedule.error.load': { en: 'Could not load the schedule.', ru: 'Не удалось загрузить график.', cs: 'Rozvrh se nepodařilo načíst.' },
  'schedule.exceptions.hint': { en: 'A day off or custom hours replace the weekly schedule for that date only.', ru: 'Выходной или свои часы заменяют недельный график только на эту дату.', cs: 'Volno nebo vlastní hodiny nahradí týdenní rozvrh pouze pro dané datum.' },
  'schedule.exceptions.title': { en: 'Days off and vacations', ru: 'Выходные и отпуска', cs: 'Volné dny a dovolené' },
  'schedule.exceptions.closed': { en: 'Close the whole day or set special working hours for one date.', ru: 'Закройте весь день или задайте особые часы на одну дату.', cs: 'Zavřete celý den nebo nastavte zvláštní hodiny pro jedno datum.' },
  'schedule.exceptions.closedLabel': { en: 'Closed all day', ru: 'Закрыто весь день', cs: 'Zavřeno celý den' },
  'schedule.exceptions.day': { en: 'Date', ru: 'Дата', cs: 'Datum' },
  'schedule.exceptions.add': { en: 'Add day off', ru: 'Добавить выходной', cs: 'Přidat volný den' },
  'schedule.exceptions.update': { en: 'Save day', ru: 'Сохранить день', cs: 'Uložit den' },
  'schedule.exceptions.empty': { en: 'No exceptions yet.', ru: 'Исключений пока нет.', cs: 'Zatím žádné výjimky.' },
  'schedule.blocks.title': { en: 'Breaks and personal blocks', ru: 'Перерывы и личные блоки', cs: 'Přestávky a osobní blokace' },
  'schedule.blocks.hint': { en: 'Lunch, a doctor or anything else that must stay free. Times are converted from the business time zone.', ru: 'Обед, врач или другое личное время. Время пересчитывается из часового пояса бизнеса.', cs: 'Oběd, lékař nebo jiný osobní čas. Časy se převádějí z časového pásma firmy.' },
  'schedule.blocks.add': { en: 'Add block', ru: 'Добавить блок', cs: 'Přidat blokaci' },
  'schedule.blocks.empty': { en: 'No blocks yet.', ru: 'Блоков пока нет.', cs: 'Zatím žádné blokace.' },
  'schedule.rules.title': { en: 'Booking rules', ru: 'Правила записи', cs: 'Pravidla rezervace' },
  'schedule.rules.hint': { en: 'These rules only change online booking. Work windows, days off and existing visits stay as they are.', ru: 'Эти правила меняют только онлайн-запись. Рабочие окна, выходные и существующие визиты не меняются.', cs: 'Tato pravidla mění pouze online rezervace. Pracovní okna, volné dny a existující návštěvy zůstávají.' },
  'schedule.rules.noBusiness': { en: 'Create a business first to set booking rules.', ru: 'Сначала создайте бизнес, чтобы настроить правила записи.', cs: 'Nejprve vytvořte firmu pro nastavení pravidel rezervace.' },
  'schedule.rules.timezone': { en: 'Business time zone', ru: 'Часовой пояс бизнеса', cs: 'Časové pásmo firmy' },
  'schedule.rules.timezoneHint': { en: 'IANA name, for example Europe/Prague', ru: 'IANA-название, например Europe/Prague', cs: 'Název IANA, například Europe/Prague' },
  'schedule.rules.horizon': { en: 'Booking horizon, days', ru: 'Горизонт записи, дней', cs: 'Horizont rezervace, dny' },
  'schedule.rules.horizonHint': { en: 'How far ahead clients can book', ru: 'На сколько дней вперёд можно записаться', cs: 'Jak daleko dopředu lze rezervovat' },
  'schedule.rules.lead': { en: 'Minimum notice, minutes', ru: 'Минимум до записи, минут', cs: 'Minimální předstih, minuty' },
  'schedule.rules.leadHint': { en: '0 means clients can book the next free slot', ru: '0 — можно записаться на ближайшее свободное время', cs: '0 znamená rezervaci nejbližšího volného termínu' },
  'schedule.rules.readOnly': { en: 'Only the business owner can change these rules.', ru: 'Эти правила может менять только владелец бизнеса.', cs: 'Tato pravidla může měnit pouze majitel firmy.' },
  'schedule.rules.save': { en: 'Save rules', ru: 'Сохранить правила', cs: 'Uložit pravidla' },
  'schedule.rules.saved': { en: 'Rules saved.', ru: 'Правила сохранены.', cs: 'Pravidla uložena.' },
  'schedule.buffers.title': { en: 'Service buffers', ru: 'Буферы услуг', cs: 'Časové rezervy služeb' },
  'schedule.buffers.hint': { en: 'Extra time around a visit for preparation and cleanup. The service duration stays unchanged.', ru: 'Дополнительное время вокруг визита на подготовку и уборку. Длительность услуги не меняется.', cs: 'Dodatečný čas kolem návštěvy na přípravu a úklid. Délka služby zůstává stejná.' },
  'schedule.buffers.duration': { en: 'Service duration', ru: 'Длительность услуги', cs: 'Délka služby' },
  'schedule.buffers.before': { en: 'Before, min', ru: 'До, мин', cs: 'Před, min' },
  'schedule.buffers.after': { en: 'After, min', ru: 'После, мин', cs: 'Po, min' },
  'schedule.buffers.empty': { en: 'No services yet.', ru: 'Услуг пока нет.', cs: 'Zatím žádné služby.' },

  'nav.questionnaires': { en: 'Questionnaires', ru: 'Анкеты', cs: 'Dotazníky' },
  'questionnaires.title': { en: 'Questionnaires', ru: 'Анкеты', cs: 'Dotazníky' },
  'questionnaires.new': { en: 'New questionnaire', ru: 'Новая анкета', cs: 'Nový dotazník' },
  'questionnaires.emptyTitle': { en: 'No questionnaires yet', ru: 'Анкет пока нет', cs: 'Zatím žádné dotazníky' },
  'questionnaires.emptyDescription': {
    en: 'Ask guests a few questions before their visit. You choose the questions.',
    ru: 'Задайте гостям несколько вопросов перед визитом. Вопросы выбираете вы.',
    cs: 'Položte hostům několik otázek před návštěvou. Otázky volíte vy.',
  },
  'questionnaires.fieldsCount': { en: 'Fields', ru: 'Поля', cs: 'Pole' },
  'questionnaires.service': { en: 'Service', ru: 'Услуга', cs: 'Služba' },
  'questionnaires.status': { en: 'Status', ru: 'Статус', cs: 'Stav' },
  'questionnaires.updated': { en: 'Updated', ru: 'Обновлено', cs: 'Aktualizováno' },
  'questionnaires.publishedVersion': { en: 'Published version', ru: 'Опубликованная версия', cs: 'Publikovaná verze' },
  'questionnaires.draftOnly': { en: 'Draft only', ru: 'Только черновик', cs: 'Pouze koncept' },
  'questionnaires.noService': { en: 'No service', ru: 'Без услуги', cs: 'Bez služby' },
  'questionnaires.businessRequired': {
    en: 'Create your business first, questionnaires belong to it.',
    ru: 'Сначала создайте бизнес, анкеты привязаны к нему.',
    cs: 'Nejprve vytvořte firmu, dotazníky k ní patří.',
  },
  'questionnaires.noAccess': {
    en: 'Only the business owner can manage questionnaires.',
    ru: 'Управлять анкетами может только владелец бизнеса.',
    cs: 'Dotazníky může spravovat pouze majitel firmy.',
  },
  'questionnaires.untitled': { en: 'Untitled questionnaire', ru: 'Анкета без названия', cs: 'Dotazník bez názvu' },
  'questionnaires.emptyFields': {
    en: 'No fields yet. Add at least one before publishing.',
    ru: 'Полей пока нет. Добавьте хотя бы одно перед публикацией.',
    cs: 'Zatím žádná pole. Před publikováním přidejte alespoň jedno.',
  },
  'questionnaires.backToList': { en: 'Back to list', ru: 'К списку', cs: 'Zpět na seznam' },

  'questionnaireEditor.createTitle': { en: 'New questionnaire', ru: 'Новая анкета', cs: 'Nový dotazník' },
  'questionnaireEditor.editTitle': { en: 'Edit questionnaire', ru: 'Редактирование анкеты', cs: 'Úprava dotazníku' },
  'questionnaireEditor.name': { en: 'Name', ru: 'Название', cs: 'Název' },
  'questionnaireEditor.namePlaceholder': {
    en: 'e.g. Before your first visit',
    ru: 'например, Перед первым визитом',
    cs: 'např. Před první návštěvou',
  },
  'questionnaireEditor.description': { en: 'Description', ru: 'Описание', cs: 'Popis' },
  'questionnaireEditor.descriptionPlaceholder': {
    en: 'Optional note for guests',
    ru: 'Необязательное пояснение для гостей',
    cs: 'Volitelná poznámka pro hosty',
  },
  'questionnaireEditor.service': { en: 'Service', ru: 'Услуга', cs: 'Služba' },
  'questionnaireEditor.serviceHint': {
    en: 'Applied when you publish; it decides which visits can use this questionnaire.',
    ru: 'Применяется при публикации и определяет, для каких визитов доступна анкета.',
    cs: 'Použije se při publikování a určuje, pro které návštěvy je dotazník dostupný.',
  },
  'questionnaireEditor.fields': { en: 'Fields', ru: 'Поля', cs: 'Pole' },
  'questionnaireEditor.fieldsHint': {
    en: 'Guests see the questions in this order.',
    ru: 'Гости видят вопросы в этом порядке.',
    cs: 'Hosté vidí otázky v tomto pořadí.',
  },
  'questionnaireEditor.add': { en: 'Add field', ru: 'Добавить поле', cs: 'Přidat pole' },
  'questionnaireEditor.type': { en: 'Type', ru: 'Тип', cs: 'Typ' },
  'questionnaireEditor.label': { en: 'Question', ru: 'Вопрос', cs: 'Otázka' },
  'questionnaireEditor.labelPlaceholder': {
    en: 'What should the guest answer?',
    ru: 'Что должен ответить гость?',
    cs: 'Co má host odpovědět?',
  },
  'questionnaireEditor.fieldHint': { en: 'Hint', ru: 'Подсказка', cs: 'Nápověda' },
  'questionnaireEditor.fieldHintPlaceholder': {
    en: 'Optional explanation',
    ru: 'Необязательное пояснение',
    cs: 'Volitelné vysvětlení',
  },
  'questionnaireEditor.required': { en: 'Required', ru: 'Обязательный', cs: 'Povinné' },
  'questionnaireEditor.options': { en: 'Options', ru: 'Варианты', cs: 'Možnosti' },
  'questionnaireEditor.optionsHint': {
    en: 'One option per line, at least two.',
    ru: 'По одному варианту в строке, минимум два.',
    cs: 'Jedna možnost na řádek, alespoň dvě.',
  },
  'questionnaireEditor.maxSelected': { en: 'Max choices', ru: 'Максимум выборов', cs: 'Maximálně voleb' },
  'questionnaireEditor.maxSelectedHint': {
    en: 'Leave empty for no limit',
    ru: 'Оставьте пустым без ограничения',
    cs: 'Nechte prázdné bez omezení',
  },
  'questionnaireEditor.moveUp': { en: 'Move up', ru: 'Вверх', cs: 'Nahoru' },
  'questionnaireEditor.moveDown': { en: 'Move down', ru: 'Вниз', cs: 'Dolů' },
  'questionnaireEditor.remove': { en: 'Remove field', ru: 'Удалить поле', cs: 'Odebrat pole' },
  'questionnaireEditor.keyHint': { en: 'Answer key', ru: 'Ключ ответа', cs: 'Klíč odpovědi' },
  'questionnaireEditor.preview': { en: 'Preview', ru: 'Предпросмотр', cs: 'Náhled' },
  'questionnaireEditor.hidePreview': { en: 'Hide preview', ru: 'Скрыть предпросмотр', cs: 'Skrýt náhled' },
  'questionnaireEditor.previewTitle': { en: 'Guest preview', ru: 'Предпросмотр для гостя', cs: 'Náhled pro hosta' },
  'questionnaireEditor.noFields': {
    en: 'Add a field to see the preview.',
    ru: 'Добавьте поле, чтобы увидеть предпросмотр.',
    cs: 'Přidejte pole pro zobrazení náhledu.',
  },
  'questionnaireEditor.type.text': { en: 'Short text', ru: 'Короткий текст', cs: 'Krátký text' },
  'questionnaireEditor.type.long_text': { en: 'Long text', ru: 'Длинный текст', cs: 'Dlouhý text' },
  'questionnaireEditor.type.single_choice': { en: 'One option', ru: 'Один вариант', cs: 'Jedna možnost' },
  'questionnaireEditor.type.multi_choice': { en: 'Several options', ru: 'Несколько вариантов', cs: 'Několik možností' },
  'questionnaireEditor.type.boolean': { en: 'Yes / no', ru: 'Да / нет', cs: 'Ano / ne' },
  'questionnaireEditor.answerPlaceholder': { en: 'Guest answer', ru: 'Ответ гостя', cs: 'Odpověď hosta' },
  'questionnaireEditor.saveDraft': { en: 'Save draft', ru: 'Сохранить черновик', cs: 'Uložit koncept' },
  'questionnaireEditor.publish': { en: 'Publish', ru: 'Опубликовать', cs: 'Publikovat' },
  'questionnaireEditor.publishing': { en: 'Publishing...', ru: 'Публикация...', cs: 'Publikování...' },
  'questionnaireEditor.saved': { en: 'Draft saved.', ru: 'Черновик сохранён.', cs: 'Koncept uložen.' },
  'questionnaireEditor.saveError': {
    en: 'Could not save the questionnaire.',
    ru: 'Не удалось сохранить анкету.',
    cs: 'Dotazník se nepodařilo uložit.',
  },
  'questionnaireEditor.publishError': {
    en: 'Could not publish the questionnaire.',
    ru: 'Не удалось опубликовать анкету.',
    cs: 'Dotazník se nepodařilo publikovat.',
  },
  'questionnaireEditor.errorName': { en: 'Give the questionnaire a name.', ru: 'Укажите название анкеты.', cs: 'Zadejte název dotazníku.' },
  'questionnaireEditor.errorLabel': {
    en: 'Every field needs a question.',
    ru: 'У каждого поля должен быть вопрос.',
    cs: 'Každé pole potřebuje otázku.',
  },
  'questionnaireEditor.errorOptionsCount': {
    en: 'Add between 2 and 20 options.',
    ru: 'Добавьте от 2 до 20 вариантов.',
    cs: 'Přidejte 2 až 20 možností.',
  },
  'questionnaireEditor.errorOptionsDuplicate': {
    en: 'Options must be different.',
    ru: 'Варианты не должны повторяться.',
    cs: 'Možnosti se nesmí opakovat.',
  },
  'questionnaireEditor.errorOptionLong': {
    en: 'An option is too long.',
    ru: 'Один из вариантов слишком длинный.',
    cs: 'Některá možnost je příliš dlouhá.',
  },
  'questionnaireEditor.errorMaxSelected': {
    en: 'The limit must be between 1 and the number of options.',
    ru: 'Ограничение должно быть от 1 до числа вариантов.',
    cs: 'Limit musí být mezi 1 a počtem možností.',
  },
  'questionnaireEditor.errorFieldsRequired': {
    en: 'Add at least one field before publishing.',
    ru: 'Добавьте хотя бы одно поле перед публикацией.',
    cs: 'Před publikováním přidejte alespoň jedno pole.',
  },
  'questionnaireEditor.errorPlainText': {
    en: 'Use plain text without < or >.',
    ru: 'Используйте обычный текст без < и >.',
    cs: 'Použijte prostý text bez < a >.',
  },

  'bookingManage.title': { en: 'Manage booking', ru: 'Управление записью', cs: 'Správa rezervace' },
  'bookingManage.unavailableTitle': {
    en: 'This booking link is unavailable',
    ru: 'Эта ссылка на запись недоступна',
    cs: 'Tento odkaz na rezervaci není dostupný',
  },
  'bookingManage.unavailableText': {
    en: 'The link may have expired or the booking was removed. Contact the business for help.',
    ru: 'Ссылка могла устареть или запись удалена. Свяжитесь с салоном.',
    cs: 'Odkaz mohl vypršet nebo byla rezervace odstraněna. Kontaktujte firmu.',
  },
  'bookingManage.loadError': {
    en: 'Could not load the booking.',
    ru: 'Не удалось загрузить запись.',
    cs: 'Rezervaci se nepodařilo načíst.',
  },
  'bookingManage.actions': { en: 'What would you like to do?', ru: 'Что хотите сделать?', cs: 'Co chcete udělat?' },
  'bookingManage.confirmedAt': { en: 'Confirmed', ru: 'Подтверждено', cs: 'Potvrzeno' },
  'bookingManage.confirm': { en: 'Confirm booking', ru: 'Подтвердить запись', cs: 'Potvrdit rezervaci' },
  'bookingManage.confirming': { en: 'Confirming...', ru: 'Подтверждаем...', cs: 'Potvrzuji...' },
  'bookingManage.confirmed': {
    en: 'Your booking is confirmed.',
    ru: 'Запись подтверждена.',
    cs: 'Rezervace je potvrzena.',
  },
  'bookingManage.confirmError': {
    en: 'Could not confirm the booking.',
    ru: 'Не удалось подтвердить запись.',
    cs: 'Rezervaci se nepodařilo potvrdit.',
  },
  'bookingManage.reschedule': { en: 'Reschedule', ru: 'Перенести', cs: 'Přeložit' },
  'bookingManage.rescheduleTitle': {
    en: 'Choose a new time',
    ru: 'Выберите новое время',
    cs: 'Vyberte nový čas',
  },
  'bookingManage.newTime': {
    en: 'New date and time (your local time)',
    ru: 'Новая дата и время (по вашему времени)',
    cs: 'Nové datum a čas (váš místní čas)',
  },
  'bookingManage.newTimeHint': {
    en: 'Availability is checked when you save. If the time is taken, the current booking stays unchanged.',
    ru: 'Доступность проверится при сохранении. Если время занято, текущая запись не изменится.',
    cs: 'Dostupnost se ověří při uložení. Pokud je čas obsazený, stávající rezervace zůstane nezměněná.',
  },
  'bookingManage.salonTime': { en: 'Salon time', ru: 'Время салона', cs: 'Čas salonu' },
  'bookingManage.submitReschedule': { en: 'Move booking', ru: 'Перенести запись', cs: 'Přeložit rezervaci' },
  'bookingManage.rescheduling': { en: 'Moving...', ru: 'Переносим...', cs: 'Překládám...' },
  'bookingManage.rescheduled': {
    en: 'Your booking has been moved.',
    ru: 'Запись перенесена.',
    cs: 'Rezervace byla přeložena.',
  },
  'bookingManage.rescheduleError': {
    en: 'Could not move the booking.',
    ru: 'Не удалось перенести запись.',
    cs: 'Rezervaci se nepodařilo přeložit.',
  },
  'bookingManage.cancel': { en: 'Cancel booking', ru: 'Отменить запись', cs: 'Zrušit rezervaci' },
  'bookingManage.cancelQuestion': {
    en: 'Cancel this booking? The time will be released and cannot be restored.',
    ru: 'Отменить эту запись? Время освободится, восстановить его не получится.',
    cs: 'Zrušit tuto rezervaci? Čas se uvolní a již jej nebude možné obnovit.',
  },
  'bookingManage.cancelKeep': { en: 'Keep booking', ru: 'Оставить запись', cs: 'Ponechat rezervaci' },
  'bookingManage.cancelConfirm': { en: 'Yes, cancel', ru: 'Да, отменить', cs: 'Ano, zrušit' },
  'bookingManage.cancelling': { en: 'Cancelling...', ru: 'Отменяем...', cs: 'Ruším...' },
  'bookingManage.cancelled': { en: 'The booking is cancelled.', ru: 'Запись отменена.', cs: 'Rezervace je zrušena.' },
  'bookingManage.cancelError': {
    en: 'Could not cancel the booking.',
    ru: 'Не удалось отменить запись.',
    cs: 'Rezervaci se nepodařilo zrušit.',
  },
  'bookingManage.cutoffNote': {
    en: 'Online rescheduling and cancellation are available until 24 hours before the visit.',
    ru: 'Онлайн-перенос и отмена доступны не позднее чем за 24 часа до визита.',
    cs: 'Online přeložení a zrušení je možné nejpozději 24 hodin před návštěvou.',
  },
  'bookingManage.cutoffReached': {
    en: 'Online rescheduling and cancellation are closed less than 24 hours before the visit. Contact the business.',
    ru: 'Онлайн-перенос и отмена закрыты менее чем за 24 часа до визита. Свяжитесь с салоном.',
    cs: 'Online přeložení a zrušení je uzavřeno méně než 24 hodin před návštěvou. Kontaktujte firmu.',
  },
  'bookingManage.started': {
    en: 'This visit has already started.',
    ru: 'Этот визит уже начался.',
    cs: 'Tato návštěva již začala.',
  },
  'bookingManage.linkValidUntil': {
    en: 'This link is valid until',
    ru: 'Ссылка действует до',
    cs: 'Odkaz je platný do',
  },
  'bookingManage.error.timeRequired': {
    en: 'Choose a new date and time.',
    ru: 'Выберите новую дату и время.',
    cs: 'Vyberte nové datum a čas.',
  },
  'bookingManage.error.sameTime': {
    en: 'This is already the booked time. Choose another one.',
    ru: 'Это уже текущее время записи. Выберите другое.',
    cs: 'Toto je již rezervovaný čas. Vyberte jiný.',
  },
  'bookingManage.error.timePast': {
    en: 'Choose a time in the future.',
    ru: 'Выберите время в будущем.',
    cs: 'Vyberte čas v budoucnosti.',
  },
  'bookingManage.status.planned': { en: 'Planned', ru: 'Запланирован', cs: 'Naplánováno' },
  'bookingManage.status.completed': { en: 'Completed', ru: 'Завершён', cs: 'Dokončeno' },
  'bookingManage.status.cancelled': { en: 'Cancelled', ru: 'Отменён', cs: 'Zrušeno' },
  'bookingManage.status.in_progress': { en: 'In progress', ru: 'Идёт', cs: 'Probíhá' },

  'notifications.title': { en: 'Notifications', ru: 'Уведомления', cs: 'Oznámení' },
  'notifications.description': {
    en: 'Email messages to clients about bookings and the reminder before a visit.',
    ru: 'Письма клиентам о записи и напоминание перед визитом.',
    cs: 'E-maily klientům o rezervaci a připomínka před návštěvou.',
  },
  'notifications.noAccess': {
    en: 'You do not have access to notification settings.',
    ru: 'У вас нет доступа к настройкам уведомлений.',
    cs: 'K nastavení oznámení nemáte přístup.',
  },
  'notifications.businessRequired': {
    en: 'Notifications need a business.',
    ru: 'Для уведомлений нужен бизнес.',
    cs: 'Oznámení vyžadují podnik.',
  },
  'notifications.providerReady': {
    en: 'Email provider is connected',
    ru: 'Провайдер email подключён',
    cs: 'Poskytovatel e-mailu je připojen',
  },
  'notifications.providerNotReady': {
    en: 'Email provider is not connected',
    ru: 'Провайдер email не подключён',
    cs: 'Poskytovatel e-mailu není připojen',
  },
  'notifications.providerNotReadyHint': {
    en: 'The server has no SMTP settings, so notifications cannot be enabled. Ask the administrator to connect the provider; the test below stays local.',
    ru: 'На сервере не заданы настройки SMTP, поэтому уведомления нельзя включить. Попросите администратора подключить провайдера; тест ниже остаётся локальным.',
    cs: 'Server nemá nastavení SMTP, proto oznámení nelze zapnout. Požádejte správce o připojení poskytovatele; test níže zůstává lokální.',
  },
  'notifications.channel': { en: 'Channel', ru: 'Канал', cs: 'Kanál' },
  'notifications.channelHint': {
    en: 'Email is the only channel available in this version.',
    ru: 'В этой версии доступен только email.',
    cs: 'V této verzi je dostupný pouze e-mail.',
  },
  'notifications.channelNotConnected': {
    en: 'not connected',
    ru: 'не подключён',
    cs: 'nepřipojeno',
  },
  'notifications.enabled': {
    en: 'Send notifications to clients',
    ru: 'Отправлять уведомления клиентам',
    cs: 'Odesílat oznámení klientům',
  },
  'notifications.enabledHint': {
    en: 'Messages about created, changed and cancelled bookings, plus the reminder.',
    ru: 'Письма о создании, переносе и отмене записи, а также напоминание.',
    cs: 'Zprávy o vytvoření, změně a zrušení rezervace a připomínka.',
  },
  'notifications.enable': { en: 'Enable', ru: 'Включить', cs: 'Zapnout' },
  'notifications.disable': { en: 'Disable', ru: 'Выключить', cs: 'Vypnout' },
  'features.title': { en: 'Features', ru: 'Функции', cs: 'Funkce' },
  'features.hint': { en: 'Switch off what the salon does not use: its screens disappear for everyone in the salon.', ru: 'Выключите то, чем салон не пользуется: эти разделы пропадут у всех в салоне.', cs: 'Vypněte, co salon nepoužívá: tyto sekce zmizí všem v salonu.' },
  'features.ownerOnly': { en: 'Only the salon owner can switch features.', ru: 'Включать и выключать функции может только владелец салона.', cs: 'Funkce může zapínat a vypínat jen majitel salonu.' },
  'features.requires': { en: 'Needs: {features}', ru: 'Нужно: {features}', cs: 'Vyžaduje: {features}' },
  'features.on': { en: 'On', ru: 'Включено', cs: 'Zapnuto' },
  'features.off': { en: 'Off', ru: 'Выключено', cs: 'Vypnuto' },
  'features.saveError': { en: 'The switch was not saved', ru: 'Переключатель не сохранился', cs: 'Přepínač se neuložil' },
  'features.loyalty': { en: 'Loyalty program', ru: 'Программа лояльности', cs: 'Věrnostní program' },
  'features.waitlist': { en: 'Waitlist', ru: 'Лист ожидания', cs: 'Seznam čekatelů' },
  'features.campaigns': { en: 'Campaigns', ru: 'Рассылки', cs: 'Kampaně' },
  'features.questionnaires': { en: 'Questionnaires', ru: 'Анкеты', cs: 'Dotazníky' },
  'features.assistant': { en: 'AI assistant', ru: 'ИИ-ассистент', cs: 'AI asistent' },
  'business.tabs.label': { en: 'Business sections', ru: 'Разделы салона', cs: 'Sekce salonu' },
  'business.tabs.profile': { en: 'Profile', ru: 'Профиль', cs: 'Profil' },
  'business.tabs.features': { en: 'Features', ru: 'Функции', cs: 'Funkce' },
  'notifications.typesTitle': {
    en: 'Which messages to send',
    ru: 'Какие сообщения отправлять',
    cs: 'Které zprávy odesílat',
  },
  'notifications.typeOn': { en: 'On', ru: 'Включено', cs: 'Zapnuto' },
  'notifications.typeOff': { en: 'Off', ru: 'Выключено', cs: 'Vypnuto' },
  'notifications.crmVisits': {
    en: 'Visit changes made in the CRM',
    ru: 'Изменения визитов в CRM',
    cs: 'Změny návštěv v CRM',
  },
  'notifications.crmVisitsHint': {
    en: 'Confirmation, move and cancellation when your team changes a visit. Never for visits in the past.',
    ru: 'Подтверждение, перенос и отмена, когда визит меняет ваша команда. Для прошедших визитов не отправляется.',
    cs: 'Potvrzení, přesun a zrušení, když návštěvu změní váš tým. U minulých návštěv se neodesílá.',
  },
  'notifications.birthday': {
    en: 'Birthday greetings',
    ru: 'Поздравления с днём рождения',
    cs: 'Přání k narozeninám',
  },
  'notifications.birthdayHint': {
    en: 'Marketing: only for clients who agreed to marketing from your business, with an unsubscribe link.',
    ru: 'Маркетинг: только клиентам, согласившимся на рассылки от вашего бизнеса, со ссылкой для отписки.',
    cs: 'Marketing: jen klientům, kteří souhlasili s marketingem od vašeho podniku, s odkazem na odhlášení.',
  },
  'notifications.followup': {
    en: 'Thank-you note after a visit',
    ru: 'Благодарность после визита',
    cs: 'Poděkování po návštěvě',
  },
  'notifications.followupHint': {
    en: 'Marketing: the day after a completed visit, only for clients who agreed to marketing, with an unsubscribe link.',
    ru: 'Маркетинг: на следующий день после визита, только клиентам с согласием на рассылки, со ссылкой для отписки.',
    cs: 'Marketing: den po dokončené návštěvě, jen klientům se souhlasem s marketingem, s odkazem na odhlášení.',
  },
  'notifications.reminderTime': { en: 'Reminder time', ru: 'Время напоминания', cs: 'Čas připomínky' },
  'notifications.reminderTimeHint': {
    en: 'Local time on the day before the visit.',
    ru: 'Местное время за день до визита.',
    cs: 'Místní čas den před návštěvou.',
  },
  'notifications.timezone': { en: 'Business timezone', ru: 'Часовой пояс бизнеса', cs: 'Časové pásmo podniku' },
  'notifications.saved': { en: 'Settings saved.', ru: 'Настройки сохранены.', cs: 'Nastavení uloženo.' },
  'notifications.saveError': {
    en: 'Could not save notification settings.',
    ru: 'Не удалось сохранить настройки уведомлений.',
    cs: 'Nastavení oznámení se nepodařilo uložit.',
  },
  'notifications.testTitle': { en: 'Test delivery', ru: 'Тестовая доставка', cs: 'Testovací doručení' },
  'notifications.testDescription': {
    en: 'The button uses the local capture transport: it shows what would be sent and never contacts a provider.',
    ru: 'Тестовое письмо никуда не уходит: вы увидите, что было бы отправлено, а провайдер не используется.',
    cs: 'Testovací e-mail nikam neodchází: uvidíte, co by se odeslalo, a poskytovatel se nepoužije.',
  },
  'notifications.testRun': { en: 'Run test', ru: 'Проверить', cs: 'Otestovat' },
  'notifications.testRunning': { en: 'Testing...', ru: 'Проверка...', cs: 'Testování...' },
  'notifications.testCaptured': {
    en: 'Captured locally — not sent',
    ru: 'Перехвачено локально — не отправлено',
    cs: 'Zachyceno lokálně — neodesláno',
  },
  'notifications.testStatus': { en: 'Status', ru: 'Статус', cs: 'Stav' },
  'notifications.testProvider': { en: 'Transport', ru: 'Транспорт', cs: 'Transport' },
  'notifications.testRecipient': { en: 'Recipient', ru: 'Получатель', cs: 'Příjemce' },
  'notifications.testSubject': { en: 'Subject', ru: 'Тема', cs: 'Předmět' },
  'notifications.testPreview': { en: 'Preview', ru: 'Предпросмотр', cs: 'Náhled' },
  'notifications.testError': {
    en: 'Could not run the test.',
    ru: 'Не удалось выполнить проверку.',
    cs: 'Test se nepodařilo spustit.',
  },
  'notifications.delivery.title': { en: 'Delivery log', ru: 'Журнал доставки', cs: 'Protokol doručení' },
  'notifications.delivery.description': {
    en: 'Recent messages and provider errors for this business.',
    ru: 'Последние сообщения и ошибки провайдера по этому бизнесу.',
    cs: 'Nedávné zprávy a chyby poskytovatele pro tento podnik.',
  },
  'notifications.delivery.empty': {
    en: 'No deliveries yet.',
    ru: 'Доставок пока нет.',
    cs: 'Zatím žádná doručení.',
  },
  'notifications.delivery.recipient': { en: 'Recipient', ru: 'Получатель', cs: 'Příjemce' },
  'notifications.delivery.attempts': { en: 'Attempts', ru: 'Попытки', cs: 'Pokusy' },
  'notifications.delivery.error': { en: 'Error', ru: 'Ошибка', cs: 'Chyba' },
  'notifications.delivery.retry': { en: 'Retry', ru: 'Повторить', cs: 'Zopakovat' },
  'notifications.delivery.retrying': { en: 'Retrying...', ru: 'Повтор...', cs: 'Opakování...' },
  'notifications.delivery.retryQueued': {
    en: 'Retry queued. We will try to send it again shortly.',
    ru: 'Повтор поставлен в очередь. Скоро попробуем отправить снова.',
    cs: 'Opakování zařazeno do fronty. Brzy to zkusíme odeslat znovu.',
  },
  'notifications.delivery.retryError': {
    en: 'Could not retry this delivery.',
    ru: 'Не удалось повторить эту доставку.',
    cs: 'Toto doručení se nepodařilo zopakovat.',
  },
  'notifications.delivery.statusFilter': { en: 'Status', ru: 'Статус', cs: 'Stav' },
  'notifications.delivery.allStatuses': { en: 'All statuses', ru: 'Все статусы', cs: 'Všechny stavy' },
  'notifications.delivery.page': { en: 'Page', ru: 'Страница', cs: 'Strana' },
  'notifications.delivery.previous': { en: 'Previous', ru: 'Назад', cs: 'Předchozí' },
  'notifications.delivery.next': { en: 'Next', ru: 'Вперёд', cs: 'Další' },
  'notifications.delivery.loadError': {
    en: 'Could not load the delivery log.',
    ru: 'Не удалось загрузить журнал доставки.',
    cs: 'Protokol doručení se nepodařilo načíst.',
  },
  'notifications.delivery.kind.created': {
    en: 'Booking created',
    ru: 'Запись создана',
    cs: 'Rezervace vytvořena',
  },
  'notifications.delivery.kind.changed': {
    en: 'Booking changed',
    ru: 'Запись перенесена',
    cs: 'Rezervace změněna',
  },
  'notifications.delivery.kind.cancelled': {
    en: 'Booking cancelled',
    ru: 'Запись отменена',
    cs: 'Rezervace zrušena',
  },
  'notifications.delivery.kind.reminder': {
    en: 'Reminder',
    ru: 'Напоминание',
    cs: 'Připomínka',
  },
  'notifications.delivery.status.pending': { en: 'Pending', ru: 'В очереди', cs: 'Čeká' },
  'notifications.delivery.status.processing': { en: 'Sending', ru: 'Отправляется', cs: 'Odesílá se' },
  'notifications.delivery.status.sent': { en: 'Sent', ru: 'Отправлено', cs: 'Odesláno' },
  'notifications.delivery.status.captured': {
    en: 'Captured (not sent)',
    ru: 'Перехвачено (не отправлено)',
    cs: 'Zachyceno (neodesláno)',
  },
  'notifications.delivery.status.skipped': { en: 'Skipped', ru: 'Пропущено', cs: 'Přeskočeno' },
  'notifications.delivery.status.failed': { en: 'Failed', ru: 'Ошибка', cs: 'Selhalo' },
  'notifications.delivery.status.cancelled': { en: 'Cancelled', ru: 'Отменено', cs: 'Zrušeno' },

  'questionnairePage.title': { en: 'Questionnaire', ru: 'Анкета', cs: 'Dotazník' },
  'questionnairePage.linkUnavailableTitle': {
    en: 'This link is unavailable',
    ru: 'Эта ссылка недоступна',
    cs: 'Tento odkaz není dostupný',
  },
  'questionnairePage.linkUnavailableText': {
    en: 'The link may have expired or already been used. Ask the business for a new one.',
    ru: 'Ссылка могла устареть или уже использоваться. Попросите салон прислать новую.',
    cs: 'Odkaz mohl vypršet nebo už byl použit. Požádejte firmu o nový.',
  },
  'questionnairePage.version': { en: 'Version', ru: 'Версия', cs: 'Verze' },
  'questionnairePage.validUntil': { en: 'Valid until', ru: 'Действует до', cs: 'Platný do' },
  'questionnairePage.draftHint': {
    en: 'Answers are kept in this browser tab until you send them.',
    ru: 'Ответы сохраняются в этой вкладке браузера до отправки.',
    cs: 'Odpovědi se v této kartě prohlížeče ukládají do odeslání.',
  },
  'questionnairePage.required': { en: 'Required', ru: 'Обязательный', cs: 'Povinné' },
  'questionnairePage.yes': { en: 'Yes', ru: 'Да', cs: 'Ano' },
  'questionnairePage.no': { en: 'No', ru: 'Нет', cs: 'Ne' },
  'questionnairePage.maxSelected': { en: 'Choose no more than', ru: 'Выберите не более', cs: 'Vyberte nejvýše' },
  'questionnairePage.textPlaceholder': { en: 'Your answer', ru: 'Ваш ответ', cs: 'Vaše odpověď' },
  'questionnairePage.submit': { en: 'Send answers', ru: 'Отправить ответы', cs: 'Odeslat odpovědi' },
  'questionnairePage.submitting': { en: 'Sending...', ru: 'Отправка...', cs: 'Odesílání...' },
  'questionnairePage.submitError': {
    en: 'Could not send the answers.',
    ru: 'Не удалось отправить ответы.',
    cs: 'Odpovědi se nepodařilo odeslat.',
  },
  'questionnairePage.checkAnswers': {
    en: 'Check the marked answers.',
    ru: 'Проверьте отмеченные ответы.',
    cs: 'Zkontrolujte označené odpovědi.',
  },
  'questionnairePage.savedTitle': { en: 'Thank you', ru: 'Спасибо', cs: 'Děkujeme' },
  'questionnairePage.savedText': {
    en: 'Your answers were sent to the business.',
    ru: 'Ваши ответы отправлены салону.',
    cs: 'Vaše odpovědi byly firmě odeslány.',
  },
  'questionnairePage.alreadySubmittedTitle': { en: 'Already submitted', ru: 'Уже отправлено', cs: 'Již odesláno' },
  'questionnairePage.alreadySubmittedText': {
    en: 'This questionnaire has already been answered. You can close this page.',
    ru: 'Эта анкета уже заполнена. Страницу можно закрыть.',
    cs: 'Tento dotazník už byl vyplněn. Stránku můžete zavřít.',
  },
  'questionnairePage.sentAt': { en: 'Sent', ru: 'Отправлено', cs: 'Odesláno' },
  'questionnairePage.error.required': {
    en: 'Answer this question.',
    ru: 'Ответьте на этот вопрос.',
    cs: 'Odpovězte na tuto otázku.',
  },
  'questionnairePage.error.tooLong': {
    en: 'The answer is too long.',
    ru: 'Ответ слишком длинный.',
    cs: 'Odpověď je příliš dlouhá.',
  },
  'questionnairePage.error.invalidText': {
    en: 'Use plain text without control characters.',
    ru: 'Используйте обычный текст без управляющих символов.',
    cs: 'Použijte prostý text bez řídicích znaků.',
  },
  'questionnairePage.error.expectedText': { en: 'Enter text.', ru: 'Введите текст.', cs: 'Zadejte text.' },
  'questionnairePage.error.invalidOption': {
    en: 'Choose one of the offered options.',
    ru: 'Выберите один из предложенных вариантов.',
    cs: 'Vyberte jednu z nabízených možností.',
  },
  'questionnairePage.error.tooMany': {
    en: 'Too many options selected.',
    ru: 'Выбрано слишком много вариантов.',
    cs: 'Vybráno příliš mnoho možností.',
  },
  'questionnairePage.error.duplicate': {
    en: 'The same option is selected twice.',
    ru: 'Один вариант выбран дважды.',
    cs: 'Stejná možnost je vybrána dvakrát.',
  },
  'questionnairePage.error.expectedBoolean': {
    en: 'Choose yes or no.',
    ru: 'Выберите «да» или «нет».',
    cs: 'Vyberte ano nebo ne.',
  },
  'questionnairePage.error.tooLarge': {
    en: 'The answers are too long.',
    ru: 'Ответы слишком длинные.',
    cs: 'Odpovědi jsou příliš dlouhé.',
  },
  'questionnairePage.error.unexpected': {
    en: 'This answer format is not supported.',
    ru: 'Этот формат ответа не поддерживается.',
    cs: 'Tento formát odpovědi není podporován.',
  },
  'questionnairePage.error.generic': {
    en: 'Check this answer.',
    ru: 'Проверьте этот ответ.',
    cs: 'Zkontrolujte tuto odpověď.',
  },

  'questionnaireAnswers.title': { en: 'Questionnaire', ru: 'Анкета', cs: 'Dotazník' },
  'questionnaireAnswers.version': { en: 'Version', ru: 'Версия', cs: 'Verze' },
  'questionnaireAnswers.submittedAt': { en: 'Completed', ru: 'Заполнена', cs: 'Vyplněno' },
  'questionnaireAnswers.noAccess': {
    en: 'You do not have access to this questionnaire.',
    ru: 'Нет доступа к этой анкете.',
    cs: 'K tomuto dotazníku nemáte přístup.',
  },
  'questionnaireAnswers.loadError': {
    en: 'Could not load the questionnaire answers.',
    ru: 'Не удалось загрузить ответы анкеты.',
    cs: 'Odpovědi z dotazníku se nepodařilo načíst.',
  },
  'questionnaireLink.hint': {
    en: 'The guest has not filled in the questionnaire yet. Create a link for this visit and send it to them.',
    ru: 'Гость ещё не заполнил анкету. Создайте ссылку для этого визита и отправьте её гостю.',
    cs: 'Host zatím dotazník nevyplnil. Vytvořte odkaz pro tuto návštěvu a pošlete mu ho.',
  },
  'questionnaireLink.create': { en: 'Create questionnaire link', ru: 'Создать ссылку на анкету', cs: 'Vytvořit odkaz na dotazník' },
  'questionnaireLink.label': { en: 'Questionnaire link', ru: 'Ссылка на анкету', cs: 'Odkaz na dotazník' },
  'questionnaireLink.copy': { en: 'Copy link', ru: 'Скопировать ссылку', cs: 'Zkopírovat odkaz' },
  'questionnaireLink.copied': { en: 'Link copied', ru: 'Ссылка скопирована', cs: 'Odkaz zkopírován' },
  'questionnaireLink.copyError': {
    en: 'Could not copy. Select the link and copy it manually.',
    ru: 'Не удалось скопировать. Выделите ссылку и скопируйте вручную.',
    cs: 'Kopírování se nezdařilo. Označte odkaz a zkopírujte ho ručně.',
  },
  'questionnaireLink.validUntil': { en: 'Valid until', ru: 'Действует до', cs: 'Platí do' },
  'questionnaireLink.notAvailable': {
    en: 'This service has no published questionnaire yet.',
    ru: 'У этой услуги пока нет опубликованной анкеты.',
    cs: 'Tato služba zatím nemá zveřejněný dotazník.',
  },
  'questionnaireLink.error': {
    en: 'Could not create the link. Try again.',
    ru: 'Не удалось создать ссылку. Попробуйте ещё раз.',
    cs: 'Odkaz se nepodařilo vytvořit. Zkuste to znovu.',
  },

  'gift.tab': { en: 'Gift certificates', ru: 'Подарочные сертификаты', cs: 'Dárkové certifikáty' },
  'gift.offersTitle': { en: 'Gift offers', ru: 'Подарочные предложения', cs: 'Dárkové nabídky' },
  'gift.offersSubtitle': {
    en: 'Sell money certificates and visit packages through your public gift shop.',
    ru: 'Продавайте денежные сертификаты и пакеты визитов через публичный подарочный магазин.',
    cs: 'Prodávejte peněžní certifikáty a balíčky návštěv přes veřejný dárkový obchod.',
  },
  'gift.addOffer': { en: 'Add offer', ru: 'Добавить предложение', cs: 'Přidat nabídku' },
  'gift.editOffer': { en: 'Edit offer', ru: 'Изменить предложение', cs: 'Upravit nabídku' },
  'gift.name': { en: 'Name', ru: 'Название', cs: 'Název' },
  'gift.description': { en: 'Description', ru: 'Описание', cs: 'Popis' },
  'gift.kind': { en: 'Type', ru: 'Тип', cs: 'Typ' },
  'gift.kindMoney': { en: 'Money certificate', ru: 'Денежный сертификат', cs: 'Peněžní certifikát' },
  'gift.kindPackage': { en: 'Visit package', ru: 'Пакет визитов', cs: 'Balíček návštěv' },
  'gift.price': { en: 'Price', ru: 'Цена', cs: 'Cena' },
  'gift.faceValue': { en: 'Face value', ru: 'Номинал', cs: 'Nominální hodnota' },
  'gift.visitsCount': { en: 'Visits', ru: 'Визиты', cs: 'Návštěvy' },
  'gift.validityDays': { en: 'Valid for, days', ru: 'Срок действия, дней', cs: 'Platnost, dní' },
  'gift.services': { en: 'Applicable services', ru: 'Доступные услуги', cs: 'Platné služby' },
  'gift.allServices': { en: 'All services', ru: 'Все услуги', cs: 'Všechny služby' },
  'gift.active': { en: 'On sale', ru: 'В продаже', cs: 'V prodeji' },
  'gift.inactive': { en: 'Hidden', ru: 'Скрыто', cs: 'Skryto' },
  'gift.save': { en: 'Save', ru: 'Сохранить', cs: 'Uložit' },
  'gift.saveError': {
    en: 'Could not save the offer.',
    ru: 'Не удалось сохранить предложение.',
    cs: 'Nabídku se nepodařilo uložit.',
  },
  'gift.saved': { en: 'Offer saved', ru: 'Предложение сохранено', cs: 'Nabídka uložena' },
  'gift.noOffers': {
    en: 'No gift offers yet. Add the first one.',
    ru: 'Подарочных предложений пока нет. Добавьте первое.',
    cs: 'Zatím žádné dárkové nabídky. Přidejte první.',
  },
  'gift.publicLink': { en: 'Public gift shop', ru: 'Публичный магазин подарков', cs: 'Veřejný dárkový obchod' },
  'gift.publicLinkHint': {
    en: 'Share this link with clients so they can buy certificates online.',
    ru: 'Поделитесь ссылкой с клиентами, чтобы они могли купить сертификат онлайн.',
    cs: 'Sdílejte odkaz s klienty, aby si mohli certifikát koupit online.',
  },
  'gift.needSlug': {
    en: 'Set up public booking first to get a shop link.',
    ru: 'Сначала настройте публичную запись, чтобы получить ссылку на магазин.',
    cs: 'Nejprve nastavte veřejnou rezervaci, abyste získali odkaz na obchod.',
  },
  'gift.copy': { en: 'Copy link', ru: 'Копировать ссылку', cs: 'Kopírovat odkaz' },
  'gift.copied': { en: 'Copied', ru: 'Скопировано', cs: 'Zkopírováno' },
  'gift.shopTitle': { en: 'Gift certificates', ru: 'Подарочные сертификаты', cs: 'Dárkové certifikáty' },
  'gift.shopSubtitle': {
    en: 'Give a certificate for a visit or a whole course of care.',
    ru: 'Подарите сертификат на один визит или целый курс ухода.',
    cs: 'Darujte certifikát na jednu návštěvu nebo celý kurz péče.',
  },
  'gift.buy': { en: 'Buy', ru: 'Купить', cs: 'Koupit' },
  'gift.paymentsUnavailable': {
    en: 'Online payment is not set up yet. Please contact the salon.',
    ru: 'Онлайн-оплата пока не настроена. Пожалуйста, свяжитесь с салоном.',
    cs: 'Online platba zatím není nastavena. Kontaktujte prosím salon.',
  },
  'gift.noOffersPublic': {
    en: 'No certificates on sale right now.',
    ru: 'Сейчас сертификаты не продаются.',
    cs: 'Momentálně nejsou certifikáty v prodeji.',
  },
  'gift.buyerName': { en: 'Your name', ru: 'Ваше имя', cs: 'Vaše jméno' },
  'gift.buyerEmail': { en: 'Your email', ru: 'Ваш email', cs: 'Váš email' },
  'gift.recipientName': { en: 'Recipient name', ru: 'Имя получателя', cs: 'Jméno obdarovaného' },
  'gift.recipientEmail': { en: 'Recipient email', ru: 'Email получателя', cs: 'Email obdarovaného' },
  'gift.message': { en: 'Message', ru: 'Сообщение', cs: 'Zpráva' },
  'gift.consent': {
    en: 'I agree to the processing of my personal data for this purchase.',
    ru: 'Согласен на обработку персональных данных для этой покупки.',
    cs: 'Souhlasím se zpracováním osobních údajů pro tento nákup.',
  },
  'gift.continue': { en: 'Continue to payment', ru: 'Перейти к оплате', cs: 'Pokračovat k platbě' },
  'gift.purchaseError': {
    en: 'Could not create the order.',
    ru: 'Не удалось создать заказ.',
    cs: 'Objednávku se nepodařilo vytvořit.',
  },
  'gift.checkoutTitle': { en: 'Gift payment', ru: 'Оплата сертификата', cs: 'Platba certifikátu' },
  'gift.checkoutText': {
    en: 'This is a sandbox payment. Confirm to complete the purchase.',
    ru: 'Это тестовая оплата. Подтвердите, чтобы завершить покупку.',
    cs: 'Toto je testovací platba. Potvrďte dokončení nákupu.',
  },
  'gift.pay': { en: 'Confirm payment', ru: 'Подтвердить оплату', cs: 'Potvrdit platbu' },
  'gift.fail': { en: 'Decline payment', ru: 'Отклонить оплату', cs: 'Zamítnout platbu' },
  'gift.alreadySettled': {
    en: 'This payment is already settled.',
    ru: 'Эта оплата уже обработана.',
    cs: 'Tato platba je již vyřízena.',
  },
  'gift.returnTitle': { en: 'Gift order', ru: 'Заказ сертификата', cs: 'Objednávka certifikátu' },
  'gift.paidTitle': { en: 'Certificate issued', ru: 'Сертификат выпущен', cs: 'Certifikát vystaven' },
  'gift.paidText': {
    en: 'We issued the certificate and linked it to this page. Keep the link.',
    ru: 'Сертификат выпущен и привязан к этой странице. Сохраните ссылку.',
    cs: 'Certifikát byl vystaven a propojen s touto stránkou. Uložte si odkaz.',
  },
  'gift.pendingTitle': { en: 'Waiting for payment', ru: 'Ожидаем оплату', cs: 'Čeká se na platbu' },
  'gift.pendingText': {
    en: 'The payment has not arrived yet. Check again in a moment.',
    ru: 'Оплата ещё не поступила. Проверьте через минуту.',
    cs: 'Platba zatím nedorazila. Zkontrolujte za chvíli.',
  },
  'gift.failedTitle': { en: 'Payment failed', ru: 'Оплата не прошла', cs: 'Platba selhala' },
  'gift.failedText': {
    en: 'The certificate was not issued. Return to the shop to try again.',
    ru: 'Сертификат не выпущен. Вернитесь в магазин и попробуйте снова.',
    cs: 'Certifikát nebyl vystaven. Vraťte se do obchodu a zkuste to znovu.',
  },
  'gift.expiredTitle': { en: 'Order expired', ru: 'Заказ истёк', cs: 'Objednávka vypršela' },
  'gift.expiredText': {
    en: 'The payment window closed. Start a new purchase.',
    ru: 'Время на оплату истекло. Оформите покупку заново.',
    cs: 'Čas na platbu vypršel. Vytvořte novou objednávku.',
  },
  'gift.reconcileTitle': { en: 'Checking payment', ru: 'Проверяем оплату', cs: 'Kontrola platby' },
  'gift.reconcileText': {
    en: 'The provider has not answered yet. Refresh the status in a moment.',
    ru: 'Провайдер ещё не ответил. Обновите статус через минуту.',
    cs: 'Poskytovatel zatím neodpověděl. Obnovte stav za chvíli.',
  },
  'gift.code': { en: 'Certificate code', ru: 'Код сертификата', cs: 'Kód certifikátu' },
  'gift.codeHint': {
    en: 'Enter the code from the certificate. The current balance is calculated automatically.',
    ru: 'Введите код с сертификата. Текущий баланс рассчитывается автоматически.',
    cs: 'Zadejte kód z certifikátu. Aktuální zůstatek se vypočítá automaticky.',
  },
  'gift.balance': { en: 'Balance', ru: 'Баланс', cs: 'Zůstatek' },
  'gift.visitsLeft': { en: 'Visits left', ru: 'Осталось визитов', cs: 'Zbývá návštěv' },
  'gift.validUntil': { en: 'Valid until', ru: 'Действует до', cs: 'Platí do' },
  'gift.invalidLink': {
    en: 'This link is not valid. Ask the salon for a new one.',
    ru: 'Ссылка недействительна. Попросите салон прислать новую.',
    cs: 'Tento odkaz není platný. Požádejte salon o nový.',
  },
  'gift.loadError': {
    en: 'Could not load the gift data.',
    ru: 'Не удалось загрузить данные сертификата.',
    cs: 'Dárková data se nepodařilo načíst.',
  },
  'gift.checkAgain': { en: 'Check again', ru: 'Проверить снова', cs: 'Zkontrolovat znovu' },
  'gift.amountToUse': { en: 'Amount to use', ru: 'Сумма к списанию', cs: 'Částka k čerpání' },
  'gift.amountHint': {
    en: 'Leave empty to apply the maximum available for this visit.',
    ru: 'Оставьте пустым, чтобы списать максимум, доступный для этого визита.',
    cs: 'Nechte prázdné pro maximální částku dostupnou pro tuto návštěvu.',
  },
  'gift.useGift': { en: 'Apply gift certificate', ru: 'Применить сертификат', cs: 'Použít certifikát' },
  'gift.lookup': { en: 'Find', ru: 'Найти', cs: 'Najít' },
  'gift.lookupHint': {
    en: 'Find a certificate by its code.',
    ru: 'Найдите сертификат по коду.',
    cs: 'Najděte certifikát podle kódu.',
  },
  'gift.notFound': {
    en: 'No certificate found for this code.',
    ru: 'Сертификат с таким кодом не найден.',
    cs: 'Certifikát s tímto kódem nebyl nalezen.',
  },
  'gift.applyError': {
    en: 'Could not apply the certificate.',
    ru: 'Не удалось применить сертификат.',
    cs: 'Certifikát se nepodařilo použít.',
  },
  'gift.remove': { en: 'Remove', ru: 'Убрать', cs: 'Odebrat' },
  'gift.loyaltyDisabled': {
    en: 'Loyalty points cannot be combined with a gift certificate.',
    ru: 'Баллы лояльности нельзя сочетать с подарочным сертификатом.',
    cs: 'Věrnostní body nelze kombinovat s dárkovým certifikátem.',
  },
  'gift.savedGiftWarning': {
    en: 'The visit was saved, but the certificate was not applied.',
    ru: 'Визит сохранён, но сертификат не применён.',
    cs: 'Návštěva byla uložena, ale certifikát nebyl použit.',
  },
  'gift.forService': { en: 'For service', ru: 'На услугу', cs: 'Na službu' },
  'gift.anyService': { en: 'Any service', ru: 'Любая услуга', cs: 'Libovolná služba' },
  'gift.visitsUnit': { en: 'visits', ru: 'визитов', cs: 'návštěv' },
  'gift.issuedBy': { en: 'Issued by', ru: 'Кем выпущен', cs: 'Vystavil' },
  'gift.recipient': { en: 'Recipient', ru: 'Получатель', cs: 'Příjemce' },
  'gift.status.active': { en: 'Active', ru: 'Активен', cs: 'Aktivní' },
  'gift.status.exhausted': { en: 'Used up', ru: 'Использован', cs: 'Vyčerpán' },
  'gift.status.expired': { en: 'Expired', ru: 'Истёк', cs: 'Vypršel' },
  'gift.status.cancelled': { en: 'Cancelled', ru: 'Отменён', cs: 'Zrušen' },
  'gift.certificatesTitle': {
    en: 'Issued certificates',
    ru: 'Выпущенные сертификаты',
    cs: 'Vystavené certifikáty',
  },
  'gift.certificatesSubtitle': {
    en: 'Balances are calculated from the ledger and cannot be edited by hand.',
    ru: 'Балансы рассчитываются по журналу и не редактируются вручную.',
    cs: 'Zůstatky se počítají z deníku a nelze je ručně upravovat.',
  },
  'gift.noCertificates': {
    en: 'No certificates yet.',
    ru: 'Сертификатов пока нет.',
    cs: 'Zatím žádné certifikáty.',
  },
  'gift.details': { en: 'Details', ru: 'Подробнее', cs: 'Podrobnosti' },
  'gift.close': { en: 'Close', ru: 'Закрыть', cs: 'Zavřít' },
  'gift.reverse': { en: 'Reverse redemption', ru: 'Отменить списание', cs: 'Vrátit čerpání' },
  'gift.reverseConfirm': {
    en: 'Return this redemption to the certificate balance?',
    ru: 'Вернуть это списание на баланс сертификата?',
    cs: 'Vrátit toto čerpání na zůstatek certifikátu?',
  },
  'gift.reverseError': {
    en: 'Could not reverse the redemption.',
    ru: 'Не удалось отменить списание.',
    cs: 'Čerpání se nepodařilo vrátit.',
  },
  'gift.reverseDone': { en: 'Redemption reversed', ru: 'Списание отменено', cs: 'Čerpání vráceno' },
  'gift.ledger': { en: 'Ledger', ru: 'Журнал операций', cs: 'Deník operací' },
  'gift.ledger.issued': { en: 'Issued', ru: 'Выпуск', cs: 'Vystavení' },
  'gift.ledger.redeemed': { en: 'Redeemed', ru: 'Списание', cs: 'Čerpání' },
  'gift.ledger.reversed': { en: 'Reversed', ru: 'Возврат', cs: 'Vrácení' },
  'gift.ledger.expired': { en: 'Expired', ru: 'Истечение', cs: 'Vypršení' },
  'gift.remaining': { en: 'Remaining', ru: 'Остаток', cs: 'Zbývá' },
  'gift.visit': { en: 'Visit', ru: 'Визит', cs: 'Návštěva' },
  'gift.buyer': { en: 'Buyer', ru: 'Покупатель', cs: 'Kupující' },
  'gift.statusFilter.all': { en: 'All statuses', ru: 'Все статусы', cs: 'Všechny stavy' },
  'gift.servicesHint': {
    en: 'With no services selected the certificate works for every service.',
    ru: 'Если услуги не выбраны, сертификат действует на все услуги.',
    cs: 'Pokud nejsou vybrány služby, certifikát platí na všechny služby.',
  },
  'gift.payBefore': { en: 'Pay before', ru: 'Оплатить до', cs: 'Zaplatit do' },
  'gift.sandboxBadge': { en: 'Sandbox', ru: 'Тестовый режим', cs: 'Testovací režim' },
  'gift.amountTooHigh': {
    en: 'The amount is higher than the available balance.',
    ru: 'Сумма больше доступного баланса.',
    cs: 'Částka je vyšší než dostupný zůstatek.',
  },
  'gift.scopeMismatch': {
    en: 'This certificate does not cover the services of this visit.',
    ru: 'Этот сертификат не покрывает услуги этого визита.',
    cs: 'Tento certifikát nepokrývá služby této návštěvy.',
  },
  'gift.amountDue': { en: 'Due after the certificate', ru: 'К оплате после сертификата', cs: 'K úhradě po certifikátu' },
  'gift.unusable': {
    en: 'This certificate cannot be used.',
    ru: 'Этот сертификат нельзя использовать.',
    cs: 'Tento certifikát nelze použít.',
  },

  'nav.campaigns': { en: 'Campaigns', ru: 'Рассылки', cs: 'Kampaně' },
  'campaigns.title': { en: 'Campaigns', ru: 'Рассылки', cs: 'Kampaně' },
  'campaigns.description': {
    en: 'Email campaigns to clients who explicitly agreed to marketing. Nothing is sent until you confirm the audience and the text.',
    ru: 'Email-рассылки клиентам, которые явно согласились на маркетинг. Ничего не отправляется, пока вы не подтвердите аудиторию и текст.',
    cs: 'E-mailové kampaně klientům, kteří výslovně souhlasili s marketingem. Nic se neodešle, dokud nepotvrdíte publikum a text.',
  },
  'campaigns.noAccess': {
    en: 'You do not have access to campaigns.',
    ru: 'У вас нет доступа к рассылкам.',
    cs: 'K kampaním nemáte přístup.',
  },
  'campaigns.empty': {
    en: 'No campaigns yet. Save a draft to see who would receive it.',
    ru: 'Рассылок пока нет. Сохраните черновик, чтобы увидеть получателей.',
    cs: 'Zatím žádné kampaně. Uložte koncept a uvidíte příjemce.',
  },
  'campaigns.emptyTitle': {
    en: 'No campaigns yet',
    ru: 'Рассылок пока нет',
    cs: 'Zatím žádné kampaně',
  },
  'campaigns.emptyHint': {
    en: 'Write the first one and save it as a draft - you will see who would receive it before anything is sent.',
    ru: 'Напишите первую и сохраните черновиком — до отправки будет видно, кто её получит.',
    cs: 'Napište první a uložte ji jako koncept – před odesláním uvidíte, kdo ji dostane.',
  },
  'campaigns.selectPrompt': {
    en: 'Select a campaign on the left or create a new one.',
    ru: 'Выберите рассылку слева или создайте новую.',
    cs: 'Vyberte kampaň vlevo nebo vytvořte novou.',
  },
  'campaigns.new': { en: 'New campaign', ru: 'Новая рассылка', cs: 'Nová kampaň' },
  'campaigns.edit': { en: 'Edit', ru: 'Изменить', cs: 'Upravit' },
  'campaigns.editHint': {
    en: 'Editing a confirmed campaign returns it to a draft and requires a new confirmation.',
    ru: 'Изменение подтверждённой рассылки возвращает её в черновик и требует нового подтверждения.',
    cs: 'Úprava potvrzené kampaně vrátí kampaň do konceptu a vyžaduje nové potvrzení.',
  },
  'campaigns.name': { en: 'Campaign name', ru: 'Название рассылки', cs: 'Název kampaně' },
  'campaigns.subject': { en: 'Email subject', ru: 'Тема письма', cs: 'Předmět e-mailu' },
  'campaigns.body': { en: 'Message text', ru: 'Текст сообщения', cs: 'Text zprávy' },
  'campaigns.bodyHint': {
    en: 'Use {name} for the client name and {business} for your business name.',
    ru: 'Используйте {name} для имени клиента и {business} для названия бизнеса.',
    cs: 'Použijte {name} pro jméno klienta a {business} pro název firmy.',
  },
  'campaigns.inactiveDays': { en: 'No visits for, days', ru: 'Нет визитов, дней', cs: 'Bez návštěvy, dní' },
  'campaigns.inactiveDaysHint': {
    en: 'Only clients whose last completed visit (or first appearance in the client list) is older than this period are included.',
    ru: 'Включаются клиенты, у которых последний завершённый визит (или появление в списке клиентов) был раньше этого срока.',
    cs: 'Zahrnuti jsou klienti, jejichž poslední dokončená návštěva (nebo první výskyt v seznamu klientů) je starší než toto období.',
  },
  'campaigns.schedule': { en: 'Send no earlier than', ru: 'Отправить не раньше', cs: 'Odeslat nejdříve' },
  'campaigns.scheduleHint': {
    en: 'Leave empty to queue right after you press Send.',
    ru: 'Оставьте пустым, чтобы поставить в очередь сразу после нажатия «Отправить».',
    cs: 'Ponechte prázdné pro zařazení hned po stisknutí Odeslat.',
  },
  'campaigns.create': { en: 'Save draft', ru: 'Сохранить черновик', cs: 'Uložit koncept' },
  'campaigns.creating': { en: 'Saving...', ru: 'Сохранение...', cs: 'Ukládání...' },
  'campaigns.save': { en: 'Save changes', ru: 'Сохранить изменения', cs: 'Uložit změny' },
  'campaigns.saving': { en: 'Saving...', ru: 'Сохранение...', cs: 'Ukládání...' },
  'campaigns.createError': {
    en: 'Could not save the draft.',
    ru: 'Не удалось сохранить черновик.',
    cs: 'Koncept se nepodařilo uložit.',
  },
  'campaigns.saveError': {
    en: 'Could not save the campaign.',
    ru: 'Не удалось сохранить рассылку.',
    cs: 'Kampaň se nepodařilo uložit.',
  },
  'campaigns.actionError': {
    en: 'Something went wrong. Try again.',
    ru: 'Что-то пошло не так. Повторите попытку.',
    cs: 'Něco se pokazilo. Zkuste to znovu.',
  },
  'campaigns.status.draft': { en: 'Draft', ru: 'Черновик', cs: 'Koncept' },
  'campaigns.status.confirmed': { en: 'Confirmed', ru: 'Подтверждена', cs: 'Potvrzeno' },
  'campaigns.status.sending': { en: 'Sending', ru: 'Отправляется', cs: 'Odesílá se' },
  'campaigns.status.sent': { en: 'Sent', ru: 'Отправлена', cs: 'Odesláno' },
  'campaigns.status.cancelled': { en: 'Cancelled', ru: 'Отменена', cs: 'Zrušeno' },
  'campaigns.segmentTitle': { en: 'Segment', ru: 'Сегмент', cs: 'Segment' },
  'campaigns.audience': { en: 'Audience', ru: 'Аудитория', cs: 'Publikum' },
  'campaigns.audienceLive': {
    en: 'Live audience. It is recalculated until you confirm the campaign.',
    ru: 'Живая аудитория. Пересчитывается до подтверждения рассылки.',
    cs: 'Živé publikum. Přepočítává se do potvrzení kampaně.',
  },
  'campaigns.audienceFrozen': {
    en: 'Audience frozen at confirmation.',
    ru: 'Аудитория зафиксирована при подтверждении.',
    cs: 'Publikum je potvrzením zmrazeno.',
  },
  'campaigns.audiencePending': {
    en: 'Audience is counted at confirmation',
    ru: 'Аудитория подсчитается при подтверждении',
    cs: 'Publikum se spočítá při potvrzení',
  },
  'campaigns.willReceive': { en: 'Will receive: {n}', ru: 'Получат: {n}', cs: 'Obdrží: {n}' },
  'campaigns.queued': { en: 'Queued: {n}', ru: 'В очереди: {n}', cs: 'Ve frontě: {n}' },
  'campaigns.sampleHint': {
    en: 'Showing up to {n} masked addresses.',
    ru: 'Показаны до {n} адресов в маскированном виде.',
    cs: 'Zobrazeno až {n} maskovaných adres.',
  },
  'campaigns.noRecipients': {
    en: 'No subscribed clients match this segment.',
    ru: 'В этом сегменте нет клиентов с согласием.',
    cs: 'Tomuto segmentu neodpovídá žádný klient se souhlasem.',
  },
  'campaigns.overLimit': {
    en: 'The audience exceeds the limit of {n} recipients. Narrow the segment.',
    ru: 'Аудитория превышает лимит в {n} получателей. Сузьте сегмент.',
    cs: 'Publikum překračuje limit {n} příjemců. Zúžte segment.',
  },
  'campaigns.sendReady': {
    en: 'Provider connected, notifications enabled, audience confirmed.',
    ru: 'Провайдер подключён, уведомления включены, аудитория подтверждена.',
    cs: 'Poskytovatel připojen, oznámení zapnuta, publikum potvrzeno.',
  },
  'campaigns.providerNotReady': {
    en: 'Email provider is not connected, sending is disabled.',
    ru: 'Email-провайдер не подключён, отправка недоступна.',
    cs: 'E-mailový poskytovatel není připojen, odesílání je vypnuté.',
  },
  'campaigns.notificationsDisabled': {
    en: 'Client notifications are disabled in settings, sending is disabled.',
    ru: 'Уведомления клиентам выключены в настройках, отправка недоступна.',
    cs: 'Oznámení klientům jsou v nastavení vypnutá, odesílání je vypnuté.',
  },
  'campaigns.requiresConfirmation': {
    en: 'Confirm the audience and the text before sending.',
    ru: 'Перед отправкой подтвердите аудиторию и текст.',
    cs: 'Před odesláním potvrďte publikum a text.',
  },
  'campaigns.confirm': {
    en: 'Confirm audience and text',
    ru: 'Подтвердить аудиторию и текст',
    cs: 'Potvrdit publikum a text',
  },
  'campaigns.confirmQuestion': {
    en: 'Freeze this audience and text?',
    ru: 'Зафиксировать эту аудиторию и текст?',
    cs: 'Zmrazit toto publikum a text?',
  },
  'campaigns.confirmHint': {
    en: 'Any later edit returns the campaign to draft. Clients who unsubscribe after confirmation are excluded at sending.',
    ru: 'Любое последующее изменение вернёт рассылку в черновик. Клиенты, отписавшиеся после подтверждения, исключаются при отправке.',
    cs: 'Jakákoli pozdější úprava vrátí kampaň do konceptu. Klienti, kteří se po potvrzení odhlásí, budou při odesílání vynecháni.',
  },
  'campaigns.confirming': { en: 'Confirming...', ru: 'Подтверждение...', cs: 'Potvrzování...' },
  'campaigns.confirmAction': { en: 'Confirm', ru: 'Подтвердить', cs: 'Potvrdit' },
  'campaigns.confirmError': {
    en: 'Could not confirm the campaign.',
    ru: 'Не удалось подтвердить рассылку.',
    cs: 'Kampaň se nepodařilo potvrdit.',
  },
  'campaigns.send': { en: 'Send campaign', ru: 'Отправить рассылку', cs: 'Odeslat kampaň' },
  'campaigns.sendQuestion': {
    en: 'Queue this campaign for the confirmed recipients?',
    ru: 'Поставить рассылку в очередь для подтверждённых получателей?',
    cs: 'Zařadit kampaň do fronty pro potvrzené příjemce?',
  },
  'campaigns.sendHint': {
    en: 'Messages go to the connected email provider through the shared outbox. Nothing is sent before you press this button.',
    ru: 'Письма уходят подключённому email-провайдеру через общую очередь. До нажатия этой кнопки ничего не отправляется.',
    cs: 'E-maily odcházejí připojenému poskytovateli přes společnou frontu. Před stisknutím tohoto tlačítka se nic neodešle.',
  },
  'campaigns.sending': { en: 'Sending...', ru: 'Отправка...', cs: 'Odesílání...' },
  'campaigns.sendAction': { en: 'Send', ru: 'Отправить', cs: 'Odeslat' },
  'campaigns.sendError': {
    en: 'Could not send the campaign.',
    ru: 'Не удалось отправить рассылку.',
    cs: 'Kampaň se nepodařilo odeslat.',
  },
  'campaigns.cancel': { en: 'Cancel campaign', ru: 'Отменить рассылку', cs: 'Zrušit kampaň' },
  'campaigns.cancelQuestion': {
    en: 'Cancel this campaign and stop unsent messages?',
    ru: 'Отменить рассылку и остановить неотправленные письма?',
    cs: 'Zrušit kampaň a zastavit neodeslané zprávy?',
  },
  'campaigns.cancelling': { en: 'Cancelling...', ru: 'Отмена...', cs: 'Rušení...' },
  'campaigns.cancelAction': { en: 'Yes, cancel', ru: 'Да, отменить', cs: 'Ano, zrušit' },
  'campaigns.cancelledNotice': {
    en: 'Campaign cancelled. Unsent messages were stopped.',
    ru: 'Рассылка отменена. Неотправленные письма остановлены.',
    cs: 'Kampaň zrušena. Neodeslané zprávy byly zastaveny.',
  },
  'campaigns.cancelError': {
    en: 'Could not cancel the campaign.',
    ru: 'Не удалось отменить рассылку.',
    cs: 'Kampaň se nepodařilo zrušit.',
  },
  'campaigns.statsTitle': { en: 'Delivery summary', ru: 'Сводка доставки', cs: 'Přehled doručení' },
  'campaigns.stat.audience': { en: 'Audience', ru: 'Аудитория', cs: 'Publikum' },
  'campaigns.stat.queued': { en: 'Queued', ru: 'В очереди', cs: 'Ve frontě' },
  'campaigns.stat.pending': { en: 'Pending', ru: 'Ожидают', cs: 'Čeká' },
  'campaigns.stat.sent': { en: 'Sent', ru: 'Отправлено', cs: 'Odesláno' },
  'campaigns.stat.captured': { en: 'Captured locally', ru: 'Перехвачено локально', cs: 'Zachyceno lokálně' },
  'campaigns.stat.failed': { en: 'Errors', ru: 'Ошибки', cs: 'Chyby' },
  'campaigns.stat.cancelled': { en: 'Cancelled', ru: 'Отменено', cs: 'Zrušeno' },
  'campaigns.stat.unsubscribed': {
    en: 'Unsubscribed after this campaign',
    ru: 'Отписались после рассылки',
    cs: 'Odhlášeno po kampani',
  },
  'campaigns.excluded': {
    en: 'Excluded after confirmation (unsubscribed)',
    ru: 'Исключены после подтверждения (отписка)',
    cs: 'Vynecháni po potvrzení (odhlášeni)',
  },
  'campaigns.noOpens': {
    en: 'Opens and revenue are not tracked, so this summary shows only delivery states.',
    ru: 'Открытия и выручка не отслеживаются, поэтому сводка показывает только состояния доставки.',
    cs: 'Otevření a výnosy se nesledují, přehled proto ukazuje pouze stavy doručení.',
  },
  'campaigns.fullText': { en: 'Full text', ru: 'Полный текст', cs: 'Celý text' },
  'campaigns.locked': {
    en: 'This campaign can no longer be edited or sent.',
    ru: 'Эту рассылку больше нельзя изменить или отправить.',
    cs: 'Tuto kampaň už nelze upravit ani odeslat.',
  },
  'campaigns.previewTitle': { en: 'Preview', ru: 'Предпросмотр', cs: 'Náhled' },
  'campaigns.previewError': {
    en: 'Could not load the preview.',
    ru: 'Не удалось загрузить предпросмотр.',
    cs: 'Náhled se nepodařilo načíst.',
  },
  'unsubscribe.title': { en: 'Email preferences', ru: 'Настройки рассылки', cs: 'Nastavení e-mailů' },
  'unsubscribe.business': { en: 'Business', ru: 'Бизнес', cs: 'Firma' },
  'unsubscribe.address': { en: 'Email address', ru: 'Email-адрес', cs: 'E-mailová adresa' },
  'unsubscribe.subscribed': {
    en: 'This address is subscribed to marketing emails.',
    ru: 'Этот адрес подписан на маркетинговые письма.',
    cs: 'Tato adresa je přihlášena k marketingovým e-mailům.',
  },
  'unsubscribe.unsubscribed': {
    en: 'This address is unsubscribed from marketing emails.',
    ru: 'Этот адрес отписан от маркетинговых писем.',
    cs: 'Tato adresa je odhlášena z marketingových e-mailů.',
  },
  'unsubscribe.action': { en: 'Unsubscribe', ru: 'Отписаться', cs: 'Odhlásit odběr' },
  'unsubscribe.working': { en: 'Unsubscribing...', ru: 'Отписываем...', cs: 'Odhlašování...' },
  'unsubscribe.done': {
    en: 'You are unsubscribed. This address will not receive marketing emails.',
    ru: 'Вы отписаны. Этот адрес больше не будет получать маркетинговые письма.',
    cs: 'Byli jste odhlášeni. Tato adresa už nebude dostávat marketingové e-maily.',
  },
  'unsubscribe.already': {
    en: 'This address is already unsubscribed.',
    ru: 'Этот адрес уже отписан.',
    cs: 'Tato adresa je již odhlášena.',
  },
  'unsubscribe.invalid': {
    en: 'This unsubscribe link is invalid or incomplete.',
    ru: 'Эта ссылка отписки недействительна или неполна.',
    cs: 'Tento odhlašovací odkaz je neplatný nebo neúplný.',
  },
  'unsubscribe.hint': {
    en: 'The change applies immediately. You can close this page.',
    ru: 'Изменение применяется сразу. Страницу можно закрыть.',
    cs: 'Změna platí okamžitě. Stránku můžete zavřít.',
  },
  'unsubscribe.error': {
    en: 'Could not unsubscribe. Try again.',
    ru: 'Не удалось отписаться. Повторите попытку.',
    cs: 'Odhlášení se nezdařilo. Zkuste to znovu.',
  },
  'unsubscribe.missing': {
    en: 'Open the link from the email to manage your subscription.',
    ru: 'Откройте ссылку из письма, чтобы управлять подпиской.',
    cs: 'Otevřete odkaz z e-mailu pro správu odběru.',
  },
  'unsubscribe.loading': { en: 'Checking the link...', ru: 'Проверяем ссылку...', cs: 'Kontrola odkazu...' },
  'unsubscribe.home': { en: 'Go to the website', ru: 'Перейти на сайт', cs: 'Přejít na web' },
  'nav.audit': { en: 'Action log', ru: 'Журнал действий', cs: 'Protokol akcí' },
  "business.salons.title": {"en": "Your salons", "ru": "Ваши салоны", "cs": "Vaše salony"},
  "business.salons.hint": {"en": "Everything in Xtrix is about the salon you are in. Clients and staff stay with their salon.", "ru": "Всё в Xtrix — про салон, в котором вы сейчас. Клиенты и сотрудники остаются в своём салоне.", "cs": "Vše v Xtrix se týká salonu, ve kterém právě jste. Klienti a zaměstnanci zůstávají ve svém salonu."},
  "business.salons.current": {"en": "You are here", "ru": "Вы здесь", "cs": "Jste zde"},
  "business.salons.switch": {"en": "Switch", "ru": "Перейти", "cs": "Přepnout"},
  "business.salons.add": {"en": "Open another salon", "ru": "Открыть ещё салон", "cs": "Otevřít další salon"},
  "business.salons.newName": {"en": "Name of the new salon", "ru": "Название нового салона", "cs": "Název nového salonu"},
  "business.salons.create": {"en": "Open salon", "ru": "Открыть салон", "cs": "Otevřít salon"},
  "business.salons.switchFailed": {"en": "Could not switch the salon", "ru": "Не удалось перейти в салон", "cs": "Salon se nepodařilo přepnout"},
  "business.salons.openFailed": {"en": "Could not open the salon", "ru": "Не удалось открыть салон", "cs": "Salon se nepodařilo otevřít"},
  "business.sharedClients.title": {"en": "Shared client base", "ru": "Общая база клиентов", "cs": "Sdílená databáze klientů"},
  "business.sharedClients.hint": {"en": "When this salon and another of your salons both share, you can bring a client card over. Visits, notes, loyalty and consents stay in the salon where they happened. If your salons are separate companies, make sure you may share client data.", "ru": "Если этот и другой ваш салон оба делятся, карточку клиента можно перенести сюда. Визиты, заметки, лояльность и согласия остаются в салоне, где они были. Если салоны — разные юрлица, убедитесь, что вправе делиться данными клиентов.", "cs": "Když tento a jiný váš salon sdílejí, můžete sem převzít kartu klienta. Návštěvy, poznámky, věrnostní program a souhlasy zůstávají v salonu, kde vznikly. Pokud jsou vaše salony různé firmy, ověřte si, že smíte údaje klientů sdílet."},
  "business.sharedClients.switch": {"en": "Share client cards with my other salons", "ru": "Делиться карточками клиентов с моими другими салонами", "cs": "Sdílet karty klientů s mými dalšími salony"},
  "business.sharedClients.on": {"en": "Turn on", "ru": "Включить", "cs": "Zapnout"},
  "business.sharedClients.off": {"en": "Turn off", "ru": "Выключить", "cs": "Vypnout"},
  "business.sharedClients.search": {"en": "Find a client of your other salons", "ru": "Найти клиента ваших других салонов", "cs": "Najít klienta vašich dalších salonů"},
  "business.sharedClients.none": {"en": "Nobody found in the salons that share.", "ru": "В салонах, которые делятся, никого не нашлось.", "cs": "V salonech, které sdílejí, se nikdo nenašel."},
  "business.sharedClients.bring": {"en": "Bring here", "ru": "Добавить сюда", "cs": "Přidat sem"},
  "business.sharedClients.added": {"en": "{name} is now a client here", "ru": "{name} теперь клиент этого салона", "cs": "{name} je teď klientem tohoto salonu"},
  "business.sharedClients.failed": {"en": "Could not change the shared client base", "ru": "Не удалось изменить общую базу клиентов", "cs": "Sdílenou databázi klientů se nepodařilo změnit"},
  "subscription.invoices.title": {"en": "Invoices", "ru": "Счета-фактуры", "cs": "Faktury"},
  "subscription.invoices.empty": {"en": "No invoices yet. One comes with every payment.", "ru": "Фактур пока нет. Она выставляется на каждую оплату.", "cs": "Zatím žádné faktury. Ke každé platbě přijde jedna."},
  "subscription.invoices.download": {"en": "Download PDF", "ru": "Скачать PDF", "cs": "Stáhnout PDF"},
  "subscription.invoices.downloadFailed": {"en": "Could not download the invoice", "ru": "Не удалось скачать фактуру", "cs": "Fakturu se nepodařilo stáhnout"},
  "subscription.invoiceDetails.title": {"en": "Details for invoices", "ru": "Реквизиты для фактур", "cs": "Údaje pro faktury"},
  "subscription.invoiceDetails.hint": {"en": "How your salon appears on invoices for the subscription. Empty fields use the salon name and address. Invoices already issued stay as they are.", "ru": "Как ваш салон указан в фактурах за подписку. Пустые поля — название и адрес салона. Уже выставленные фактуры не меняются.", "cs": "Jak je váš salon uveden na fakturách za předplatné. Prázdná pole použijí název a adresu salonu. Již vystavené faktury se nemění."},
  "subscription.invoiceDetails.name": {"en": "Company name", "ru": "Название компании", "cs": "Název firmy"},
  "subscription.invoiceDetails.address": {"en": "Billing address", "ru": "Адрес для фактур", "cs": "Fakturační adresa"},
  "subscription.invoiceDetails.ico": {"en": "Company ID (IČO)", "ru": "Рег. номер (IČO)", "cs": "IČO"},
  "subscription.invoiceDetails.dic": {"en": "VAT ID (DIČ)", "ru": "Налоговый номер (DIČ)", "cs": "DIČ"},
  "subscription.invoiceDetails.save": {"en": "Save details", "ru": "Сохранить реквизиты", "cs": "Uložit údaje"},
  "subscription.invoiceDetails.saved": {"en": "Saved. New invoices will carry these details.", "ru": "Сохранено. Новые фактуры будут с этими реквизитами.", "cs": "Uloženo. Nové faktury ponesou tyto údaje."},
  "subscription.invoiceDetails.failed": {"en": "Could not save the details", "ru": "Не удалось сохранить реквизиты", "cs": "Údaje se nepodařilo uložit"},
  "subscription.bankTransfer.ask": {"en": "Pay by invoice", "ru": "Оплатить по фактуре", "cs": "Zaplatit na fakturu"},
  "subscription.bankTransfer.issued": {"en": "Invoice issued. The plan works now; pay by the due date, after it Xtrix is read-only until the money arrives.", "ru": "Фактура выставлена. Тариф уже работает; оплатите до срока, после него Xtrix только для чтения, пока не придут деньги.", "cs": "Faktura je vystavena. Tarif už funguje; zaplaťte do splatnosti, potom je Xtrix jen pro čtení, dokud peníze nepřijdou."},
  "subscription.bankTransfer.account": {"en": "Account", "ru": "Счёт", "cs": "Účet"},
  "subscription.bankTransfer.reference": {"en": "Reference (variable symbol)", "ru": "Назначение платежа (VS)", "cs": "Variabilní symbol"},
  "subscription.bankTransfer.amount": {"en": "Amount", "ru": "Сумма", "cs": "Částka"},
  "subscription.bankTransfer.due": {"en": "Due", "ru": "Оплатить до", "cs": "Splatnost"},
  "subscription.bankTransfer.openInvoice": {"en": "Pay the open invoice first", "ru": "Сначала оплатите открытую фактуру", "cs": "Nejdřív zaplaťte otevřenou fakturu"},
  "subscription.bankTransfer.unavailable": {"en": "Paying by invoice is not available now", "ru": "Оплата по фактуре сейчас недоступна", "cs": "Platba na fakturu teď není k dispozici"},
  "subscription.bankTransfer.failed": {"en": "Could not issue the invoice", "ru": "Не удалось выставить фактуру", "cs": "Fakturu se nepodařilo vystavit"},
  "subscription.invoices.unpaid": {"en": "unpaid, due {date}", "ru": "не оплачена, срок {date}", "cs": "nezaplaceno, splatnost {date}"},
  "platform.unpaid.title": {"en": "Invoices waiting for a transfer", "ru": "Фактуры, ждущие перевода", "cs": "Faktury čekající na převod"},
  "platform.unpaid.hint": {"en": "Check the bank statement first: the reference is the invoice number. Marking it paid opens the plan for its full period.", "ru": "Сначала проверьте выписку: назначение платежа — номер фактуры. Отметка открывает тариф на весь период.", "cs": "Nejdřív zkontrolujte výpis: variabilní symbol je číslo faktury. Označení otevře tarif na celé období."},
  "platform.unpaid.empty": {"en": "No invoices are waiting.", "ru": "Неоплаченных фактур нет.", "cs": "Žádné faktury nečekají."},
  "platform.unpaid.due": {"en": "due", "ru": "срок", "cs": "splatnost"},
  "platform.unpaid.markPaid": {"en": "Money arrived", "ru": "Деньги пришли", "cs": "Peníze přišly"},
  "platform.unpaid.failed": {"en": "Could not mark the invoice paid", "ru": "Не удалось отметить оплату", "cs": "Platbu se nepodařilo označit"},
  "payments.connect.title": {"en": "Card payments (Stripe)", "ru": "Оплата картой (Stripe)", "cs": "Platby kartou (Stripe)"},
  "payments.connect.hint": {"en": "Connect the salon's Stripe account to take deposits and prepayments from clients online. Stripe asks for the salon's details and bank account on its own pages.", "ru": "Подключите Stripe-аккаунт салона, чтобы принимать от клиентов депозиты и предоплату онлайн. Реквизиты и счёт Stripe спросит на своих страницах.", "cs": "Připojte účet Stripe salonu a přijímejte od klientů zálohy a platby předem online. Údaje salonu a bankovní účet si Stripe vyžádá na svých stránkách."},
  "payments.connect.pending": {"en": "Stripe is still checking the account or needs more details.", "ru": "Stripe ещё проверяет аккаунт или просит дополнительные данные.", "cs": "Stripe účet ještě ověřuje nebo potřebuje další údaje."},
  "payments.connect.ready": {"en": "Deposits go to the salon's Stripe account. Payouts and receipts are in Stripe.", "ru": "Депозиты идут на Stripe-аккаунт салона. Выплаты и чеки — в Stripe.", "cs": "Zálohy jdou na účet Stripe salonu. Výplaty a doklady jsou ve Stripe."},
  "payments.connect.on": {"en": "Connected", "ru": "Подключено", "cs": "Připojeno"},
  "payments.connect.start": {"en": "Connect Stripe", "ru": "Подключить Stripe", "cs": "Připojit Stripe"},
  "payments.connect.continue": {"en": "Continue in Stripe", "ru": "Продолжить в Stripe", "cs": "Pokračovat ve Stripe"},
  "payments.connect.failed": {"en": "Could not open Stripe. Try again.", "ru": "Не удалось открыть Stripe. Попробуйте ещё раз.", "cs": "Stripe se nepodařilo otevřít. Zkuste to znovu."},
  "platform.title": {"en": "Platform statistics", "ru": "Статистика платформы", "cs": "Statistiky platformy"},
  "platform.adminsOnly": {"en": "Only platform admins can see this page.", "ru": "Эта страница только для администраторов платформы.", "cs": "Tuto stránku vidí jen administrátoři platformy."},
  "platform.period": {"en": "Period", "ru": "Период", "cs": "Období"},
  "platform.days": {"en": "Last {n} days", "ru": "Последние {n} дн.", "cs": "Posledních {n} dní"},
  "platform.sort": {"en": "Sort by", "ru": "Сортировка", "cs": "Řadit podle"},
  "platform.hint": {"en": "Visits booked, messages and AI requests made in the period; sent / failed. Files and clients are all-time.", "ru": "Визиты, сообщения и запросы ИИ, созданные за период; отправлено / с ошибкой. Файлы и клиенты — за всё время.", "cs": "Návštěvy, zprávy a dotazy na AI vytvořené v období; odesláno / s chybou. Soubory a klienti za celou dobu."},
  "platform.totals.salons": {"en": "Salons", "ru": "Салоны", "cs": "Salony"},
  "platform.col.salon": {"en": "Salon", "ru": "Салон", "cs": "Salon"},
  "platform.col.owner": {"en": "Owner", "ru": "Владелец", "cs": "Majitel"},
  "platform.col.staff": {"en": "Staff", "ru": "Сотрудники", "cs": "Personál"},
  "platform.col.clients": {"en": "Clients", "ru": "Клиенты", "cs": "Klienti"},
  "platform.col.visits": {"en": "Visits", "ru": "Визиты", "cs": "Návštěvy"},
  "platform.col.messages": {"en": "Messages", "ru": "Сообщения", "cs": "Zprávy"},
  "platform.col.ai": {"en": "AI requests", "ru": "Запросы ИИ", "cs": "Dotazy na AI"},
  "platform.col.files": {"en": "Files", "ru": "Файлы", "cs": "Soubory"},
  "platform.col.errors": {"en": "Errors", "ru": "Ошибки", "cs": "Chyby"},
  "platform.col.created": {"en": "Newest", "ru": "Новые", "cs": "Nejnovější"},
  "platform.demo": {"en": "demo", "ru": "демо", "cs": "demo"},
  "platform.visitsTotal": {"en": "{n} visits all-time", "ru": "{n} визитов за всё время", "cs": "{n} návštěv celkem"},
  "platform.filesCount": {"en": "{n} files", "ru": "{n} файлов", "cs": "{n} souborů"},
  "nav.platform": {"en": "Platform", "ru": "Платформа", "cs": "Platforma"},
  'audit.title': { en: 'Action log', ru: 'Журнал действий', cs: 'Protokol akcí' },
  'audit.description': {
    en: 'Who changed what in your business, and when. The log is read-only and never stores personal data, questionnaire answers or payment details.',
    ru: 'Кто, когда и что изменил в вашем бизнесе. Журнал доступен только для чтения и не содержит персональных данных, ответов на анкеты и платёжных реквизитов.',
    cs: 'Kdo, kdy a co změnil ve vaší firmě. Protokol je pouze pro čtení a neobsahuje osobní údaje, odpovědi z dotazníků ani platební údaje.',
  },
  'audit.readOnly': { en: 'Read-only history', ru: 'История только для чтения', cs: 'Historie jen pro čtení' },
  'audit.noAccess': {
    en: 'You do not have access to the action log.',
    ru: 'У вас нет доступа к журналу действий.',
    cs: 'K protokolu akcí nemáte přístup.',
  },
  'audit.filters': { en: 'Filters', ru: 'Фильтры', cs: 'Filtry' },
  'audit.action': { en: 'Action', ru: 'Действие', cs: 'Akce' },
  'audit.allActions': { en: 'All actions', ru: 'Все действия', cs: 'Všechny akce' },
  'audit.entity': { en: 'Record type', ru: 'Тип записи', cs: 'Typ záznamu' },
  'audit.allEntities': { en: 'All records', ru: 'Все записи', cs: 'Všechny záznamy' },
  'audit.actor': { en: 'Actor (user ID)', ru: 'Автор (ID пользователя)', cs: 'Autor (ID uživatele)' },
  'audit.actorPlaceholder': { en: 'User ID', ru: 'ID пользователя', cs: 'ID uživatele' },
  'audit.actorInvalid': {
    en: 'Enter a numeric user ID.',
    ru: 'Введите числовой ID пользователя.',
    cs: 'Zadejte číselné ID uživatele.',
  },
  'audit.dateFrom': { en: 'From date', ru: 'С даты', cs: 'Od data' },
  'audit.dateTo': { en: 'To date', ru: 'По дату', cs: 'Do data' },
  'audit.dateRangeInvalid': {
    en: 'The start date is after the end date.',
    ru: 'Дата начала позже даты окончания.',
    cs: 'Datum začátku je po datu konce.',
  },
  'audit.apply': { en: 'Apply', ru: 'Применить', cs: 'Použít' },
  'audit.reset': { en: 'Reset', ru: 'Сбросить', cs: 'Zrušit filtry' },
  'audit.export': { en: 'Export CSV', ru: 'Экспорт CSV', cs: 'Export CSV' },
  'audit.exporting': { en: 'Exporting...', ru: 'Экспортируем...', cs: 'Exportuji...' },
  'audit.exportError': {
    en: 'Could not download the CSV file.',
    ru: 'Не удалось скачать CSV.',
    cs: 'CSV se nepodařilo stáhnout.',
  },
  'audit.empty': {
    en: 'No entries match the selected filters.',
    ru: 'Записей по выбранным фильтрам нет.',
    cs: 'Podle zvolených filtrů nejsou žádné záznamy.',
  },
  'audit.when': { en: 'When', ru: 'Когда', cs: 'Kdy' },
  'audit.who': { en: 'Who', ru: 'Кто', cs: 'Kdo' },
  'audit.what': { en: 'What', ru: 'Что', cs: 'Co' },
  'audit.details': { en: 'Details', ru: 'Детали', cs: 'Podrobnosti' },
  'audit.requestId': { en: 'Request ID', ru: 'ID запроса', cs: 'ID požadavku' },
  'audit.fieldsChanged': { en: 'Changed: {fields}', ru: 'Изменено: {fields}', cs: 'Změněno: {fields}' },
  'audit.createdFields': { en: 'Fields: {fields}', ru: 'Поля: {fields}', cs: 'Pole: {fields}' },
  'audit.noDetails': { en: 'No details', ru: 'Без деталей', cs: 'Bez podrobností' },
  'audit.unknownActor': { en: 'Unknown user', ru: 'Неизвестный пользователь', cs: 'Neznámý uživatel' },
  'audit.role.admin': { en: 'Administrator', ru: 'Администратор', cs: 'Administrátor' },
  'audit.role.businessOwner': { en: 'Business owner', ru: 'Владелец бизнеса', cs: 'Majitel firmy' },
  'audit.role.specialist': { en: 'Specialist', ru: 'Специалист', cs: 'Specialista' },
  'audit.role.employee': { en: 'Employee', ru: 'Сотрудник', cs: 'Zaměstnanec' },
  'audit.role.system': { en: 'System', ru: 'Система', cs: 'Systém' },
  'audit.role.guest': { en: 'Guest', ru: 'Гость', cs: 'Host' },
  'audit.action.visitCreated': { en: 'Visit created', ru: 'Визит создан', cs: 'Návštěva vytvořena' },
  'audit.action.visitUpdated': { en: 'Visit updated', ru: 'Визит изменён', cs: 'Návštěva upravena' },
  'audit.action.visitMoved': { en: 'Visit moved', ru: 'Визит перенесён', cs: 'Návštěva přesunuta' },
  'audit.action.visitCancelled': { en: 'Visit cancelled', ru: 'Визит отменён', cs: 'Návštěva zrušena' },
  'audit.action.paymentPaid': { en: 'Payment received', ru: 'Платёж получен', cs: 'Platba přijata' },
  'audit.action.paymentFailed': { en: 'Payment failed', ru: 'Платёж не прошёл', cs: 'Platba selhala' },
  'audit.action.paymentRefunded': { en: 'Refund issued', ru: 'Возврат выполнен', cs: 'Vrácení provedeno' },
  'audit.action.questionnaireSubmitted': {
    en: 'Questionnaire submitted',
    ru: 'Анкета заполнена',
    cs: 'Dotazník vyplněn',
  },
  'audit.action.clientUpdated': {
    en: 'Client card updated',
    ru: 'Карточка клиента изменена',
    cs: 'Karta klienta upravena',
  },
  'audit.entity.visit': { en: 'Visit', ru: 'Визит', cs: 'Návštěva' },
  'audit.entity.payment': { en: 'Payment', ru: 'Платёж', cs: 'Platba' },
  'audit.entity.questionnaire': { en: 'Questionnaire', ru: 'Анкета', cs: 'Dotazník' },
  'audit.entity.client': { en: 'Client', ru: 'Клиент', cs: 'Klient' },
  'audit.field.status': { en: 'Status', ru: 'Статус', cs: 'Stav' },
  'audit.field.dateStart': { en: 'Start', ru: 'Начало', cs: 'Začátek' },
  'audit.field.dateEnd': { en: 'End', ru: 'Окончание', cs: 'Konec' },
  'audit.field.serviceId': { en: 'Service', ru: 'Услуга', cs: 'Služba' },
  'audit.field.serviceName': { en: 'Service name', ru: 'Название услуги', cs: 'Název služby' },
  'audit.field.specialistId': { en: 'Specialist', ru: 'Специалист', cs: 'Specialista' },
  'audit.field.price': { en: 'Price', ru: 'Цена', cs: 'Cena' },
  'audit.field.paymentMethod': { en: 'Payment method', ru: 'Способ оплаты', cs: 'Způsob platby' },
  'audit.field.items': { en: 'Items', ru: 'Позиции', cs: 'Položky' },
  'audit.field.itemsCount': { en: 'Item count', ru: 'Количество позиций', cs: 'Počet položek' },
  'audit.field.fullName': { en: 'Name', ru: 'Имя', cs: 'Jméno' },
  'audit.field.birthDate': { en: 'Birth date', ru: 'Дата рождения', cs: 'Datum narození' },
  'audit.field.gender': { en: 'Gender', ru: 'Пол', cs: 'Pohlaví' },
  'audit.field.contactPhone': { en: 'Phone', ru: 'Телефон', cs: 'Telefon' },
  'audit.field.contactEmail': { en: 'Email', ru: 'Email', cs: 'E-mail' },
  'audit.field.locationLat': { en: 'Latitude', ru: 'Широта', cs: 'Zeměpisná šířka' },
  'audit.field.locationLon': { en: 'Longitude', ru: 'Долгота', cs: 'Zeměpisná délka' },
  'audit.field.language': { en: 'Language', ru: 'Язык', cs: 'Jazyk' },
  'audit.field.amount': { en: 'Amount', ru: 'Сумма', cs: 'Částka' },
  'audit.field.currency': { en: 'Currency', ru: 'Валюта', cs: 'Měna' },
  'audit.field.provider': { en: 'Provider', ru: 'Провайдер', cs: 'Poskytovatel' },
  'audit.field.providerEventId': {
    en: 'Provider event ID',
    ru: 'ID события провайдера',
    cs: 'ID události poskytovatele',
  },
  'audit.field.refundId': { en: 'Refund ID', ru: 'ID возврата', cs: 'ID vrácení' },
  'audit.field.version': { en: 'Version', ru: 'Версия', cs: 'Verze' },
  'audit.field.fieldsCount': { en: 'Field count', ru: 'Количество полей', cs: 'Počet polí' },
  'audit.field.answeredCount': { en: 'Answered count', ru: 'Количество ответов', cs: 'Počet odpovědí' },
  'audit.field.photoUrl': { en: 'Photo', ru: 'Фотография', cs: 'Fotografie' },
  'audit.field.note': { en: 'Note', ru: 'Заметка', cs: 'Poznámka' },
  'audit.action.visitDeleted': { en: 'Visit deleted', ru: 'Визит удалён', cs: 'Návštěva smazána' },
  'audit.action.visitRestored': { en: 'Visit restored', ru: 'Визит восстановлен', cs: 'Návštěva obnovena' },
  'audit.action.visitRepriced': { en: 'Visit price changed', ru: 'Цена визита изменена', cs: 'Cena návštěvy změněna' },
  'audit.action.visitPriceCorrected': {
    en: 'Visit price corrected',
    ru: 'Цена визита исправлена',
    cs: 'Cena návštěvy opravena',
  },
  'audit.action.visitSettlementEntryRecorded': {
    en: 'Visit payment entry recorded',
    ru: 'Записана оплата по визиту',
    cs: 'Zaznamenána platba k návštěvě',
  },
  'audit.action.legacyVisitCurrencyConfirmed': {
    en: 'Old visit currency confirmed',
    ru: 'Валюта старых визитов подтверждена',
    cs: 'Měna starých návštěv potvrzena',
  },
  'audit.entity.business': { en: 'Business', ru: 'Бизнес', cs: 'Firma' },
  'audit.field.correctionId': { en: 'Correction ID', ru: 'ID исправления', cs: 'ID opravy' },
  'audit.field.priorPaymentAction': {
    en: 'Earlier payment',
    ru: 'Прежняя оплата',
    cs: 'Dřívější platba',
  },
  'audit.field.entryId': { en: 'Entry ID', ru: 'ID записи', cs: 'ID záznamu' },
  'audit.field.entryKind': { en: 'Entry type', ru: 'Тип записи', cs: 'Typ záznamu' },
  'audit.field.updatedVisits': { en: 'Updated visits', ru: 'Обновлено визитов', cs: 'Upravené návštěvy' },
  'audit.value.charge': { en: 'Charge', ru: 'Начисление', cs: 'Poplatek' },
  'audit.value.manualReceipt': { en: 'Manual receipt', ru: 'Ручная оплата', cs: 'Ruční příjem' },
  'audit.value.manualRefund': { en: 'Manual refund', ru: 'Ручной возврат', cs: 'Ruční vrácení' },
  'audit.value.refundDue': { en: 'Refund due', ru: 'Нужен возврат', cs: 'Nutné vrácení' },
  'audit.value.retained': { en: 'Kept', ru: 'Оставлена', cs: 'Ponechána' },
  'nav.import': { en: 'Import', ru: 'Импорт', cs: 'Import' },
  'importWizard.title': {
    en: 'Import clients and visit history',
    ru: 'Импорт клиентов и истории визитов',
    cs: 'Import klientů a historie návštěv',
  },
  'importWizard.description': {
    en: 'Upload a CSV or XLSX file, match its columns and check the read-only preview. The CRM changes only after you confirm.',
    ru: 'Загрузите CSV или XLSX, сопоставьте колонки и проверьте предпросмотр. CRM изменится только после подтверждения.',
    cs: 'Nahrajte CSV nebo XLSX, přiřaďte sloupce a zkontrolujte náhled. CRM se změní až po potvrzení.',
  },
  'importWizard.noAccess': {
    en: 'You do not have access to imports.',
    ru: 'У вас нет доступа к импорту.',
    cs: 'K importu nemáte přístup.',
  },
  'importWizard.uploadTitle': { en: 'Upload a file', ru: 'Загрузка файла', cs: 'Nahrání souboru' },
  'importWizard.uploadHint': {
    en: 'CSV or XLSX up to 10 MB and 5000 rows. The first row must contain column names.',
    ru: 'CSV или XLSX до 10 МБ и 5000 строк. Первая строка должна содержать названия колонок.',
    cs: 'CSV nebo XLSX do 10 MB a 5000 řádků. První řádek musí obsahovat názvy sloupců.',
  },
  'importWizard.selectFile': { en: 'Choose CSV or XLSX', ru: 'Выбрать CSV или XLSX', cs: 'Vybrat CSV nebo XLSX' },
  'importWizard.replaceFile': { en: 'Choose another file', ru: 'Выбрать другой файл', cs: 'Vybrat jiný soubor' },
  'importWizard.upload': { en: 'Upload file', ru: 'Загрузить файл', cs: 'Nahrát soubor' },
  'importWizard.uploading': { en: 'Uploading...', ru: 'Загружаем...', cs: 'Nahrávám...' },
  'importWizard.uploadError': { en: 'Could not upload the file.', ru: 'Не удалось загрузить файл.', cs: 'Soubor se nepodařilo nahrát.' },
  'importWizard.fileTooLarge': { en: 'The file is larger than 10 MB.', ru: 'Файл больше 10 МБ.', cs: 'Soubor je větší než 10 MB.' },
  'importWizard.fileEmpty': { en: 'The file is empty.', ru: 'Файл пуст.', cs: 'Soubor je prázdný.' },
  'importWizard.fileType': { en: 'Choose a CSV or XLSX file.', ru: 'Выберите файл CSV или XLSX.', cs: 'Vyberte soubor CSV nebo XLSX.' },
  'importWizard.recent': { en: 'Recent imports', ru: 'Последние импорты', cs: 'Poslední importy' },
  'importWizard.recentEmpty': { en: 'No imports yet.', ru: 'Импортов пока нет.', cs: 'Zatím žádné importy.' },
  'importWizard.file': { en: 'File', ru: 'Файл', cs: 'Soubor' },
  'importWizard.statusLabel': { en: 'Status', ru: 'Статус', cs: 'Stav' },
  'importWizard.rowsLabel': { en: 'Rows', ru: 'Строк', cs: 'Řádků' },
  'importWizard.createdLabel': { en: 'Created', ru: 'Создано', cs: 'Vytvořeno' },
  'importWizard.open': { en: 'Open', ru: 'Открыть', cs: 'Otevřít' },
  'importWizard.batchNotFound': { en: 'This import was not found.', ru: 'Этот импорт не найден.', cs: 'Tento import nebyl nalezen.' },
  'importWizard.startOver': { en: 'Start a new import', ru: 'Начать новый импорт', cs: 'Začít nový import' },
  'importWizard.refresh': { en: 'Refresh status', ru: 'Обновить статус', cs: 'Obnovit stav' },
  'importWizard.steps': { en: 'Import steps', ru: 'Этапы импорта', cs: 'Kroky importu' },
  'importWizard.step.upload': { en: 'Upload', ru: 'Загрузка', cs: 'Nahrání' },
  'importWizard.step.mapping': { en: 'Columns', ru: 'Колонки', cs: 'Sloupce' },
  'importWizard.step.preview': { en: 'Preview', ru: 'Предпросмотр', cs: 'Náhled' },
  'importWizard.step.result': { en: 'Result', ru: 'Результат', cs: 'Výsledek' },
  'importWizard.mappingTitle': { en: 'Match the file columns', ru: 'Сопоставьте колонки файла', cs: 'Přiřaďte sloupce souboru' },
  'importWizard.mappingHint': {
    en: 'The client name is required. Only matched columns are copied; everything else stays in the file.',
    ru: 'Имя клиента обязательно. Копируются только сопоставленные колонки, остальное остаётся в файле.',
    cs: 'Jméno klienta je povinné. Kopírují se jen přiřazené sloupce, ostatní zůstávají v souboru.',
  },
  'importWizard.clientFields': { en: 'Client fields', ru: 'Поля клиента', cs: 'Pole klienta' },
  'importWizard.visitFields': { en: 'Visit history', ru: 'История визитов', cs: 'Historie návštěv' },
  'importWizard.visitHint': {
    en: 'Optional. Leave the date empty if the file has no visit history.',
    ru: 'Необязательно. Оставьте дату пустой, если истории визитов нет.',
    cs: 'Nepovinné. Pokud soubor historii návštěv nemá, nechte datum prázdné.',
  },
  'importWizard.notImported': { en: 'Do not import', ru: 'Не импортировать', cs: 'Neimportovat' },
  'importWizard.target.fullName': { en: 'Name', ru: 'Имя', cs: 'Jméno' },
  'importWizard.target.phone': { en: 'Phone', ru: 'Телефон', cs: 'Telefon' },
  'importWizard.target.email': { en: 'Email', ru: 'Email', cs: 'E-mail' },
  'importWizard.target.phone2': { en: 'Phone 2', ru: 'Телефон 2', cs: 'Telefon 2' },
  'importWizard.target.phone3': { en: 'Phone 3', ru: 'Телефон 3', cs: 'Telefon 3' },
  'importWizard.target.phone4': { en: 'Phone 4', ru: 'Телефон 4', cs: 'Telefon 4' },
  'importWizard.target.phone5': { en: 'Phone 5', ru: 'Телефон 5', cs: 'Telefon 5' },
  'importWizard.target.birthDate': { en: 'Birth date', ru: 'Дата рождения', cs: 'Datum narození' },
  'importWizard.target.gender': { en: 'Gender', ru: 'Пол', cs: 'Pohlaví' },
  'importWizard.target.language': { en: 'Language', ru: 'Язык', cs: 'Jazyk' },
  'importWizard.target.visitDate': { en: 'Visit date', ru: 'Дата визита', cs: 'Datum návštěvy' },
  'importWizard.target.visitService': { en: 'Service', ru: 'Услуга', cs: 'Služba' },
  'importWizard.target.visitSpecialist': { en: 'Specialist', ru: 'Специалист', cs: 'Specialista' },
  'importWizard.target.visitPrice': { en: 'Price', ru: 'Цена', cs: 'Cena' },
  'importWizard.target.visitStatus': { en: 'Visit status', ru: 'Статус визита', cs: 'Stav návštěvy' },
  'importWizard.target.visitPaymentMethod': { en: 'Payment method', ru: 'Способ оплаты', cs: 'Způsob platby' },
  'importWizard.duplicatePolicy': {
    en: 'If the phone or email already exists',
    ru: 'Если телефон или email уже существует',
    cs: 'Pokud telefon nebo e-mail již existuje',
  },
  'importWizard.policy.skip': { en: 'Skip the row', ru: 'Пропустить строку', cs: 'Přeskočit řádek' },
  'importWizard.policy.update': { en: 'Update the existing client', ru: 'Обновить существующего клиента', cs: 'Aktualizovat stávajícího klienta' },
  'importWizard.policy.create': { en: 'Create a separate client', ru: 'Создать отдельного клиента', cs: 'Vytvořit samostatného klienta' },
  'importWizard.mappingRequired': {
    en: 'Match the client name column before continuing.',
    ru: 'Сопоставьте колонку с именем клиента.',
    cs: 'Přiřaďte sloupec s jménem klienta.',
  },
  'importWizard.duplicateColumns': {
    en: 'Each file column can be matched only once.',
    ru: 'Каждую колонку файла можно сопоставить только один раз.',
    cs: 'Každý sloupec souboru lze přiřadit jen jednou.',
  },
  'importWizard.buildPreview': { en: 'Build preview', ru: 'Построить предпросмотр', cs: 'Vytvořit náhled' },
  'importWizard.previewing': { en: 'Building preview...', ru: 'Строим предпросмотр...', cs: 'Vytvářím náhled...' },
  'importWizard.saveError': {
    en: 'Could not save the mapping or build the preview.',
    ru: 'Не удалось сохранить сопоставление или построить предпросмотр.',
    cs: 'Přiřazení nebo náhled se nepodařilo uložit.',
  },
  'importWizard.previewTitle': { en: 'Check the preview', ru: 'Проверьте предпросмотр', cs: 'Zkontrolujte náhled' },
  'importWizard.previewHint': {
    en: 'The preview is read-only. Nothing has been imported yet.',
    ru: 'Предпросмотр ничего не записывает: данные ещё не импортированы.',
    cs: 'Náhled je pouze pro čtení. Zatím nebylo nic importováno.',
  },
  'importWizard.valid': { en: 'Valid', ru: 'Корректных', cs: 'Platných' },
  'importWizard.errors': { en: 'Errors', ru: 'Ошибок', cs: 'Chyb' },
  'importWizard.create': { en: 'Create', ru: 'Создать', cs: 'Vytvořit' },
  'importWizard.update': { en: 'Update', ru: 'Обновить', cs: 'Aktualizovat' },
  'importWizard.skip': { en: 'Skip', ru: 'Пропустить', cs: 'Přeskočit' },
  'importWizard.rebuildPreview': { en: 'Rebuild preview', ru: 'Перестроить предпросмотр', cs: 'Obnovit náhled' },
  'importWizard.filterAll': { en: 'All rows', ru: 'Все строки', cs: 'Všechny řádky' },
  'importWizard.filterErrors': { en: 'Errors only', ru: 'Только ошибки', cs: 'Jen chyby' },
  'importWizard.row': { en: 'Row', ru: 'Строка', cs: 'Řádek' },
  'importWizard.actionLabel': { en: 'Action', ru: 'Действие', cs: 'Akce' },
  'importWizard.details': { en: 'Details', ru: 'Детали', cs: 'Podrobnosti' },
  'importWizard.error': { en: 'Error', ru: 'Ошибка', cs: 'Chyba' },
  'importWizard.noRows': { en: 'No rows to show.', ru: 'Нет строк для показа.', cs: 'Žádné řádky k zobrazení.' },
  'importWizard.rowStatus.pending': { en: 'Pending', ru: 'Ожидает', cs: 'Čeká' },
  'importWizard.rowStatus.valid': { en: 'Valid', ru: 'Корректна', cs: 'Platný' },
  'importWizard.rowStatus.error': { en: 'Error', ru: 'Ошибка', cs: 'Chyba' },
  'importWizard.rowStatus.imported': { en: 'Imported', ru: 'Импортирована', cs: 'Importován' },
  'importWizard.rowStatus.skipped': { en: 'Skipped', ru: 'Пропущена', cs: 'Přeskočen' },
  'importWizard.rowStatus.failed': { en: 'Failed', ru: 'Не удалась', cs: 'Selhal' },
  'importWizard.action.create': { en: 'Create', ru: 'Создать', cs: 'Vytvořit' },
  'importWizard.action.update': { en: 'Update', ru: 'Обновить', cs: 'Aktualizovat' },
  'importWizard.action.skip': { en: 'Skip', ru: 'Пропустить', cs: 'Přeskočit' },
  'importWizard.confirmHint': {
    en: 'Confirmation imports exactly this previewed file. A repeated click will not create duplicates.',
    ru: 'Подтверждение импортирует именно этот проверенный файл. Повторное нажатие не создаст дубли.',
    cs: 'Potvrzení importuje právě tento zkontrolovaný soubor. Opakované kliknutí nevytvoří duplicity.',
  },
  'importWizard.confirm': { en: 'Confirm import', ru: 'Подтвердить импорт', cs: 'Potvrdit import' },
  'importWizard.confirming': { en: 'Importing...', ru: 'Импортируем...', cs: 'Importuji...' },
  'importWizard.confirmError': { en: 'Could not import the file.', ru: 'Не удалось выполнить импорт.', cs: 'Import se nepodařilo provést.' },
  'importWizard.outdated': {
    en: 'The file, mapping or duplicate policy changed. Build a new preview.',
    ru: 'Файл, сопоставление или политика дублей изменились. Постройте новый предпросмотр.',
    cs: 'Soubor, přiřazení nebo pravidlo duplicit se změnilo. Vytvořte nový náhled.',
  },
  'importWizard.importingTitle': { en: 'Import paused', ru: 'Импорт приостановлен', cs: 'Import pozastaven' },
  'importWizard.importingHint': {
    en: 'The previous run stopped before finishing. Continue from the last saved row; already imported rows are not repeated.',
    ru: 'Предыдущий запуск прервался. Продолжите с последней сохранённой строки, уже импортированные строки не повторяются.',
    cs: 'Předchozí běh se přerušil. Pokračujte od posledního uloženého řádku, importované řádky se neopakují.',
  },
  'importWizard.lastCheckpoint': { en: 'Last saved row: {row}', ru: 'Последняя сохранённая строка: {row}', cs: 'Poslední uložený řádek: {row}' },
  'importWizard.importedSoFar': { en: 'Created {created}, updated {updated}', ru: 'Создано {created}, обновлено {updated}', cs: 'Vytvořeno {created}, aktualizováno {updated}' },
  'importWizard.continueImport': { en: 'Continue import', ru: 'Продолжить импорт', cs: 'Pokračovat v importu' },
  'importWizard.resultTitle': { en: 'Import finished', ru: 'Импорт завершён', cs: 'Import dokončen' },
  'importWizard.completedWithErrors': {
    en: 'Some rows could not be imported. They are listed with their errors; the rest was saved.',
    ru: 'Некоторые строки не удалось импортировать. Они перечислены с ошибками, остальное сохранено.',
    cs: 'Některé řádky se nepodařilo importovat. Jsou uvedeny s chybami, zbytek byl uložen.',
  },
  'importWizard.resultSummary': {
    en: 'Created {created}, updated {updated}, skipped {skipped}, failed {failed}.',
    ru: 'Создано {created}, обновлено {updated}, пропущено {skipped}, с ошибкой {failed}.',
    cs: 'Vytvořeno {created}, aktualizováno {updated}, přeskočeno {skipped}, selhalo {failed}.',
  },
  'importWizard.finishedAt': { en: 'Finished {when}', ru: 'Завершено {when}', cs: 'Dokončeno {when}' },
  'importWizard.downloadReport': { en: 'Download CSV report', ru: 'Скачать CSV-отчёт', cs: 'Stáhnout CSV report' },
  'importWizard.downloading': { en: 'Downloading...', ru: 'Скачиваем...', cs: 'Stahuji...' },
  'importWizard.reportError': { en: 'Could not download the report.', ru: 'Не удалось скачать отчёт.', cs: 'Report se nepodařilo stáhnout.' },
  'importWizard.createsService': { en: 'new service will be created', ru: 'будет создана новая услуга', cs: 'bude vytvořena nová služba' },
  'importWizard.timezoneHint': { en: 'Dates use {timezone}', ru: 'Даты читаются в {timezone}', cs: 'Datumy se čtou v {timezone}' },
  'importWizard.currencyHint': { en: 'Prices are saved in {currency}', ru: 'Цены сохраняются в {currency}', cs: 'Ceny se ukládají v {currency}' },
  'importWizard.status.uploaded': { en: 'Uploaded', ru: 'Загружен', cs: 'Nahráno' },
  'importWizard.status.mapped': { en: 'Columns matched', ru: 'Колонки сопоставлены', cs: 'Sloupce přiřazeny' },
  'importWizard.status.previewed': { en: 'Preview ready', ru: 'Предпросмотр готов', cs: 'Náhled připraven' },
  'importWizard.status.importing': { en: 'Importing', ru: 'Импортируется', cs: 'Importuje se' },
  'importWizard.status.completed': { en: 'Completed', ru: 'Завершён', cs: 'Dokončen' },
  'importWizard.status.completedWithErrors': { en: 'Completed with errors', ru: 'Завершён с ошибками', cs: 'Dokončen s chybami' },
  'importWizard.status.failed': { en: 'Failed', ru: 'Ошибка', cs: 'Selhal' },
  'importWizard.error.requiredField': { en: 'Required value is missing', ru: 'Не заполнено обязательное поле', cs: 'Chybí povinná hodnota' },
  'importWizard.error.tooLong': { en: 'Value is too long', ru: 'Значение слишком длинное', cs: 'Hodnota je příliš dlouhá' },
  'importWizard.error.invalidPhone': { en: 'Invalid phone', ru: 'Неверный телефон', cs: 'Neplatný telefon' },
  'importWizard.error.invalidEmail': { en: 'Invalid email', ru: 'Неверный email', cs: 'Neplatný e-mail' },
  'importWizard.error.invalidDate': { en: 'Invalid date', ru: 'Неверная дата', cs: 'Neplatné datum' },
  'importWizard.error.invalidChoice': { en: 'Unknown value', ru: 'Неизвестное значение', cs: 'Neznámá hodnota' },
  'importWizard.error.invalidPrice': { en: 'Invalid price', ru: 'Неверная цена', cs: 'Neplatná cena' },
  'importWizard.error.ambiguousMatch': {
    en: 'Several clients match this phone or email',
    ru: 'Несколько клиентов совпадают по телефону или email',
    cs: 'Několik klientů odpovídá telefonu nebo e-mailu',
  },
  'importWizard.error.contactConflict': {
    en: 'Phone and email belong to different clients',
    ru: 'Телефон и email принадлежат разным клиентам',
    cs: 'Telefon a e-mail patří různým klientům',
  },
  'importWizard.error.unknownSpecialist': { en: 'Specialist not found in this business', ru: 'Специалист не найден в этом бизнесе', cs: 'Specialista v této firmě nebyl nalezen' },
  'importWizard.error.ambiguousSpecialist': { en: 'Several specialists match', ru: 'Несколько специалистов подходят', cs: 'Odpovídá několik specialistů' },
  'importWizard.error.unknownService': { en: 'This row has no service and no service name', ru: 'В строке нет услуги и названия услуги', cs: 'Řádek nemá službu ani název služby' },
  'importWizard.error.ambiguousService': { en: 'Several services match', ru: 'Несколько услуг подходят', cs: 'Odpovídá několik služeb' },
  'importWizard.error.clientMissing': { en: 'Client was not created for this row', ru: 'Клиент для строки не создан', cs: 'Klient pro tento řádek nebyl vytvořen' },
  'importWizard.error.extraColumns': { en: 'The row has more values than columns', ru: 'В строке больше значений, чем колонок', cs: 'Řádek má více hodnot než sloupců' },
  'importWizard.error.cellTooLong': { en: 'A cell is longer than 2000 characters', ru: 'Ячейка длиннее 2000 символов', cs: 'Buňka je delší než 2000 znaků' },
  'importWizard.error.formulaNotAllowed': { en: 'Formulas are not imported', ru: 'Формулы не импортируются', cs: 'Vzorce se neimportují' },
  'importWizard.error.malformedRow': { en: 'The row could not be read', ru: 'Строку не удалось прочитать', cs: 'Řádek se nepodařilo přečíst' },
  'importWizard.error.rowFailed': { en: 'The row could not be saved', ru: 'Строку не удалось сохранить', cs: 'Řádek se nepodařilo uložit' },

  'landing.hero.trial_note': {"en":"7 days of CRM and AI free · No card required","ru":"7 дней CRM и ИИ бесплатно · Без карты","cs":"7 dní CRM a AI zdarma · Bez karty"},
  'landing.hero.tour_link': {"en":"See how it works","ru":"Посмотреть, как это работает","cs":"Podívejte se, jak to funguje"},
  'landing.mock.today': {"en":"Today","ru":"Сегодня","cs":"Dnes"},
  'landing.mock.greeting': {"en":"Good morning","ru":"Доброе утро","cs":"Dobré ráno"},
  'landing.mock.visits': {"en":"Visits today","ru":"Визитов сегодня","cs":"Návštěvy dnes"},
  'landing.mock.revenue': {"en":"Revenue","ru":"Выручка","cs":"Tržby"},
  'landing.mock.occupancy': {"en":"Occupancy","ru":"Загрузка","cs":"Vytížení"},
  'landing.mock.upcoming': {"en":"Up next","ru":"Далее","cs":"Následuje"},
  'landing.mock.new_booking': {"en":"New online booking","ru":"Новая онлайн-запись","cs":"Nová online rezervace"},
  'landing.mock.new_booking_detail': {"en":"Brows & lashes · 14:30","ru":"Брови и ресницы · 14:30","cs":"Obočí a řasy · 14:30"},
  'landing.mock.svc_haircut': {"en":"Haircut","ru":"Стрижка","cs":"Střih"},
  'landing.mock.svc_manicure': {"en":"Manicure","ru":"Маникюр","cs":"Manikúra"},
  'landing.mock.svc_coloring': {"en":"Coloring","ru":"Окрашивание","cs":"Barvení"},
  'landing.mock.svc_pedicure': {"en":"Pedicure","ru":"Педикюр","cs":"Pedikúra"},
  'landing.mock.svc_massage': {"en":"Massage","ru":"Массаж","cs":"Masáž"},
  'landing.mock.svc_brows': {"en":"Brows & lashes","ru":"Брови и ресницы","cs":"Obočí a řasy"},
  'landing.mock.staff1': {"en":"Anna","ru":"Анна","cs":"Anna"},
  'landing.mock.staff2': {"en":"Elena","ru":"Елена","cs":"Elena"},
  'landing.mock.staff3': {"en":"Maria","ru":"Мария","cs":"Marie"},
  'landing.mock.client_visits': {"en":"Visits","ru":"Визиты","cs":"Návštěvy"},
  'landing.mock.client_last': {"en":"Last visit","ru":"Последний визит","cs":"Poslední návštěva"},
  'landing.mock.client_last_value': {"en":"2 weeks ago","ru":"2 недели назад","cs":"před 2 týdny"},
  'landing.mock.client_bonus': {"en":"Bonuses","ru":"Бонусы","cs":"Bonusy"},
  'landing.mock.client_tags': {"en":"Regular · Prefers mornings","ru":"Постоянная · Любит утро","cs":"Stálá · Preferuje ráno"},
  'landing.stats.trial_value': {"en":"7 days","ru":"7 дней","cs":"7 dní"},
  'landing.stats.trial_label': {"en":"free trial of CRM and AI, no card","ru":"бесплатно CRM и ИИ, без карты","cs":"zdarma CRM a AI, bez karty"},
  'landing.stats.booking_value': {"en":"24/7","ru":"24/7","cs":"24/7"},
  'landing.stats.booking_label': {"en":"online booking for your clients","ru":"онлайн-запись для ваших клиентов","cs":"online rezervace pro vaše klienty"},
  'landing.stats.lang_value': {"en":"3 languages","ru":"3 языка","cs":"3 jazyky"},
  'landing.stats.lang_label': {"en":"Czech, Russian and English","ru":"чешский, русский и английский","cs":"čeština, ruština a angličtina"},
  'landing.stats.devices_value': {"en":"1 workspace","ru":"1 пространство","cs":"1 prostor"},
  'landing.stats.devices_label': {"en":"on your phone and computer","ru":"на телефоне и компьютере","cs":"v mobilu i na počítači"},
  'landing.features.eyebrow': {"en":"Everything in one place","ru":"Всё в одном месте","cs":"Vše na jednom místě"},
  'landing.more.title': {"en":"And everything around it","ru":"И всё, что вокруг","cs":"A vše kolem toho"},
  'landing.more.waitlist_title': {"en":"Waitlist","ru":"Лист ожидания","cs":"Pořadník"},
  'landing.more.waitlist_desc': {"en":"Offer freed-up slots to clients who are waiting.","ru":"Предлагайте освободившееся время ожидающим клиентам.","cs":"Nabídněte uvolněné termíny čekajícím klientům."},
  'landing.more.loyalty_title': {"en":"Loyalty & gift cards","ru":"Лояльность и сертификаты","cs":"Věrnost a dárkové poukazy"},
  'landing.more.loyalty_desc': {"en":"Bonuses, discounts and gift packages that bring clients back.","ru":"Бонусы, скидки и подарочные пакеты, которые возвращают клиентов.","cs":"Bonusy, slevy a dárkové balíčky, které vracejí klienty."},
  'landing.more.campaigns_title': {"en":"Campaigns","ru":"Рассылки","cs":"Kampaně"},
  'landing.more.campaigns_desc': {"en":"Remind clients about yourself and share news in a few clicks.","ru":"Напоминайте о себе и делитесь новостями в пару кликов.","cs":"Připomeňte se klientům a sdílejte novinky pár kliknutími."},
  'landing.more.inventory_title': {"en":"Inventory","ru":"Склад","cs":"Sklad"},
  'landing.more.inventory_desc': {"en":"Keep track of materials and stock levels.","ru":"Учёт материалов и остатков.","cs":"Evidence materiálu a zásob."},
  'landing.more.import_title': {"en":"Import from spreadsheets","ru":"Импорт из таблиц","cs":"Import z tabulek"},
  'landing.more.import_desc': {"en":"Bring clients and visits over from your spreadsheets.","ru":"Перенесите клиентов и визиты из своих таблиц.","cs":"Přeneste klienty a návštěvy ze svých tabulek."},
  'landing.more.exports_title': {"en":"Reports & exports","ru":"Отчёты и выгрузки","cs":"Reporty a exporty"},
  'landing.more.exports_desc': {"en":"Download PDF and Excel reports whenever you need them.","ru":"Выгружайте отчёты в PDF и Excel, когда нужно.","cs":"Stahujte reporty v PDF a Excelu, kdykoli je potřebujete."},
  'landing.ai.eyebrow': {"en":"AI assistant","ru":"AI-ассистент","cs":"AI asistentka"},
  'landing.ai.title': {"en":"Just say it. Sashenka handles the rest.","ru":"Просто скажите. Остальное сделает Сашенька.","cs":"Stačí to říct. O zbytek se postará Saška."},
  'landing.ai.subtitle': {"en":"Ask about today’s schedule, find a client or book a visit — by voice or by text. Every step is shown as a clear plan you can follow.","ru":"Спросите о расписании, найдите клиента или запишите на визит — голосом или текстом. Каждый шаг виден в понятном плане.","cs":"Zeptejte se na rozvrh, najděte klienta nebo zapište návštěvu — hlasem nebo textem. Každý krok uvidíte v přehledném plánu."},
  'landing.ai.p1': {"en":"Voice and text","ru":"Голос и текст","cs":"Hlas i text"},
  'landing.ai.p2': {"en":"Books visits for you","ru":"Записывает клиентов на визиты","cs":"Zapisuje klienty na návštěvy"},
  'landing.ai.p3': {"en":"Knows your schedule and clients","ru":"Знает расписание и клиентов","cs":"Zná rozvrh i klienty"},
  'landing.ai.chat_q1': {"en":"Who’s coming in today after 15:00?","ru":"Кто придёт сегодня после 15:00?","cs":"Kdo dnes přijde po 15:00?"},
  'landing.ai.chat_a1': {"en":"Two visits: a manicure with Elena at 15:30 and coloring with Anna at 17:00.","ru":"Два визита: маникюр у Елены в 15:30 и окрашивание у Анны в 17:00.","cs":"Dvě návštěvy: manikúra u Eleny v 15:30 a barvení u Anny v 17:00."},
  'landing.ai.chat_q2': {"en":"Book Maria for a massage tomorrow at 10.","ru":"Запиши Марию на массаж завтра в 10.","cs":"Zapiš Marii na masáž zítra v 10."},
  'landing.ai.plan_step': {"en":"Sashenka booked the visit","ru":"Сашенька записала на визит","cs":"Saška zapsala návštěvu"},
  'landing.ai.plan_detail': {"en":"Massage · tomorrow, 10:00","ru":"Массаж · завтра, 10:00","cs":"Masáž · zítra, 10:00"},
  'landing.ai.listening': {"en":"Listening…","ru":"Слушаю…","cs":"Poslouchám…"},
  'landing.steps.eyebrow': {"en":"How it works","ru":"Как это работает","cs":"Jak to funguje"},
  'landing.steps.title': {"en":"Up and running in one evening.","ru":"Запуск за один вечер.","cs":"Spuštění za jeden večer."},
  'landing.steps.s1_title': {"en":"Create a workspace","ru":"Создайте пространство","cs":"Vytvořte pracovní prostor"},
  'landing.steps.s1_desc': {"en":"Register as a business or a solo specialist — the trial starts right away.","ru":"Зарегистрируйтесь как компания или частный специалист — пробный период начнётся сразу.","cs":"Zaregistrujte se jako firma nebo samostatný specialista — zkušební období začne hned."},
  'landing.steps.s2_title': {"en":"Add services and your team","ru":"Добавьте услуги и команду","cs":"Přidejte služby a tým"},
  'landing.steps.s2_desc': {"en":"Set prices, durations and working hours, invite specialists — or import clients from a spreadsheet.","ru":"Задайте цены, длительность и рабочие часы, пригласите мастеров — или импортируйте клиентов из таблицы.","cs":"Nastavte ceny, délku a pracovní dobu, pozvěte specialisty — nebo importujte klienty z tabulky."},
  'landing.steps.s3_title': {"en":"Share your booking link","ru":"Поделитесь ссылкой на запись","cs":"Sdílejte rezervační odkaz"},
  'landing.steps.s3_desc': {"en":"Put it on Instagram or your website — new bookings land straight in the calendar.","ru":"Разместите её в Instagram или на сайте — новые записи сразу попадают в календарь.","cs":"Vložte ho na Instagram nebo web — nové rezervace se hned objeví v kalendáři."},
  'landing.audience.title': {"en":"Made for the way you work.","ru":"Под ваш формат работы.","cs":"Pro váš způsob práce."},
  'landing.audience.salon_title': {"en":"Salons, clinics & workshops","ru":"Салоны, клиники и сервисы","cs":"Salony, kliniky a servisy"},
  'landing.audience.salon_desc': {"en":"Several specialists, a shared calendar, roles and payroll.","ru":"Несколько мастеров, общий календарь, роли и расчёт зарплат.","cs":"Více specialistů, sdílený kalendář, role a mzdy."},
  'landing.audience.solo_title': {"en":"Solo specialists","ru":"Частные мастера","cs":"Samostatní specialisté"},
  'landing.audience.solo_desc': {"en":"Your own clients, services and booking page — nothing extra.","ru":"Свои клиенты, услуги и страница записи — ничего лишнего.","cs":"Vlastní klienti, služby a rezervační stránka — nic navíc."},
  'landing.audience.owner_title': {"en":"Owners & managers","ru":"Владельцы и управляющие","cs":"Majitelé a manažeři"},
  'landing.audience.owner_desc': {"en":"Revenue, occupancy and team results at a glance.","ru":"Выручка, загрузка и результаты команды — с одного взгляда.","cs":"Tržby, vytížení a výsledky týmu na první pohled."},
  'landing.audience.kinds': {"en":"Salons · Clinics · Car services · Physiotherapy · Psychologists · Tattoo studios · Vets · Personal trainers · Tutors · Photo studios · Repair shops · Advisors","ru":"Салоны · Клиники · Автосервисы · Физиотерапия · Психологи · Тату-студии · Ветеринары · Тренеры · Репетиторы · Фотостудии · Мастерские · Консультанты","cs":"Salony · Kliniky · Autoservisy · Fyzioterapie · Psychologové · Tetovací studia · Veterináři · Osobní trenéři · Lektoři · Fotoateliéry · Opravny · Poradci"},
  'landing.nav.industries': {"en": "Industries", "ru": "Отрасли", "cs": "Obory"},
  'landing.industries.eyebrow': {"en": "Who it's for", "ru": "Для кого", "cs": "Pro koho"},
  'landing.industries.title': {"en": "One system for every business that runs on appointments", "ru": "Одна система для любого бизнеса по записи", "cs": "Jeden systém pro každé podnikání na objednávku"},
  'landing.industries.subtitle': {"en": "A salon, a car service, a clinic or a tutor — it always comes down to the same thing: the right person at the right time and a happy client. Xtrix keeps track of it.", "ru": "Салон, автосервис, клиника или репетитор — везде одно и то же: нужный специалист в нужное время и довольный клиент. Xtrix за этим следит.", "cs": "Salon, autoservis, klinika nebo lektor — všude jde o totéž: správný člověk ve správný čas a spokojený klient. Xtrix to pohlídá."},
  'landing.industries.more_title': {"en": "And many more", "ru": "И многое другое", "cs": "A mnoho dalších"},
  'landing.industries.more': {"en": "Car washes & detailing · Speech therapists · Nutritionists · Opticians · Stylists · Tailors · Music lessons · Language schools · Real estate viewings · Accountants · Job interviews", "ru": "Автомойки и детейлинг · Логопеды · Диетологи · Оптики · Стилисты · Ателье · Уроки музыки · Языковые школы · Показы недвижимости · Бухгалтеры · Собеседования", "cs": "Myčky a detailing · Logopedi · Výživoví poradci · Optiky · Stylisté · Švadleny · Hudební lekce · Jazykové školy · Prohlídky nemovitostí · Účetní · Pohovory"},
  'landing.industries.note': {"en": "Xtrix handles appointments, clients and payments. It is not a medical records system — keep health records in your clinical software.", "ru": "Xtrix ведёт записи, клиентов и оплаты. Это не медицинская информационная система — медицинскую документацию храните в своей системе.", "cs": "Xtrix řeší objednávky, klienty a platby. Není to zdravotnický informační systém — zdravotní dokumentaci veďte ve svém systému."},
  'landing.industries.missing': {"en": "Don't see your field? If you work by appointment, Xtrix will fit.", "ru": "Не нашли свою сферу? Если вы работаете по записи, Xtrix подойдёт.", "cs": "Nenašli jste svůj obor? Pokud pracujete na objednávku, Xtrix se vám hodí."},
  'landing.industries.pricing_link': {"en": "See pricing", "ru": "Посмотреть цены", "cs": "Podívat se na ceník"},
  'landing.industries.beauty_title': {"en": "Beauty & hair salons", "ru": "Салоны красоты и парикмахерские", "cs": "Kosmetika a kadeřnictví"},
  'landing.industries.beauty_desc': {"en": "Several specialists in one calendar, deposits against no-shows and gift vouchers.", "ru": "Несколько мастеров в одном календаре, депозиты от неявок и подарочные сертификаты.", "cs": "Více specialistů v jednom kalendáři, zálohy proti nedorazivším a dárkové poukazy."},
  'landing.industries.beauty_example': {"en": "Colouring · Fri 14:00 · Anna", "ru": "Окрашивание · Пт 14:00 · Анна", "cs": "Barvení · Pá 14:00 · Anna"},
  'landing.industries.clinic_title': {"en": "Private clinics & practices", "ru": "Частные клиники и кабинеты", "cs": "Soukromé kliniky a ordinace"},
  'landing.industries.clinic_desc': {"en": "Patients book online, fill in a form before the visit and get a reminder. A waitlist fills freed-up slots.", "ru": "Пациенты записываются онлайн, заполняют анкету перед визитом и получают напоминание. Освободившиеся окна заполняет лист ожидания.", "cs": "Pacienti se objednají online, předem vyplní dotazník a dostanou připomínku. Uvolněné termíny zaplní čekací listina."},
  'landing.industries.clinic_example': {"en": "Dermatology check-up · Tue 9:30 · Dr. Novák", "ru": "Приём дерматолога · Вт 9:30 · д-р Новак", "cs": "Dermatologická kontrola · Út 9:30 · MUDr. Novák"},
  'landing.industries.auto_title': {"en": "Car & tyre services", "ru": "Автосервисы и шиномонтаж", "cs": "Autoservisy a pneuservisy"},
  'landing.industries.auto_desc': {"en": "Customers book a tyre change or a service online, each mechanic has a schedule and parts stay in stock records.", "ru": "Клиенты записываются на замену шин или ТО онлайн, у каждого механика своё расписание, запчасти учтены на складе.", "cs": "Zákazníci si online zarezervují přezutí nebo servis, každý mechanik má svůj rozvrh a díly hlídá sklad."},
  'landing.industries.auto_example': {"en": "Tyre change · Tue 8:00 · Tomáš", "ru": "Замена шин · Вт 8:00 · Томаш", "cs": "Přezutí pneu · Út 8:00 · Tomáš"},
  'landing.industries.physio_title': {"en": "Physiotherapy & massage", "ru": "Физиотерапия и массаж", "cs": "Fyzioterapie a masáže"},
  'landing.industries.physio_desc': {"en": "Series of sessions, an intake form before the first visit and loyalty for regulars.", "ru": "Курсы процедур, анкета перед первым визитом и бонусы для постоянных клиентов.", "cs": "Série terapií, vstupní dotazník před první návštěvou a věrnostní program pro stálé klienty."},
  'landing.industries.physio_example': {"en": "Sports massage · Wed 17:00 · Petr", "ru": "Спортивный массаж · Ср 17:00 · Петр", "cs": "Sportovní masáž · St 17:00 · Petr"},
  'landing.industries.therapy_title': {"en": "Psychologists & coaches", "ru": "Психологи и коучи", "cs": "Psychologové a kouči"},
  'landing.industries.therapy_desc': {"en": "Regular sessions, a waitlist for new clients and a deposit that protects your time.", "ru": "Регулярные сессии, лист ожидания для новых клиентов и депозит, который бережёт ваше время.", "cs": "Pravidelná sezení, čekací listina pro nové klienty a záloha, která chrání váš čas."},
  'landing.industries.therapy_example': {"en": "Session · Thu 18:00 · Mgr. Dvořáková", "ru": "Сессия · Чт 18:00 · Дворжакова", "cs": "Sezení · Čt 18:00 · Mgr. Dvořáková"},
  'landing.industries.tattoo_title': {"en": "Tattoo & piercing studios", "ru": "Тату и пирсинг-студии", "cs": "Tetovací a piercing studia"},
  'landing.industries.tattoo_desc': {"en": "Deposits up front, long sessions in the calendar, a consent form and gift vouchers.", "ru": "Предоплата заранее, длинные сеансы в календаре, анкета-согласие и подарочные сертификаты.", "cs": "Záloha předem, dlouhá sezení v kalendáři, souhlas v dotazníku a dárkové poukazy."},
  'landing.industries.tattoo_example': {"en": "Tattoo session · Sat 11:00 · Kuba", "ru": "Тату-сеанс · Сб 11:00 · Куба", "cs": "Tetování · So 11:00 · Kuba"},
  'landing.industries.vet_title': {"en": "Vets & pet grooming", "ru": "Ветеринары и груминг", "cs": "Veterináři a psí salony"},
  'landing.industries.vet_desc': {"en": "Owners book for their pets, get reminders and see the visit history in their account.", "ru": "Владельцы записывают питомцев, получают напоминания и видят историю визитов в кабинете.", "cs": "Majitelé objednávají své mazlíčky, dostávají připomínky a historii návštěv vidí ve svém účtu."},
  'landing.industries.vet_example': {"en": "Dog grooming · Mon 10:00 · Lucie", "ru": "Груминг · Пн 10:00 · Люция", "cs": "Stříhání psa · Po 10:00 · Lucie"},
  'landing.industries.trainer_title': {"en": "Personal trainers", "ru": "Персональные тренеры", "cs": "Osobní trenéři"},
  'landing.industries.trainer_desc': {"en": "One-on-one sessions, loyalty points for regulars and a booking link right on Instagram.", "ru": "Индивидуальные тренировки, бонусы для постоянных клиентов и ссылка на запись прямо в Instagram.", "cs": "Individuální tréninky, věrnostní body pro stálé klienty a rezervační odkaz přímo na Instagramu."},
  'landing.industries.trainer_example': {"en": "Personal training · Mon 7:00 · Martin", "ru": "Тренировка · Пн 7:00 · Мартин", "cs": "Osobní trénink · Po 7:00 · Martin"},
  'landing.industries.tutor_title': {"en": "Tutors & driving schools", "ru": "Репетиторы и автошколы", "cs": "Lektoři a autoškoly"},
  'landing.industries.tutor_desc': {"en": "Lessons with each instructor, regular slots and payments tracked in one place.", "ru": "Занятия у каждого инструктора, постоянные слоты и оплаты в одном месте.", "cs": "Lekce u každého lektora, pravidelné termíny a platby na jednom místě."},
  'landing.industries.tutor_example': {"en": "Driving lesson · Wed 15:00 · Jana", "ru": "Урок вождения · Ср 15:00 · Яна", "cs": "Jízda autoškoly · St 15:00 · Jana"},
  'landing.industries.photo_title': {"en": "Photo studios", "ru": "Фотостудии", "cs": "Fotoateliéry"},
  'landing.industries.photo_desc': {"en": "Shoots on a schedule, a deposit when booking and vouchers as gifts.", "ru": "Съёмки по расписанию, предоплата при записи и сертификаты в подарок.", "cs": "Focení na termín, záloha při rezervaci a poukazy jako dárek."},
  'landing.industries.photo_example': {"en": "Family shoot · Sun 10:00 · Ondřej", "ru": "Семейная съёмка · Вс 10:00 · Ондржей", "cs": "Rodinné focení · Ne 10:00 · Ondřej"},
  'landing.industries.repair_title': {"en": "Repair shops", "ru": "Мастерские и ремонт", "cs": "Opravny a servisy techniky"},
  'landing.industries.repair_desc': {"en": "Customers book a drop-off time, technicians see their queue and spare parts stay on record.", "ru": "Клиенты записываются на сдачу техники, мастера видят очередь, запчасти учтены.", "cs": "Zákazníci si rezervují čas předání, technici vidí svou frontu a náhradní díly jsou v evidenci."},
  'landing.industries.repair_example': {"en": "Phone screen repair · Thu 12:00 · Radek", "ru": "Замена экрана · Чт 12:00 · Радек", "cs": "Výměna displeje · Čt 12:00 · Radek"},
  'landing.industries.advisor_title': {"en": "Advisors & offices", "ru": "Консультанты и офисы", "cs": "Poradci a kanceláře"},
  'landing.industries.advisor_desc': {"en": "Accountants, lawyers or real estate agents: consultations on a schedule, reminders and a client history.", "ru": "Бухгалтеры, юристы или риелторы: консультации по расписанию, напоминания и история клиента.", "cs": "Účetní, advokáti nebo makléři: konzultace na čas, připomínky a historie klienta."},
  'landing.industries.advisor_example': {"en": "Tax consultation · Fri 9:00 · Ing. Svoboda", "ru": "Налоговая консультация · Пт 9:00 · Свобода", "cs": "Daňová konzultace · Pá 9:00 · Ing. Svoboda"},
  'landing.pricing.perk1': {"en":"No card needed for the trial","ru":"Без карты на пробный период","cs":"Bez karty na zkušební období"},
  'landing.pricing.perk2': {"en":"CRM and AI are separate — pay only for what you use","ru":"CRM и ИИ отдельно — платите только за нужное","cs":"CRM a AI zvlášť — plaťte jen za to, co využijete"},
  'landing.pricing.perk3': {"en":"Monthly plans in CZK","ru":"Помесячные тарифы в CZK","cs":"Měsíční tarify v CZK"},
  'landing.cta.title': {"en":"Give your business the workspace it deserves.","ru":"Дайте своему бизнесу рабочее пространство, которого он заслуживает.","cs":"Dopřejte svému podnikání pracovní prostor, jaký si zaslouží."},
  'landing.cta.start': {"en":"Create a workspace","ru":"Создать пространство","cs":"Vytvořit prostor"},
  'landing.cta.open': {"en":"Go to your workspace","ru":"Перейти в рабочее пространство","cs":"Přejít do pracovního prostoru"},
  'landing.footer.tagline': {"en":"CRM and AI assistant for every business that runs on appointments.","ru":"CRM и AI-ассистент для любого бизнеса по записи.","cs":"CRM a AI asistentka pro každé podnikání na objednávku."},
  'landing.footer.product': {"en":"Product","ru":"Продукт","cs":"Produkt"},
  'landing.footer.account': {"en":"Account","ru":"Аккаунт","cs":"Účet"},
  'landing.footer.legal': {"en":"Legal","ru":"Документы","cs":"Právní informace"},
  'visitor.cabinet': {"en":"My account","ru":"Мой кабинет","cs":"Můj účet"},
  'visitor.nav.visits': {"en":"Visits","ru":"Визиты","cs":"Návštěvy"},
  'visitor.nav.profile': {"en":"Profile","ru":"Профиль","cs":"Profil"},
  'visitor.backToLogin': {"en":"Back to sign in","ru":"Вернуться ко входу","cs":"Zpět na přihlášení"},
  'visitor.login.title': {"en":"Sign in to your account","ru":"Вход в личный кабинет","cs":"Přihlášení do účtu"},
  'visitor.login.subtitle': {"en":"All your salon visits in one place: upcoming, past and cancelled.","ru":"Все ваши визиты в салоны в одном месте: будущие, прошедшие и отменённые.","cs":"Všechny vaše návštěvy salonů na jednom místě: nadcházející, minulé i zrušené."},
  'visitor.login.reauthTitle': {"en":"Sign in again","ru":"Войдите ещё раз","cs":"Přihlaste se znovu"},
  'visitor.login.reauthText': {"en":"For your security, this change needs a fresh sign-in. After signing in we'll bring you back.","ru":"Для безопасности это действие требует свежего входа. После входа вы вернётесь обратно.","cs":"Kvůli bezpečnosti tato změna vyžaduje nové přihlášení. Po přihlášení se vrátíte zpět."},
  'visitor.login.submit': {"en":"Sign in","ru":"Войти","cs":"Přihlásit se"},
  'visitor.login.failed': {"en":"Could not sign in. Please try again.","ru":"Не удалось войти. Попробуйте ещё раз.","cs":"Přihlášení se nezdařilo. Zkuste to znovu."},
  'visitor.login.createAccount': {"en":"Create an account","ru":"Создать аккаунт","cs":"Vytvořit účet"},
  'visitor.login.forgot': {"en":"Forgot your password?","ru":"Забыли пароль?","cs":"Zapomněli jste heslo?"},
  'visitor.login.notCrm': {"en":"Do you run a salon?","ru":"Вы владелец или мастер салона?","cs":"Provozujete salon?"},
  'visitor.login.crmLink': {"en":"Sign in to the Xtrix CRM","ru":"Вход в CRM Xtrix","cs":"Přihlášení do Xtrix CRM"},
  'visitor.request.failed': {"en":"Something went wrong. Please try again.","ru":"Что-то пошло не так. Попробуйте ещё раз.","cs":"Něco se nepovedlo. Zkuste to znovu."},
  'visitor.request.sentTitle': {"en":"Check your inbox","ru":"Проверьте почту","cs":"Zkontrolujte e-mail"},
  'visitor.request.sentText': {"en":"If {email} can be used, we've sent a link there. Open it to continue.","ru":"Если адрес {email} подходит, мы отправили на него ссылку. Откройте её, чтобы продолжить.","cs":"Pokud lze adresu {email} použít, poslali jsme na ni odkaz. Otevřete ho a pokračujte."},
  'visitor.request.sentHint': {"en":"The email may take a few minutes. Check your spam folder too.","ru":"Письмо может идти несколько минут. Проверьте и папку «Спам».","cs":"E-mail může dorazit až za pár minut. Podívejte se i do spamu."},
  'visitor.request.again': {"en":"Use a different email","ru":"Указать другой адрес","cs":"Použít jiný e-mail"},
  'visitor.signup.title': {"en":"Create your account","ru":"Создайте аккаунт","cs":"Vytvořte si účet"},
  'visitor.signup.subtitle': {"en":"Enter your email and we'll send you a link to set a password.","ru":"Укажите почту — мы пришлём ссылку, чтобы задать пароль.","cs":"Zadejte e-mail a pošleme vám odkaz pro nastavení hesla."},
  'visitor.signup.submit': {"en":"Send the link","ru":"Отправить ссылку","cs":"Poslat odkaz"},
  'visitor.forgot.title': {"en":"Reset your password","ru":"Восстановление пароля","cs":"Obnovení hesla"},
  'visitor.forgot.subtitle': {"en":"Enter the email of your account and we'll send you a link to set a new password.","ru":"Укажите почту аккаунта — мы пришлём ссылку для нового пароля.","cs":"Zadejte e-mail účtu a pošleme vám odkaz pro nové heslo."},
  'visitor.forgot.submit': {"en":"Send the link","ru":"Отправить ссылку","cs":"Poslat odkaz"},
  'visitor.link.invalidTitle': {"en":"The link is no longer valid","ru":"Ссылка больше не действует","cs":"Odkaz už neplatí"},
  'visitor.link.invalidText': {"en":"The link has expired or has already been used. Request a new one.","ru":"Срок действия ссылки истёк или она уже использована. Запросите новую.","cs":"Platnost odkazu vypršela nebo už byl použit. Vyžádejte si nový."},
  'visitor.link.requestNew': {"en":"Request a new link","ru":"Запросить новую ссылку","cs":"Vyžádat nový odkaz"},
  'visitor.password.new': {"en":"New password","ru":"Новый пароль","cs":"Nové heslo"},
  'visitor.password.repeat': {"en":"Repeat the password","ru":"Повторите пароль","cs":"Zopakujte heslo"},
  'visitor.register.title': {"en":"Set your password","ru":"Задайте пароль","cs":"Nastavte si heslo"},
  'visitor.register.subtitle': {"en":"One last step: choose a password for your account.","ru":"Последний шаг: придумайте пароль для аккаунта.","cs":"Poslední krok: zvolte si heslo k účtu."},
  'visitor.register.submit': {"en":"Create the account","ru":"Создать аккаунт","cs":"Vytvořit účet"},
  'visitor.register.conflict': {"en":"An account can't be created from this link.","ru":"По этой ссылке нельзя создать аккаунт.","cs":"Z tohoto odkazu nelze vytvořit účet."},
  'visitor.register.conflictTitle': {"en":"Account not created","ru":"Аккаунт не создан","cs":"Účet nebyl vytvořen"},
  'visitor.reset.title': {"en":"Choose a new password","ru":"Новый пароль","cs":"Zvolte nové heslo"},
  'visitor.reset.subtitle': {"en":"Enter a new password for your account.","ru":"Введите новый пароль для аккаунта.","cs":"Zadejte nové heslo k účtu."},
  'visitor.reset.submit': {"en":"Save the password","ru":"Сохранить пароль","cs":"Uložit heslo"},
  'visitor.reset.doneTitle': {"en":"Password changed","ru":"Пароль изменён","cs":"Heslo bylo změněno"},
  'visitor.reset.doneText': {"en":"You can now sign in with the new password.","ru":"Теперь можно войти с новым паролем.","cs":"Nyní se můžete přihlásit novým heslem."},
  'visitor.google.title': {"en":"Sign in with Google","ru":"Вход через Google","cs":"Přihlášení přes Google"},
  'visitor.google.link': {"en":"Connect Google","ru":"Подключить Google","cs":"Propojit Google"},
  'visitor.google.failed': {"en":"Google sign-in failed. Please try again.","ru":"Не удалось войти через Google. Попробуйте ещё раз.","cs":"Přihlášení přes Google se nezdařilo. Zkuste to znovu."},
  'visitor.google.linkHint': {"en":"If you already have an account with this email, sign in with your password and connect Google in your profile.","ru":"Если у вас уже есть аккаунт с этой почтой, войдите по паролю и подключите Google в профиле.","cs":"Pokud už máte účet s tímto e-mailem, přihlaste se heslem a propojte Google v profilu."},
  'visitor.price.onRequest': {"en":"Price on request","ru":"Цена по запросу","cs":"Cena na dotaz"},
  'visitor.visit.noService': {"en":"Visit","ru":"Визит","cs":"Návštěva"},
  'visitor.time.salonZone': {"en":"salon time, {zone}","ru":"время салона, {zone}","cs":"čas salonu, {zone}"},
  'visitor.feed.title': {"en":"My visits","ru":"Мои визиты","cs":"Moje návštěvy"},
  'visitor.feed.subtitle': {"en":"Bookings from every salon you visit, in one list.","ru":"Записи во все ваши салоны в одном списке.","cs":"Rezervace ze všech vašich salonů v jednom seznamu."},
  'visitor.feed.upcoming': {"en":"Upcoming","ru":"Предстоящие","cs":"Nadcházející"},
  'visitor.feed.past': {"en":"Past","ru":"Прошедшие","cs":"Minulé"},
  'visitor.feed.cancelled': {"en":"Cancelled","ru":"Отменённые","cs":"Zrušené"},
  'visitor.feed.all': {"en":"All","ru":"Все","cs":"Vše"},
  'visitor.feed.salon': {"en":"Salon","ru":"Салон","cs":"Salon"},
  'visitor.feed.allSalons': {"en":"All salons","ru":"Все салоны","cs":"Všechny salony"},
  'visitor.feed.more': {"en":"Show more","ru":"Показать ещё","cs":"Zobrazit další"},
  'visitor.feed.cardFailed': {"en":"This visit can't be shown right now.","ru":"Этот визит сейчас не удаётся показать.","cs":"Tuto návštěvu teď nelze zobrazit."},
  'visitor.feed.emptyCategory': {"en":"No visits here.","ru":"Здесь пока нет визитов.","cs":"Zatím tu nejsou žádné návštěvy."},
  'visitor.feed.emptyTitle': {"en":"No visits yet","ru":"Пока нет визитов","cs":"Zatím žádné návštěvy"},
  'visitor.feed.emptyText': {"en":"Your visits appear here once they are linked to your account. There are two ways:","ru":"Визиты появятся здесь, когда будут привязаны к вашему аккаунту. Есть два способа:","cs":"Návštěvy se tu objeví, jakmile budou propojené s vaším účtem. Jsou dva způsoby:"},
  'visitor.feed.howBooking': {"en":"Book online","ru":"Онлайн-запись","cs":"Online rezervace"},
  'visitor.feed.howBookingText': {"en":"After booking in a salon, choose \"Save to my account\" on the confirmation or in the link from the email.","ru":"После записи в салон нажмите «Сохранить в мой кабинет» на экране подтверждения или по ссылке из письма.","cs":"Po rezervaci v salonu zvolte „Uložit do mého účtu“ na potvrzení nebo v odkazu z e-mailu."},
  'visitor.feed.howInvite': {"en":"Invitation from the salon","ru":"Приглашение от салона","cs":"Pozvánka od salonu"},
  'visitor.feed.howInviteText': {"en":"Your salon can send you a link that adds your visits with them. Open it while signed in.","ru":"Салон может прислать ссылку, которая добавит ваши визиты в нём. Откройте её, войдя в кабинет.","cs":"Salon vám může poslat odkaz, který přidá vaše návštěvy u něj. Otevřete ho po přihlášení."},
  'visitor.visit.title': {"en":"Visit","ru":"Визит","cs":"Návštěva"},
  'visitor.visit.back': {"en":"All visits","ru":"Все визиты","cs":"Všechny návštěvy"},
  'visitor.visit.gone': {"en":"This visit is no longer available. It may have been removed or moved to another account.","ru":"Этот визит больше недоступен. Возможно, он удалён или привязан к другому аккаунту.","cs":"Tato návštěva už není dostupná. Mohla být odstraněna nebo přiřazena k jinému účtu."},
  'visitor.visit.address': {"en":"Address","ru":"Адрес","cs":"Adresa"},
  'visitor.visit.phone': {"en":"Phone","ru":"Телефон","cs":"Telefon"},
  'visitor.visit.services': {"en":"Services","ru":"Процедуры","cs":"Služby"},
  'visitor.visit.price': {"en":"Price of the visit","ru":"Стоимость визита","cs":"Cena návštěvy"},
  'visitor.visit.confirmedAt': {"en":"Confirmed {when}","ru":"Подтверждено {when}","cs":"Potvrzeno {when}"},
  'visitor.time.yourZone': {"en":"your time zone is {zone}","ru":"ваш часовой пояс {zone}","cs":"vaše časové pásmo je {zone}"},
  'visitor.action.title': {"en":"Manage the visit","ru":"Управление визитом","cs":"Správa návštěvy"},
  'visitor.action.confirm': {"en":"Confirm the visit","ru":"Подтвердить визит","cs":"Potvrdit návštěvu"},
  'visitor.action.cancel': {"en":"Cancel the visit","ru":"Отменить визит","cs":"Zrušit návštěvu"},
  'visitor.action.reschedule': {"en":"Change the time","ru":"Перенести","cs":"Změnit čas"},
  'visitor.action.confirmDone': {"en":"The visit is confirmed.","ru":"Визит подтверждён.","cs":"Návštěva je potvrzena."},
  'visitor.action.cancelDone': {"en":"The visit is cancelled.","ru":"Визит отменён.","cs":"Návštěva je zrušena."},
  'visitor.action.rescheduleDone': {"en":"The visit has a new time.","ru":"Визит перенесён.","cs":"Návštěva má nový čas."},
  'visitor.action.failed': {"en":"The change didn't go through. Please try again.","ru":"Изменение не прошло. Попробуйте ещё раз.","cs":"Změna se nepovedla. Zkuste to znovu."},
  'visitor.action.slotTaken': {"en":"That time is already taken. Please choose another one.","ru":"Это время уже занято. Выберите другое.","cs":"Tento čas je už obsazený. Vyberte prosím jiný."},
  'visitor.action.loadFailed': {"en":"We couldn't check what can be changed right now. The visit details above are still current.","ru":"Сейчас не удалось проверить, что можно изменить. Данные визита выше актуальны.","cs":"Teď se nepodařilo ověřit, co lze změnit. Údaje o návštěvě výše jsou aktuální."},
  'visitor.action.cancelTitle': {"en":"Cancel the visit?","ru":"Отменить визит?","cs":"Zrušit návštěvu?"},
  'visitor.action.cancelText': {"en":"The salon will be told right away. To come after all, you would need to book again.","ru":"Салон сразу узнает об отмене. Чтобы всё-таки прийти, нужно будет записаться заново.","cs":"Salon se to hned dozví. Pokud byste přece jen chtěli přijít, bude potřeba se objednat znovu."},
  'visitor.action.keep': {"en":"Keep the visit","ru":"Оставить визит","cs":"Ponechat návštěvu"},
  'visitor.action.rescheduleTitle': {"en":"New time","ru":"Новое время","cs":"Nový čas"},
  'visitor.action.rescheduleText': {"en":"Choose the day and time in the salon's time zone ({zone}). The salon checks that the time is free.","ru":"Выберите день и время по часовому поясу салона ({zone}). Салон проверит, свободно ли это время.","cs":"Vyberte den a čas v časovém pásmu salonu ({zone}). Salon ověří, zda je čas volný."},
  'visitor.action.day': {"en":"Day","ru":"День","cs":"Den"},
  'visitor.action.time': {"en":"Time","ru":"Время","cs":"Čas"},
  'visitor.action.priceKept': {"en":"The price stays as it is.","ru":"Стоимость не изменится.","cs":"Cena zůstane stejná."},
  'visitor.action.rescheduleSubmit': {"en":"Move the visit","ru":"Перенести визит","cs":"Přesunout návštěvu"},
  'visitor.reason.unavailableSalon': {"en":"This salon doesn't take changes online. Please contact them directly.","ru":"Этот салон не принимает изменения онлайн. Свяжитесь с ним напрямую.","cs":"Tento salon nepřijímá změny online. Kontaktujte ho prosím přímo."},
  'visitor.reason.tooLate': {"en":"It's too late to change this visit online. Please contact the salon.","ru":"Изменить этот визит онлайн уже поздно. Свяжитесь с салоном.","cs":"Na online změnu této návštěvy je už pozdě. Kontaktujte prosím salon."},
  'visitor.reason.completed': {"en":"The visit is already over.","ru":"Визит уже завершён.","cs":"Návštěva už proběhla."},
  'visitor.reason.inProgress': {"en":"The visit has already started.","ru":"Визит уже начался.","cs":"Návštěva už začala."},
  'visitor.reason.cancelled': {"en":"The visit is cancelled.","ru":"Визит отменён.","cs":"Návštěva je zrušena."},
  'visitor.reason.unavailable': {"en":"Online changes aren't possible for this visit. Please contact the salon.","ru":"Онлайн-изменения для этого визита недоступны. Свяжитесь с салоном.","cs":"Online změny u této návštěvy nejsou možné. Kontaktujte prosím salon."},
  'visitor.save.title': {"en":"Save to my account","ru":"Сохранить в мой кабинет","cs":"Uložit do mého účtu"},
  'visitor.save.text': {"en":"Keep this visit with all your others. You'll sign in or create a free account first.","ru":"Храните этот визит вместе с остальными. Сначала нужно войти или создать бесплатный аккаунт.","cs":"Mějte tuto návštěvu u ostatních. Nejdřív se přihlásíte nebo si vytvoříte bezplatný účet."},
  'visitor.save.textSignedIn': {"en":"Add this visit to the visits in your account.","ru":"Добавьте этот визит к остальным в вашем кабинете.","cs":"Přidejte tuto návštěvu k ostatním ve svém účtu."},
  'visitor.save.action': {"en":"Save","ru":"Сохранить","cs":"Uložit"},
  'visitor.claim.bookingTitle': {"en":"Save the booking to your account","ru":"Сохранение записи в кабинет","cs":"Uložení rezervace do účtu"},
  'visitor.claim.bookingText': {"en":"The booking will appear among your visits and you can manage it from there.","ru":"Запись появится среди ваших визитов, и ею можно будет управлять оттуда.","cs":"Rezervace se objeví mezi vašimi návštěvami a budete ji moci spravovat odtud."},
  'visitor.claim.inviteTitle': {"en":"Invitation from the salon","ru":"Приглашение от салона","cs":"Pozvánka od salonu"},
  'visitor.claim.inviteText': {"en":"The salon invites you to see your visits with them in your account.","ru":"Салон приглашает вас видеть ваши визиты в нём в личном кабинете.","cs":"Salon vás zve, abyste viděli své návštěvy u něj ve svém účtu."},
  'visitor.claim.signInFirst': {"en":"Sign in or create an account to continue.","ru":"Чтобы продолжить, войдите или создайте аккаунт.","cs":"Pro pokračování se přihlaste nebo si vytvořte účet."},
  'visitor.claim.waits': {"en":"We'll remember this link on this device for a day, so you can finish signing up first.","ru":"Мы запомним эту ссылку на этом устройстве на сутки, чтобы вы успели завершить регистрацию.","cs":"Tento odkaz si na tomto zařízení zapamatujeme na den, abyste mohli nejdřív dokončit registraci."},
  'visitor.claim.saving': {"en":"Saving to your account…","ru":"Сохраняем в кабинет…","cs":"Ukládáme do účtu…"},
  'visitor.claim.savedBooking': {"en":"The booking is saved to your account.","ru":"Запись сохранена в вашем кабинете.","cs":"Rezervace je uložena ve vašem účtu."},
  'visitor.claim.savedInvite': {"en":"Your visits with the salon are now in your account.","ru":"Ваши визиты в салоне теперь в кабинете.","cs":"Vaše návštěvy v salonu jsou teď ve vašem účtu."},
  'visitor.claim.invalid': {"en":"The link is no longer valid. Ask the salon for a new one, or open the latest link from your email.","ru":"Ссылка больше не действует. Попросите у салона новую или откройте последнюю ссылку из письма.","cs":"Odkaz už neplatí. Požádejte salon o nový nebo otevřete nejnovější odkaz z e-mailu."},
  'visitor.claim.failed': {"en":"The visit couldn't be saved. Please try again.","ru":"Не удалось сохранить визит. Попробуйте ещё раз.","cs":"Návštěvu se nepodařilo uložit. Zkuste to znovu."},
  'visitor.claim.noLinkTitle': {"en":"No link to save","ru":"Нет ссылки для сохранения","cs":"Žádný odkaz k uložení"},
  'visitor.claim.noLinkText': {"en":"Open the booking link from your email or the salon's invitation to save visits to your account.","ru":"Откройте ссылку на запись из письма или приглашение салона, чтобы сохранить визиты в кабинет.","cs":"Pro uložení návštěv otevřete odkaz na rezervaci z e-mailu nebo pozvánku salonu."},
  'visitor.claim.toFeed': {"en":"Go to my visits","ru":"Перейти к моим визитам","cs":"Přejít na moje návštěvy"},
  'visitor.profile.title': {"en":"Profile","ru":"Профиль","cs":"Profil"},
  'visitor.profile.account': {"en":"Account","ru":"Аккаунт","cs":"Účet"},
  'visitor.profile.emailVerified': {"en":"Email verified","ru":"Почта подтверждена","cs":"E-mail ověřen"},
  'visitor.profile.since': {"en":"Account since","ru":"Аккаунт создан","cs":"Účet od"},
  'visitor.profile.password': {"en":"Password","ru":"Пароль","cs":"Heslo"},
  'visitor.profile.passwordSet': {"en":"Set","ru":"Задан","cs":"Nastaveno"},
  'visitor.profile.passwordNone': {"en":"Not set","ru":"Не задан","cs":"Nenastaveno"},
  'visitor.profile.googleOn': {"en":"Connected","ru":"Подключён","cs":"Propojeno"},
  'visitor.profile.googleOff': {"en":"Not connected","ru":"Не подключён","cs":"Nepropojeno"},
  'visitor.email.title': {"en":"Change email","ru":"Смена почты","cs":"Změna e-mailu"},
  'visitor.email.text': {"en":"We'll send a link to the new address. The change takes effect once you open it.","ru":"Мы отправим ссылку на новый адрес. Почта сменится, когда вы её откроете.","cs":"Na novou adresu pošleme odkaz. Změna platí po jeho otevření."},
  'visitor.email.new': {"en":"New email","ru":"Новая почта","cs":"Nový e-mail"},
  'visitor.email.submit': {"en":"Send the link","ru":"Отправить ссылку","cs":"Poslat odkaz"},
  'visitor.email.same': {"en":"This is already your email.","ru":"Это и так ваша почта.","cs":"Tohle už je váš e-mail."},
  'visitor.email.sent': {"en":"We've sent a link to {email}. Open it to finish the change.","ru":"Мы отправили ссылку на {email}. Откройте её, чтобы завершить смену.","cs":"Na {email} jsme poslali odkaz. Otevřete ho a změnu dokončete."},
  'visitor.email.confirmTitle': {"en":"Confirm the new email","ru":"Подтвердите новую почту","cs":"Potvrďte nový e-mail"},
  'visitor.email.confirmText': {"en":"Your account will use the new address for signing in and for emails.","ru":"Аккаунт будет использовать новый адрес для входа и писем.","cs":"Účet bude nový e-mail používat pro přihlášení i zprávy."},
  'visitor.email.confirm': {"en":"Confirm","ru":"Подтвердить","cs":"Potvrdit"},
  'visitor.email.doneTitle': {"en":"Email changed","ru":"Почта изменена","cs":"E-mail byl změněn"},
  'visitor.email.doneText': {"en":"Use the new address the next time you sign in.","ru":"При следующем входе используйте новый адрес.","cs":"Při dalším přihlášení použijte novou adresu."},
  'visitor.email.invalid': {"en":"The link has expired or has already been used. Request the change again in your profile.","ru":"Ссылка устарела или уже использована. Запросите смену почты ещё раз в профиле.","cs":"Odkaz vypršel nebo už byl použit. Požádejte o změnu znovu v profilu."},
  'visitor.methods.title': {"en":"Sign-in methods","ru":"Способы входа","cs":"Způsoby přihlášení"},
  'visitor.methods.passwordText': {"en":"We'll email you a link to choose a new password.","ru":"Мы пришлём на почту ссылку для нового пароля.","cs":"Pošleme vám e-mailem odkaz pro nové heslo."},
  'visitor.methods.noPasswordText': {"en":"Add a password to sign in without Google too.","ru":"Задайте пароль, чтобы входить и без Google.","cs":"Nastavte si heslo, abyste se mohli přihlásit i bez Googlu."},
  'visitor.methods.changePassword': {"en":"Change password","ru":"Сменить пароль","cs":"Změnit heslo"},
  'visitor.methods.setPassword': {"en":"Set a password","ru":"Задать пароль","cs":"Nastavit heslo"},
  'visitor.methods.googleText': {"en":"Sign in with your Google account instead of a password.","ru":"Входите через аккаунт Google вместо пароля.","cs":"Přihlašujte se účtem Google místo hesla."},
  'visitor.methods.googleAgain': {"en":"You're signed in again. Now connect Google.","ru":"Вы снова вошли. Теперь подключите Google.","cs":"Jste znovu přihlášeni. Nyní propojte Google."},
  'visitor.methods.googleLinked': {"en":"Google is connected.","ru":"Google подключён.","cs":"Google je propojen."},
  'visitor.sessions.title': {"en":"Signing out","ru":"Выход","cs":"Odhlášení"},
  'visitor.sessions.signOut': {"en":"Sign out","ru":"Выйти","cs":"Odhlásit se"},
  'visitor.sessions.everywhere': {"en":"Sign out everywhere","ru":"Выйти на всех устройствах","cs":"Odhlásit všude"},
  'visitor.sessions.everywhereTitle': {"en":"Sign out on all devices?","ru":"Выйти на всех устройствах?","cs":"Odhlásit na všech zařízeních?"},
  'visitor.sessions.everywhereText': {"en":"Every device signed in to this account will be signed out, this one included.","ru":"Аккаунт выйдет на всех устройствах, включая это.","cs":"Účet se odhlásí na všech zařízeních, včetně tohoto."},
  'landing.nav.clientCabinet': {"en":"Client account","ru":"Кабинет клиента","cs":"Účet klienta"},
  'visits.noShow': {"en": "No-show", "ru": "Неявка", "cs": "Nedostavení"},
  'visits.lateCancel': {"en": "Late cancellation", "ru": "Поздняя отмена", "cs": "Pozdní zrušení"},
  'calendar.attendanceTitle': {"en": "Attendance", "ru": "Явка", "cs": "Docházka"},
  'calendar.markNoShow': {"en": "Client didn't come", "ru": "Клиент не пришёл", "cs": "Klient nepřišel"},
  'calendar.undoNoShow': {"en": "Undo no-show", "ru": "Снять неявку", "cs": "Zrušit nedostavení"},
  'calendar.markLateCancel': {"en": "Count as late cancellation", "ru": "Считать поздней отменой", "cs": "Počítat jako pozdní zrušení"},
  'calendar.clearLateCancel': {"en": "Not a late cancellation", "ru": "Не считать поздней отменой", "cs": "Nepočítat jako pozdní zrušení"},
  'calendar.noShowHint': {"en": "You can mark a no-show once the visit has started.", "ru": "Неявку можно отметить после начала визита.", "cs": "Nedostavení lze označit po začátku návštěvy."},
  'calendar.attendanceError': {"en": "Couldn't save the attendance mark", "ru": "Не удалось сохранить отметку", "cs": "Značku docházky se nepodařilo uložit"},
  'clientWorkspace.noShows': {"en": "No-shows", "ru": "Неявки", "cs": "Nedostavení"},
  'clientWorkspace.lateCancels': {"en": "Late cancellations", "ru": "Поздние отмены", "cs": "Pozdní zrušení"},
  'clientWorkspace.onlineBlocked': {"en": "Online booking is blocked for this client", "ru": "Онлайн-запись для клиента закрыта", "cs": "Online rezervace je pro klienta zablokovaná"},
  'clientWorkspace.onlineAllowed': {"en": "Online booking is allowed", "ru": "Онлайн-запись разрешена", "cs": "Online rezervace je povolená"},
  'clientWorkspace.blockOnline': {"en": "Block online booking", "ru": "Закрыть онлайн-запись", "cs": "Zablokovat online rezervaci"},
  'clientWorkspace.unblockOnline': {"en": "Allow online booking", "ru": "Открыть онлайн-запись", "cs": "Povolit online rezervaci"},
  'clientWorkspace.ruleReached': {"en": "The salon's no-show limit is reached", "ru": "Достигнут лимит неявок салона", "cs": "Je dosažen limit nedostavení salonu"},
  'clientWorkspace.attendance': {"en": "Attendance", "ru": "Явка", "cs": "Docházka"},
  'clientWorkspace.blockError': {"en": "Couldn't change online booking for this client", "ru": "Не удалось изменить онлайн-запись клиента", "cs": "Online rezervaci klienta se nepodařilo změnit"},
  'clients.attendanceFilter': {"en": "Attendance", "ru": "Явка", "cs": "Docházka"},
  'clients.attendanceAll': {"en": "All clients", "ru": "Все клиенты", "cs": "Všichni klienti"},
  'clients.attendanceNoShow': {"en": "With no-shows", "ru": "С неявками", "cs": "S nedostavením"},
  'clients.attendanceLateCancel': {"en": "With late cancellations", "ru": "С поздними отменами", "cs": "S pozdním zrušením"},
  'clients.attendanceBlocked': {"en": "Online booking blocked", "ru": "Онлайн-запись закрыта", "cs": "Online rezervace zablokovaná"},
  'clients.noShowBadge': {"en": "No-shows: {count}", "ru": "Неявки: {count}", "cs": "Nedostavení: {count}"},
  'noShowRule.title': {"en": "No-shows and late cancellations", "ru": "Неявки и поздние отмены", "cs": "Nedostavení a pozdní zrušení"},
  'noShowRule.hint': {"en": "Staff mark no-shows on the visit. Here you choose what counts as a late cancellation and what happens after repeated no-shows.", "ru": "Неявку отмечают в визите. Здесь можно указать, какая отмена считается поздней и что делать при повторных неявках.", "cs": "Nedostavení se označuje u návštěvy. Zde nastavíte, co je pozdní zrušení a co se stane při opakovaném nedostavení."},
  'noShowRule.window': {"en": "Late cancellation, hours before", "ru": "Поздняя отмена, часов до визита", "cs": "Pozdní zrušení, hodin předem"},
  'noShowRule.windowHint': {"en": "A cancellation closer to the start counts as late. 0 turns it off.", "ru": "Отмена ближе к началу считается поздней. 0 — не учитывать.", "cs": "Zrušení blíže začátku je pozdní. 0 = nesledovat."},
  'noShowRule.enabled': {"en": "Repeated no-shows", "ru": "Повторные неявки", "cs": "Opakované nedostavení"},
  'noShowRule.off': {"en": "Do nothing", "ru": "Ничего не делать", "cs": "Nic nedělat"},
  'noShowRule.on': {"en": "Apply the rule", "ru": "Применять правило", "cs": "Použít pravidlo"},
  'noShowRule.threshold': {"en": "No-shows", "ru": "Неявок", "cs": "Počet nedostavení"},
  'noShowRule.period': {"en": "Within months", "ru": "За месяцев", "cs": "Během měsíců"},
  'noShowRule.tag': {"en": "Tag for the client", "ru": "Метка клиенту", "cs": "Štítek pro klienta"},
  'noShowRule.block': {"en": "Online booking", "ru": "Онлайн-запись", "cs": "Online rezervace"},
  'noShowRule.blockNo': {"en": "Keep allowed", "ru": "Оставить открытой", "cs": "Ponechat povolenou"},
  'noShowRule.blockYes': {"en": "Block for this client", "ru": "Закрыть для клиента", "cs": "Zablokovat pro klienta"},
  'noShowRule.summary': {"en": "After {n} no-shows within {m} months the client gets the tag «{tag}».", "ru": "После {n} неявок за {m} мес. клиент получает метку «{tag}».", "cs": "Po {n} nedostaveních během {m} měsíců dostane klient štítek „{tag}“."},
  'noShowRule.save': {"en": "Save", "ru": "Сохранить", "cs": "Uložit"},
  'noShowRule.saved': {"en": "Saved", "ru": "Сохранено", "cs": "Uloženo"},
  'noShowRule.rangeError': {"en": "Check the numbers: hours 0-336, no-shows 1-50, months 1-36, and a tag up to 40 characters.", "ru": "Проверьте числа: часы 0–336, неявки 1–50, месяцы 1–36 и метка до 40 символов.", "cs": "Zkontrolujte čísla: hodiny 0–336, nedostavení 1–50, měsíce 1–36 a štítek do 40 znaků."},
  'visitForm.noShowWarning': {"en": "This client has {count} no-shows. Check the client card before booking.", "ru": "У клиента неявок: {count}. Проверьте карточку перед записью.", "cs": "Klient má nedostavení: {count}. Před objednáním zkontrolujte kartu."},
  'visitForm.onlineBlockedWarning': {"en": "Online booking is blocked for this client because of no-shows.", "ru": "Онлайн-запись для клиента закрыта из-за неявок.", "cs": "Online rezervace je pro klienta kvůli nedostavení zablokovaná."},
  'analytics.attendanceTitle': {"en": "No-shows", "ru": "Неявки", "cs": "Nedostavení"},
  'analytics.noShowCount': {"en": "No-shows", "ru": "Неявки", "cs": "Nedostavení"},
  'analytics.lateCancelCount': {"en": "Late cancellations", "ru": "Поздние отмены", "cs": "Pozdní zrušení"},
  'analytics.noShowRate': {"en": "No-show rate", "ru": "Доля неявок", "cs": "Podíl nedostavení"},
  'analytics.noShowRateHint': {"en": "Out of completed visits plus no-shows", "ru": "От проведённых визитов и неявок", "cs": "Z dokončených návštěv a nedostavení"},
  'analytics.attendanceBySpecialist': {"en": "By specialist", "ru": "По специалистам", "cs": "Podle specialisty"},
  'analytics.attendanceEmpty': {"en": "No no-shows or late cancellations yet", "ru": "Неявок и поздних отмен пока нет", "cs": "Zatím žádná nedostavení ani pozdní zrušení"},
  'analytics.specialist': {"en": "Specialist", "ru": "Специалист", "cs": "Specialista"},
  'audit.action.visitNoShow': {"en": "Visit marked as no-show", "ru": "Отмечена неявка", "cs": "Označeno nedostavení"},
  'audit.action.visitNoShowReverted': {"en": "No-show undone", "ru": "Неявка снята", "cs": "Nedostavení zrušeno"},
  'audit.action.clientNoShowRule': {"en": "No-show rule applied", "ru": "Сработало правило неявок", "cs": "Uplatněno pravidlo nedostavení"},
  'audit.action.clientBookingBlocked': {"en": "Online booking blocked", "ru": "Онлайн-запись закрыта", "cs": "Online rezervace zablokována"},
  'audit.action.clientBookingUnblocked': {"en": "Online booking allowed again", "ru": "Онлайн-запись снова открыта", "cs": "Online rezervace znovu povolena"},
  'bookingManage.status.no_show': {"en": "Missed", "ru": "Пропущен", "cs": "Zmeškáno"},
  'audit.field.lateCancel': {"en": "Late cancellation", "ru": "Поздняя отмена", "cs": "Pozdní zrušení"},
  'audit.field.noShowCount': {"en": "No-shows", "ru": "Неявок", "cs": "Počet nedostavení"},
  'audit.field.tagAdded': {"en": "Tag added", "ru": "Метка добавлена", "cs": "Štítek přidán"},
  'audit.field.onlineBookingBlocked': {"en": "Online booking blocked", "ru": "Онлайн-запись закрыта", "cs": "Online rezervace zablokována"},
  'contacts.phones': {"en":"Phones","ru":"Телефоны","cs":"Telefony"},
  'contacts.emails': {"en":"Emails","ru":"Email-адреса","cs":"E-maily"},
  'contacts.addPhone': {"en":"+ Another number","ru":"+ Ещё номер","cs":"+ Další číslo"},
  'contacts.addEmail': {"en":"+ Another email","ru":"+ Ещё email","cs":"+ Další e-mail"},
  'contacts.phoneN': {"en":"Phone {n}","ru":"Телефон {n}","cs":"Telefon {n}"},
  'contacts.emailN': {"en":"Email {n}","ru":"Email {n}","cs":"E-mail {n}"},
  'contacts.label': {"en":"Label, e.g. work or mum","ru":"Подпись, например «рабочий» или «мама»","cs":"Popisek, např. práce nebo máma"},
  'contacts.primary': {"en":"Primary","ru":"Основной","cs":"Hlavní"},
  'contacts.notify': {"en":"Send messages here","ru":"Отправлять сообщения сюда","cs":"Posílat sem zprávy"},
  'contacts.remove': {"en":"Remove","ru":"Удалить","cs":"Odebrat"},
  'contacts.maxPhones': {"en":"Up to 5 numbers per client","ru":"Не больше 5 номеров у клиента","cs":"Nejvýše 5 čísel na klienta"},
  'contacts.maxEmails': {"en":"Up to 3 emails per client","ru":"Не больше 3 email у клиента","cs":"Nejvýše 3 e-maily na klienta"},
  'contacts.duplicate': {"en":"This contact is already in the list","ru":"Этот контакт уже есть в списке","cs":"Tento kontakt už v seznamu je"},
  'clientForm.createShared': {"en":"Create anyway: they share this contact","ru":"Всё равно создать: контакт общий","cs":"Přesto vytvořit: kontakt sdílejí"},
  'validation.code.too_many_phones': {"en":"A client can have at most 5 phone numbers","ru":"У клиента может быть не больше 5 номеров","cs":"Klient může mít nejvýše 5 telefonních čísel"},
  'validation.code.too_many_emails': {"en":"A client can have at most 3 emails","ru":"У клиента может быть не больше 3 email","cs":"Klient může mít nejvýše 3 e-maily"},
  'validation.code.duplicate_contact': {"en":"The same contact is listed twice","ru":"Один и тот же контакт указан дважды","cs":"Stejný kontakt je uveden dvakrát"},
  'validation.code.multiple_primary': {"en":"Only one phone and one email can be primary","ru":"Основным может быть только один телефон и один email","cs":"Hlavní může být jen jeden telefon a jeden e-mail"},
  'validation.code.contacts_mismatch': {"en":"The main phone or email doesn't match the contacts list","ru":"Основной телефон или email не совпадает со списком контактов","cs":"Hlavní telefon nebo e-mail neodpovídá seznamu kontaktů"},
  "channels.title": {"en": "Salon channels", "ru": "Каналы салона", "cs": "Kanály salonu"},
  "channels.hint": {"en": "Messages to clients can leave from the salon's own mail server or phone number. An account is used only after its test message arrives; until then Xtrix sends as before.", "ru": "Сообщения клиентам могут уходить с почтового сервера или номера самого салона. Подключение начинает работать только после того, как дошло проверочное сообщение; до этого отправляет Xtrix, как раньше.", "cs": "Zprávy klientům mohou odcházet z vlastního poštovního serveru nebo čísla salonu. Připojení se použije až poté, co dorazí testovací zpráva; do té doby posílá Xtrix jako dosud."},
  "channels.choose": {"en": "Channel", "ru": "Канал", "cs": "Kanál"},
  "channels.choosePlaceholder": {"en": "Add a channel…", "ru": "Добавить канал…", "cs": "Přidat kanál…"},
  "channels.sender": {"en": "Sender", "ru": "Отправитель", "cs": "Odesílatel"},
  "channels.senderHint.email": {"en": "hello@your-salon.cz", "ru": "hello@vash-salon.cz", "cs": "hello@vas-salon.cz"},
  "channels.senderHint.sms": {"en": "+420 number or the registered sender name", "ru": "+420 номер или зарегистрированное имя отправителя", "cs": "+420 číslo nebo registrovaný název odesílatele"},
  "channels.senderHint.whatsapp": {"en": "+420 WhatsApp number in Twilio", "ru": "+420 номер WhatsApp в Twilio", "cs": "+420 číslo WhatsApp v Twilio"},
  "channels.senderHint.telegram": {"en": "@your_salon_bot", "ru": "@vash_salon_bot", "cs": "@vas_salon_bot"},
  "channels.channel.email": {"en": "Email", "ru": "Почта", "cs": "E-mail"},
  "channels.channel.sms": {"en": "SMS", "ru": "SMS", "cs": "SMS"},
  "channels.channel.whatsapp": {"en": "WhatsApp", "ru": "WhatsApp", "cs": "WhatsApp"},
  "channels.channel.telegram": {"en": "Telegram", "ru": "Telegram", "cs": "Telegram"},
  "channels.provider.smtp": {"en": "own SMTP server", "ru": "свой SMTP-сервер", "cs": "vlastní SMTP server"},
  "channels.provider.twilio": {"en": "Twilio", "ru": "Twilio", "cs": "Twilio"},
  "channels.provider.telegram_bot": {"en": "salon's bot", "ru": "бот салона", "cs": "bot salonu"},
  "channels.field.host": {"en": "SMTP server", "ru": "SMTP-сервер", "cs": "SMTP server"},
  "channels.field.port": {"en": "Port", "ru": "Порт", "cs": "Port"},
  "channels.field.username": {"en": "Login", "ru": "Логин", "cs": "Přihlašovací jméno"},
  "channels.field.password": {"en": "Password", "ru": "Пароль", "cs": "Heslo"},
  "channels.field.account_sid": {"en": "Account SID", "ru": "Account SID", "cs": "Account SID"},
  "channels.field.auth_token": {"en": "Auth token", "ru": "Auth token", "cs": "Auth token"},
  "channels.field.bot_token": {"en": "Bot token", "ru": "Токен бота", "cs": "Token bota"},
  "channels.keysHidden": {"en": "Keys are stored encrypted and are never shown again. To change them, save the channel anew.", "ru": "Ключи хранятся зашифрованными и больше не показываются. Чтобы поменять — сохраните канал заново.", "cs": "Klíče se ukládají šifrovaně a už se nezobrazí. Chcete-li je změnit, uložte kanál znovu."},
  "channels.save": {"en": "Save", "ru": "Сохранить", "cs": "Uložit"},
  "channels.saveFailed": {"en": "Could not save the channel", "ru": "Не удалось сохранить канал", "cs": "Kanál se nepodařilo uložit"},
  "channels.remove": {"en": "Remove", "ru": "Удалить", "cs": "Odebrat"},
  "channels.removeFailed": {"en": "Could not remove the channel", "ru": "Не удалось удалить канал", "cs": "Kanál se nepodařilo odebrat"},
  "channels.status.verified": {"en": "Works", "ru": "Работает", "cs": "Funguje"},
  "channels.status.unverified": {"en": "Not checked", "ru": "Не проверен", "cs": "Neověřeno"},
  "channels.status.failed": {"en": "Error", "ru": "Ошибка", "cs": "Chyba"},
  "channels.test.button": {"en": "Send a test", "ru": "Отправить проверку", "cs": "Poslat test"},
  "channels.test.sent": {"en": "The test message went to your own email or phone. The channel is in use now.", "ru": "Проверочное сообщение ушло на вашу почту или телефон. Канал работает.", "cs": "Testovací zpráva odešla na váš e-mail nebo telefon. Kanál se teď používá."},
  "channels.test.captured": {"en": "This server keeps messages instead of sending them, so the channel stays unchecked.", "ru": "Этот сервер не отправляет сообщения, а оставляет у себя, поэтому канал остаётся непроверенным.", "cs": "Tento server zprávy neodesílá, jen je uchovává, takže kanál zůstává neověřený."},
  "channels.test.notSent": {"en": "The test message did not go out:", "ru": "Проверочное сообщение не ушло:", "cs": "Testovací zpráva neodešla:"},
  "channels.test.failed": {"en": "Could not send the test message", "ru": "Не удалось отправить проверку", "cs": "Test se nepodařilo odeslat"},
  "templates.title": {"en": "Message texts", "ru": "Тексты сообщений", "cs": "Texty zpráv"},
  "templates.hint": {"en": "Write visit messages in your own words for each language. Placeholders you can use:", "ru": "Напишите сообщения о визитах своими словами для каждого языка. Можно вставлять:", "cs": "Napište zprávy o návštěvách vlastními slovy pro každý jazyk. Můžete vložit:"},
  "templates.customized": {"en": "Salon text", "ru": "Текст салона", "cs": "Text salonu"},
  "templates.message": {"en": "Message", "ru": "Сообщение", "cs": "Zpráva"},
  "templates.language": {"en": "Language", "ru": "Язык", "cs": "Jazyk"},
  "templates.subject": {"en": "Subject", "ru": "Тема", "cs": "Předmět"},
  "templates.body": {"en": "Text", "ru": "Текст", "cs": "Text"},
  "templates.footer": {"en": "Xtrix adds a line under every message:", "ru": "Xtrix добавляет под каждым сообщением строку:", "cs": "Xtrix přidá pod každou zprávu řádek:"},
  "templates.save": {"en": "Save text", "ru": "Сохранить текст", "cs": "Uložit text"},
  "templates.saved": {"en": "Saved. New messages use this text.", "ru": "Сохранено. Новые сообщения пойдут с этим текстом.", "cs": "Uloženo. Nové zprávy použijí tento text."},
  "templates.saveFailed": {"en": "Could not save the text", "ru": "Не удалось сохранить текст", "cs": "Text se nepodařilo uložit"},
  "templates.preview": {"en": "Preview", "ru": "Предпросмотр", "cs": "Náhled"},
  "templates.previewFailed": {"en": "Could not build the preview", "ru": "Не удалось показать предпросмотр", "cs": "Náhled se nepodařilo zobrazit"},
  "templates.reset": {"en": "Back to the default", "ru": "Вернуть стандартный", "cs": "Vrátit výchozí"},
  "templates.resetFailed": {"en": "Could not bring the default back", "ru": "Не удалось вернуть стандартный текст", "cs": "Výchozí text se nepodařilo vrátit"},
  "templates.kind.booking_created": {"en": "Booking received", "ru": "Запись принята", "cs": "Rezervace přijata"},
  "templates.kind.booking_reminder": {"en": "Reminder", "ru": "Напоминание", "cs": "Připomínka"},
  "templates.kind.booking_changed": {"en": "Booking moved", "ru": "Запись перенесена", "cs": "Rezervace přesunuta"},
  "templates.kind.booking_cancelled": {"en": "Booking cancelled", "ru": "Запись отменена", "cs": "Rezervace zrušena"},
  "bookingManage.telegram.title": {"en": "Messages in Telegram", "ru": "Сообщения в Telegram", "cs": "Zprávy v Telegramu"},
  "bookingManage.telegram.text": {"en": "Open the salon's bot and press Start: reminders and changes to your booking will come there too.", "ru": "Откройте бота салона и нажмите «Старт»: напоминания и изменения записи будут приходить и туда.", "cs": "Otevřete bota salonu a stiskněte Start: připomínky a změny rezervace vám budou chodit i tam."},
  "bookingManage.telegram.action": {"en": "Open Telegram", "ru": "Открыть Telegram", "cs": "Otevřít Telegram"},
  "bookingManage.telegram.failed": {"en": "Could not open Telegram. Try again.", "ru": "Не удалось открыть Telegram. Попробуйте ещё раз.", "cs": "Telegram se nepodařilo otevřít. Zkuste to znovu."},
  "nav.inbox": {"en": "Inbox", "ru": "Входящие", "cs": "Doručené"},
  "inbox.title": {"en": "Inbox", "ru": "Входящие", "cs": "Doručené"},
  "inbox.subtitle": {"en": "What clients write to the salon's Telegram bot. Answers go out through the same bot.", "ru": "Что клиенты пишут в Telegram-бота салона. Ответы уходят через этого же бота.", "cs": "Co klienti píšou Telegram botovi salonu. Odpovědi odcházejí přes stejného bota."},
  "inbox.empty": {"en": "No messages yet.", "ru": "Сообщений пока нет.", "cs": "Zatím žádné zprávy."},
  "inbox.lead": {"en": "New contact", "ru": "Новый контакт", "cs": "Nový kontakt"},
  "inbox.pick": {"en": "Pick a conversation on the left.", "ru": "Выберите разговор слева.", "cs": "Vyberte konverzaci vlevo."},
  "inbox.answer": {"en": "Answer", "ru": "Ответ", "cs": "Odpověď"},
  "inbox.send": {"en": "Send", "ru": "Отправить", "cs": "Odeslat"},
  "inbox.notSent": {"en": "The answer did not go out:", "ru": "Ответ не ушёл:", "cs": "Odpověď neodešla:"},
  "inbox.notSentShort": {"en": "not sent", "ru": "не отправлено", "cs": "neodesláno"},
  "inbox.sendFailed": {"en": "Could not send the answer", "ru": "Не удалось отправить ответ", "cs": "Odpověď se nepodařilo odeslat"},
  "inbox.findClient": {"en": "Find the client", "ru": "Найти клиента", "cs": "Najít klienta"},
  "inbox.attachFailed": {"en": "Could not attach the conversation", "ru": "Не удалось привязать разговор", "cs": "Konverzaci se nepodařilo přiřadit"},
  "channels.provider.bulkgate": {"en": "BulkGate", "ru": "BulkGate", "cs": "BulkGate"},
  "channels.field.application_id": {"en": "Application ID", "ru": "Application ID", "cs": "Application ID"},
  "channels.field.application_token": {"en": "Application token", "ru": "Application token", "cs": "Application token"},
  "channels.reportUrl": {"en": "Address for delivery reports", "ru": "Адрес для отчётов о доставке", "cs": "Adresa pro doručenky"},
}

export default translations


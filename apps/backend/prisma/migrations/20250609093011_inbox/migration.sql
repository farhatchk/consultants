-- CreateTable
CREATE TABLE "User" (
    "id" UUID NOT NULL,
    "firstname" VARCHAR(100) NOT NULL,
    "lastname" VARCHAR(100) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "password" VARCHAR(255) NOT NULL,
    "picture" VARCHAR(255),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "lastConnected" TIMESTAMP(3),
    "disponability" BOOLEAN NOT NULL DEFAULT true,
    "type" TEXT NOT NULL DEFAULT 'physique',
    "role" TEXT NOT NULL DEFAULT 'user',
    "consultantId" UUID,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Staff" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "phonePro" TEXT NOT NULL,
    "phone" TEXT,
    "fax" TEXT,
    "address" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "ville" TEXT NOT NULL,
    "departement" TEXT,
    "postalCode" TEXT,
    "gender" TEXT,
    "userId" UUID NOT NULL,
    "managerId" UUID,
    "createdById" UUID NOT NULL,
    "roleId" UUID,
    "isEnabled" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Staff_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Client" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "denominationEntreprise" VARCHAR(255),
    "codeClient" VARCHAR(100),
    "matriculeFiscal" VARCHAR(100),
    "matriculeFiscal2" VARCHAR(100),
    "identifiantUnique" VARCHAR(100),
    "formeJuridique" VARCHAR(100),
    "capitalSocial" DOUBLE PRECISION,
    "rne" VARCHAR(100),
    "adresseSiege" VARCHAR(255),
    "adresseUsine" VARCHAR(255),
    "secteur" VARCHAR(100),
    "activite" VARCHAR(255),
    "secteurActivite" VARCHAR(255),
    "avantagesFiscaux" VARCHAR(255),
    "natureFiscale" VARCHAR(255),
    "organismeOctroi" VARCHAR(255),
    "dateOctroi" TIMESTAMP(3),
    "dateEntreeActivite" TIMESTAMP(3),
    "regimeSecuSociale" VARCHAR(255),
    "numeroSecuriteSociale" VARCHAR(100),
    "tauxCnss" DOUBLE PRECISION,
    "tauxAccidentTravail" DOUBLE PRECISION,
    "affiliationSociale" VARCHAR(255),
    "dateAffiliationSecuriteSociale" TIMESTAMP(3),
    "avantagesSociaux" VARCHAR(255),
    "natureSociale" VARCHAR(255),
    "dateDepartSociale" TIMESTAMP(3),
    "dateFinSociale" TIMESTAMP(3),
    "dateDemarrage" TIMESTAMP(3),
    "dateOctroiAutorisation" TIMESTAMP(3),
    "natureAutorisation" VARCHAR(255),
    "ficheInvestissement" VARCHAR(255),
    "dirigeantsSociaux" TEXT,
    "nomDirigeant" VARCHAR(255),
    "prenomDirigeant" VARCHAR(255),
    "fonctionDirigeant" VARCHAR(255),
    "pieceID" VARCHAR(100),
    "numeroPieceID" VARCHAR(100),
    "telDirigeant" VARCHAR(20),
    "faxDirigeant" VARCHAR(20),
    "gsmDirigeant" VARCHAR(20),
    "dateNaissance" TIMESTAMP(3),
    "dureeMandat" VARCHAR(100),
    "langueContact" VARCHAR(100),
    "contact1" VARCHAR(255),
    "fonction1" VARCHAR(255),
    "tel1" VARCHAR(20),
    "fax1" VARCHAR(20),
    "gsm1" VARCHAR(20),
    "emailInstitutionnel1" VARCHAR(255),
    "contact2" VARCHAR(255),
    "fonction2" VARCHAR(255),
    "tel2" VARCHAR(20),
    "fax2" VARCHAR(20),
    "gsm2" VARCHAR(20),
    "emailInstitutionnel2" VARCHAR(255),
    "regimeChange" VARCHAR(255),
    "nombreEtablissements" INTEGER,
    "attestation" VARCHAR(255),
    "dateDepart" TIMESTAMP(3),
    "dateFin" TIMESTAMP(3),
    "natureMission" VARCHAR(255),
    "autorisationBCT" VARCHAR(255),
    "dateConclusion" TIMESTAMP(3),
    "dateDepartAffaire" TIMESTAMP(3),
    "dateFinAffaire" TIMESTAMP(3),
    "valableAu" TIMESTAMP(3),
    "valableDu" TIMESTAMP(3),
    "renouvellement" VARCHAR(255),
    "documentsAssocies" TEXT[],
    "otherInfo" TEXT[],
    "phone" VARCHAR(20),
    "nature" VARCHAR(255),
    "userId" UUID NOT NULL,
    "collaboratorId" UUID,

    CONSTRAINT "Client_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Mission" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "type" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "cost" DOUBLE PRECISION,
    "files" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "progress" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "userId" UUID NOT NULL,
    "demandId" UUID NOT NULL,
    "clientId" UUID NOT NULL,

    CONSTRAINT "Mission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Task" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "status" TEXT NOT NULL DEFAULT 'todo',
    "startDate" TIMESTAMP(3),
    "dueDate" TIMESTAMP(3),
    "estimatedTime" TEXT,
    "importance" TEXT,
    "progress" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "files" TEXT[],
    "links" TEXT[],
    "feeEstimate" DOUBLE PRECISION,
    "billableFee" DOUBLE PRECISION,
    "costEstimate" DOUBLE PRECISION,
    "validationType" TEXT DEFAULT 'none',
    "requiresValidation" BOOLEAN NOT NULL DEFAULT false,
    "isValidated" BOOLEAN NOT NULL DEFAULT false,
    "validationDate" TIMESTAMP(3),
    "isCalendarEvent" BOOLEAN NOT NULL DEFAULT false,
    "calendarEventId" TEXT,
    "missionId" UUID,
    "creatorId" UUID NOT NULL,
    "clientId" UUID,
    "validatorId" UUID,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Task_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Subtask" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    "completed" BOOLEAN NOT NULL DEFAULT false,
    "files" TEXT[],
    "taskId" UUID NOT NULL,
    "assignedUserId" UUID,
    "isValidated" BOOLEAN NOT NULL DEFAULT false,
    "validationDate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Subtask_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ValidationRequest" (
    "id" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "requesterId" UUID NOT NULL,
    "supervisorId" UUID NOT NULL,
    "subTaskId" UUID,
    "taskId" UUID,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "reason" TEXT,
    "validationDate" TIMESTAMP(3),

    CONSTRAINT "ValidationRequest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Demand" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "files" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "creatorId" UUID NOT NULL,
    "receiverId" UUID NOT NULL,

    CONSTRAINT "Demand_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Event" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "start" TIMESTAMP(3) NOT NULL,
    "end" TIMESTAMP(3) NOT NULL,
    "status" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'regular',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Event_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MonthlyDeclaration" (
    "id" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "userId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MonthlyDeclaration_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InvoiceRow" (
    "id" TEXT NOT NULL,
    "invoiceNumber" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "currency" TEXT NOT NULL,
    "exchangeRate" DOUBLE PRECISION NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "amountBeforeTax" DOUBLE PRECISION NOT NULL,
    "vatRate" DOUBLE PRECISION NOT NULL,
    "vat" DOUBLE PRECISION NOT NULL,
    "totalAmount" DOUBLE PRECISION NOT NULL,
    "rs" DOUBLE PRECISION NOT NULL,
    "expenseReimbursement" DOUBLE PRECISION NOT NULL,
    "stamp" DOUBLE PRECISION NOT NULL,
    "netAmount" DOUBLE PRECISION NOT NULL,
    "advance" DOUBLE PRECISION NOT NULL,
    "total" DOUBLE PRECISION NOT NULL,
    "client" TEXT NOT NULL,
    "observations" TEXT NOT NULL,
    "bcUsed" TEXT NOT NULL,
    "authorizationNumber" TEXT NOT NULL,
    "authorizationDate" TIMESTAMP(3) NOT NULL,
    "request" TEXT NOT NULL,
    "attRs" TEXT,
    "collectionDate" TIMESTAMP(3) NOT NULL,
    "regulationNature" TEXT NOT NULL,
    "regulationRef" TEXT NOT NULL,
    "clientCode" TEXT NOT NULL,
    "month" INTEGER NOT NULL,
    "monthlyDeclarationId" TEXT NOT NULL,

    CONSTRAINT "InvoiceRow_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Role" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "permissions" TEXT[],
    "createdById" UUID NOT NULL,

    CONSTRAINT "Role_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Log" (
    "id" UUID NOT NULL,
    "action" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actorId" UUID NOT NULL,

    CONSTRAINT "Log_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Devis" (
    "id" UUID NOT NULL,
    "ref" TEXT NOT NULL,
    "clientId" UUID NOT NULL,
    "creatorId" UUID NOT NULL,
    "dateValidation" TIMESTAMP(3) NOT NULL,
    "devise" TEXT NOT NULL DEFAULT 'TND',
    "type" TEXT NOT NULL DEFAULT 'devis',
    "conditionDeReglement" TEXT NOT NULL,
    "modeDeReglement" TEXT NOT NULL,
    "delaiLivraison" INTEGER,
    "dateLivraison" TIMESTAMP(3),
    "privateNote" TEXT,
    "publicNote" TEXT,
    "price" DOUBLE PRECISION,
    "priceBeforeTax" DOUBLE PRECISION,
    "priceTax" DOUBLE PRECISION,
    "status" TEXT DEFAULT 'draft',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "devisId" UUID,

    CONSTRAINT "Devis_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Sequence" (
    "id" UUID NOT NULL,
    "year" INTEGER NOT NULL,
    "type" TEXT NOT NULL,
    "creatorId" UUID NOT NULL,
    "currentSeq" INTEGER NOT NULL,

    CONSTRAINT "Sequence_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DevisExtra" (
    "id" UUID NOT NULL,
    "designation" TEXT,
    "qte" INTEGER,
    "price" DOUBLE PRECISION,
    "tva" INTEGER,
    "devisId" UUID,

    CONSTRAINT "DevisExtra_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Facture" (
    "id" UUID NOT NULL,
    "ref" SERIAL NOT NULL,
    "clientId" UUID,
    "devisId" UUID,
    "poId" UUID,
    "dateEmission" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dueDate" TIMESTAMP(3),
    "totalAmount" DOUBLE PRECISION,
    "relationType" TEXT,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Facture_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FactureAvoir" (
    "id" UUID NOT NULL,
    "ref" SERIAL NOT NULL,
    "factureId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "dateAvoir" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reason" TEXT,
    "amount" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FactureAvoir_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Inbox" (
    "id" TEXT NOT NULL,
    "isGroup" BOOLEAN NOT NULL,
    "title" TEXT,
    "image" TEXT,
    "isPublic" BOOLEAN,
    "creatorId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "lastMessage" TEXT,
    "lastMessageDate" TIMESTAMP(3),
    "lastMessageSenderId" UUID,

    CONSTRAINT "Inbox_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Message" (
    "id" TEXT NOT NULL,
    "content" TEXT,
    "senderId" UUID NOT NULL,
    "inboxId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "files" TEXT[],

    CONSTRAINT "Message_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_AssignedTasks" (
    "A" UUID NOT NULL,
    "B" UUID NOT NULL
);

-- CreateTable
CREATE TABLE "_EventParticipants" (
    "A" TEXT NOT NULL,
    "B" UUID NOT NULL
);

-- CreateTable
CREATE TABLE "_LogTarget" (
    "A" UUID NOT NULL,
    "B" UUID NOT NULL
);

-- CreateTable
CREATE TABLE "_UserInboxes" (
    "A" TEXT NOT NULL,
    "B" UUID NOT NULL
);

-- CreateTable
CREATE TABLE "_AdminInboxes" (
    "A" TEXT NOT NULL,
    "B" UUID NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_email_idx" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_consultantId_idx" ON "User"("consultantId");

-- CreateIndex
CREATE UNIQUE INDEX "Staff_userId_key" ON "Staff"("userId");

-- CreateIndex
CREATE INDEX "Staff_roleId_idx" ON "Staff"("roleId");

-- CreateIndex
CREATE INDEX "Staff_managerId_idx" ON "Staff"("managerId");

-- CreateIndex
CREATE INDEX "Staff_createdById_idx" ON "Staff"("createdById");

-- CreateIndex
CREATE UNIQUE INDEX "Client_userId_key" ON "Client"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Client_collaboratorId_key" ON "Client"("collaboratorId");

-- CreateIndex
CREATE INDEX "Mission_userId_idx" ON "Mission"("userId");

-- CreateIndex
CREATE INDEX "Mission_demandId_idx" ON "Mission"("demandId");

-- CreateIndex
CREATE INDEX "Mission_clientId_idx" ON "Mission"("clientId");

-- CreateIndex
CREATE INDEX "Task_missionId_idx" ON "Task"("missionId");

-- CreateIndex
CREATE INDEX "Task_creatorId_idx" ON "Task"("creatorId");

-- CreateIndex
CREATE INDEX "Task_clientId_idx" ON "Task"("clientId");

-- CreateIndex
CREATE INDEX "Subtask_taskId_idx" ON "Subtask"("taskId");

-- CreateIndex
CREATE INDEX "Subtask_assignedUserId_idx" ON "Subtask"("assignedUserId");

-- CreateIndex
CREATE UNIQUE INDEX "ValidationRequest_subTaskId_key" ON "ValidationRequest"("subTaskId");

-- CreateIndex
CREATE UNIQUE INDEX "ValidationRequest_taskId_key" ON "ValidationRequest"("taskId");

-- CreateIndex
CREATE INDEX "ValidationRequest_requesterId_idx" ON "ValidationRequest"("requesterId");

-- CreateIndex
CREATE INDEX "ValidationRequest_supervisorId_idx" ON "ValidationRequest"("supervisorId");

-- CreateIndex
CREATE INDEX "ValidationRequest_subTaskId_idx" ON "ValidationRequest"("subTaskId");

-- CreateIndex
CREATE INDEX "ValidationRequest_taskId_idx" ON "ValidationRequest"("taskId");

-- CreateIndex
CREATE INDEX "Demand_creatorId_idx" ON "Demand"("creatorId");

-- CreateIndex
CREATE INDEX "Demand_receiverId_idx" ON "Demand"("receiverId");

-- CreateIndex
CREATE UNIQUE INDEX "Role_name_key" ON "Role"("name");

-- CreateIndex
CREATE INDEX "Role_createdById_idx" ON "Role"("createdById");

-- CreateIndex
CREATE INDEX "Log_actorId_idx" ON "Log"("actorId");

-- CreateIndex
CREATE INDEX "Log_createdAt_idx" ON "Log"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "Facture_ref_key" ON "Facture"("ref");

-- CreateIndex
CREATE UNIQUE INDEX "FactureAvoir_ref_key" ON "FactureAvoir"("ref");

-- CreateIndex
CREATE UNIQUE INDEX "_AssignedTasks_AB_unique" ON "_AssignedTasks"("A", "B");

-- CreateIndex
CREATE INDEX "_AssignedTasks_B_index" ON "_AssignedTasks"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_EventParticipants_AB_unique" ON "_EventParticipants"("A", "B");

-- CreateIndex
CREATE INDEX "_EventParticipants_B_index" ON "_EventParticipants"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_LogTarget_AB_unique" ON "_LogTarget"("A", "B");

-- CreateIndex
CREATE INDEX "_LogTarget_B_index" ON "_LogTarget"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_UserInboxes_AB_unique" ON "_UserInboxes"("A", "B");

-- CreateIndex
CREATE INDEX "_UserInboxes_B_index" ON "_UserInboxes"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_AdminInboxes_AB_unique" ON "_AdminInboxes"("A", "B");

-- CreateIndex
CREATE INDEX "_AdminInboxes_B_index" ON "_AdminInboxes"("B");

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_consultantId_fkey" FOREIGN KEY ("consultantId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Staff" ADD CONSTRAINT "Staff_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Staff" ADD CONSTRAINT "Staff_managerId_fkey" FOREIGN KEY ("managerId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Staff" ADD CONSTRAINT "Staff_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Staff" ADD CONSTRAINT "Staff_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "Role"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Client" ADD CONSTRAINT "Client_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Client" ADD CONSTRAINT "Client_collaboratorId_fkey" FOREIGN KEY ("collaboratorId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mission" ADD CONSTRAINT "Mission_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mission" ADD CONSTRAINT "Mission_demandId_fkey" FOREIGN KEY ("demandId") REFERENCES "Demand"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mission" ADD CONSTRAINT "Mission_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Task" ADD CONSTRAINT "Task_missionId_fkey" FOREIGN KEY ("missionId") REFERENCES "Mission"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Task" ADD CONSTRAINT "Task_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Task" ADD CONSTRAINT "Task_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Task" ADD CONSTRAINT "Task_validatorId_fkey" FOREIGN KEY ("validatorId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Subtask" ADD CONSTRAINT "Subtask_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "Task"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Subtask" ADD CONSTRAINT "Subtask_assignedUserId_fkey" FOREIGN KEY ("assignedUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ValidationRequest" ADD CONSTRAINT "ValidationRequest_requesterId_fkey" FOREIGN KEY ("requesterId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ValidationRequest" ADD CONSTRAINT "ValidationRequest_supervisorId_fkey" FOREIGN KEY ("supervisorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ValidationRequest" ADD CONSTRAINT "ValidationRequest_subTaskId_fkey" FOREIGN KEY ("subTaskId") REFERENCES "Subtask"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ValidationRequest" ADD CONSTRAINT "ValidationRequest_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "Task"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Demand" ADD CONSTRAINT "Demand_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Demand" ADD CONSTRAINT "Demand_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MonthlyDeclaration" ADD CONSTRAINT "MonthlyDeclaration_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InvoiceRow" ADD CONSTRAINT "InvoiceRow_monthlyDeclarationId_fkey" FOREIGN KEY ("monthlyDeclarationId") REFERENCES "MonthlyDeclaration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Role" ADD CONSTRAINT "Role_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Log" ADD CONSTRAINT "Log_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Devis" ADD CONSTRAINT "Devis_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Devis" ADD CONSTRAINT "Devis_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Devis" ADD CONSTRAINT "Devis_devisId_fkey" FOREIGN KEY ("devisId") REFERENCES "Devis"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Sequence" ADD CONSTRAINT "Sequence_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DevisExtra" ADD CONSTRAINT "DevisExtra_devisId_fkey" FOREIGN KEY ("devisId") REFERENCES "Devis"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Facture" ADD CONSTRAINT "Facture_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Facture" ADD CONSTRAINT "Facture_devisId_fkey" FOREIGN KEY ("devisId") REFERENCES "Devis"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FactureAvoir" ADD CONSTRAINT "FactureAvoir_factureId_fkey" FOREIGN KEY ("factureId") REFERENCES "Facture"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FactureAvoir" ADD CONSTRAINT "FactureAvoir_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Inbox" ADD CONSTRAINT "Inbox_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Inbox" ADD CONSTRAINT "Inbox_lastMessageSenderId_fkey" FOREIGN KEY ("lastMessageSenderId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Message" ADD CONSTRAINT "Message_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Message" ADD CONSTRAINT "Message_inboxId_fkey" FOREIGN KEY ("inboxId") REFERENCES "Inbox"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AssignedTasks" ADD CONSTRAINT "_AssignedTasks_A_fkey" FOREIGN KEY ("A") REFERENCES "Task"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AssignedTasks" ADD CONSTRAINT "_AssignedTasks_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_EventParticipants" ADD CONSTRAINT "_EventParticipants_A_fkey" FOREIGN KEY ("A") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_EventParticipants" ADD CONSTRAINT "_EventParticipants_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_LogTarget" ADD CONSTRAINT "_LogTarget_A_fkey" FOREIGN KEY ("A") REFERENCES "Log"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_LogTarget" ADD CONSTRAINT "_LogTarget_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UserInboxes" ADD CONSTRAINT "_UserInboxes_A_fkey" FOREIGN KEY ("A") REFERENCES "Inbox"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UserInboxes" ADD CONSTRAINT "_UserInboxes_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AdminInboxes" ADD CONSTRAINT "_AdminInboxes_A_fkey" FOREIGN KEY ("A") REFERENCES "Inbox"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AdminInboxes" ADD CONSTRAINT "_AdminInboxes_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

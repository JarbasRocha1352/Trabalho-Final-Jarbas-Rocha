-- CreateTable
CREATE TABLE `filmes` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `titulo` VARCHAR(150) NOT NULL,
    `preco_ingresso` DECIMAL(10, 2) NOT NULL,
    `duracao_minutos` INTEGER NOT NULL,
    `classificacao` VARCHAR(2) NOT NULL,
    `data_estreia` DATETIME(3) NOT NULL,
    `sinopse` VARCHAR(500) NULL,
    `em_cartaz` BOOLEAN NOT NULL DEFAULT true,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizado_em` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

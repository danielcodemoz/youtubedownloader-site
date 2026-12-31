/**
 * ytDownloader i18n System
 * Full Portuguese ↔ English translation support
 */

const translations = {
    pt: {
        'safety.kicker': "Windows · Segurança",
        'safety.title': "Antes de executar o instalador",
        'safety.lead': "No Microsoft Edge, um aviso de transferência pouco comum indica que o ficheiro ainda não tem uma reputação estabelecida. Não é uma confirmação de que seja malicioso nem de que seja seguro. «Editor desconhecido» significa que o aviso não confirma quem publicou o ficheiro.",
        'safety.start': "Na página oficial, confirme o domínio e clique em «Descarregar para Windows» (ou no botão do instalador Windows escolhido).",
        'safety.source': "Só se o Edge disser que o ficheiro não é transferido com frequência: confirme o domínio oficial, o nome exacto do ficheiro e a versão esperada. A página oficial deve publicar um SHA-256 para esse ficheiro. Se não publicar, pare. Domínio oficial: youtubedownloader.danielpro.dev.",
        'safety.save': "Nas Transferências do Edge, abra o menu ⋯ do ficheiro e escolha Manter (Keep). Em seguida, abra a seta junto de Eliminar (Delete) e escolha Manter mesmo assim (Keep anyway). Isto só guarda o ficheiro. Não clique em «Abrir ficheiro».",
        'safety.signature': "Se houver uma assinatura digital, confirme nas Propriedades do ficheiro que é válida e que o editor é o esperado. Se a assinatura for inválida ou o editor não corresponder, não execute.",
        'safety.hash': "Se já tiver o ficheiro guardado, abra o PowerShell na pasta onde o guardou. Copie o comando da versão certa, sem executar o instalador, e compare todo o resultado Hash com o SHA-256 publicado. A correspondência verifica a integridade, não prova que o ficheiro seja seguro.",
        'safety.stop': "Se não puder verificar a origem ou o ficheiro, o SHA-256 for diferente ou houver um aviso de perigo, de malware ou um bloqueio por política ou pelo administrador, não prossiga nem execute. Mantenha as protecções activas.",
        'safety.edge': "Microsoft Edge · Transferências",
        'safety.visual': "Simulação sem som: guardar no Edge e comparar o SHA-256 antes de executar.",
        'safety.warning': "Este ficheiro não é transferido com frequência",
        'safety.publisher': "Editor: desconhecido",
        'safety.check': "Pare e verifique o ficheiro",
        'safety.video': "Guia ilustrado de verificação do instalador",
        'safety.releases': "SHA-256 por versão",
        'safety.manifest': "Consultar os valores publicados no manifesto de versões",
        'safety.unavailable': "SHA-256 não publicado para esta versão.",

        // Meta
        'meta.title': 'ytDownloader - Descarregue Vídeos do YouTube com Facilidade',
        'meta.description': 'ytDownloader é uma aplicação Windows poderosa para descarregar vídeos do YouTube. 100% Open Source (Licença MIT). Rápido, elegante e com funcionalidades avançadas.',
        
        // Navigation
        'nav.features': 'Funcionalidades',
        'nav.screenshots': 'Capturas',
        'nav.legal': 'Uso Responsável',
        'nav.download': 'Descarregar',
        'nav.theme.toggle': 'Alternar tema',
        'nav.lang.toggle': 'Mudar idioma',
        
        // Hero
        'hero.migration': "Versão 1.3.1 ou anterior? Instala a 1.3.2 uma vez para voltar a receber actualizações na aplicação.",
        'hero.badge': "Windows · v1.3.2",
        'hero.title': 'Descarregue vídeos do',
        'hero.title.sr': 'YouTube, Facebook, Instagram, X, TikTok e Vimeo',
        'hero.title.accent': 'com facilidade',
        'hero.description': 'ytDownloader é a aplicação Windows definitiva para descarregar os seus vídeos favoritos. Rápido, elegante e com funcionalidades poderosas que tornam tudo mais simples.',
        'hero.cta.primary': 'Descarregar para Windows',
        'hero.cta.secondary': 'Ver Funcionalidades',
        'hero.info': "Gratuito · Windows 10/11 · Open Source",
        'hero.oss': "100% Open Source · Licença MIT",
        'oss.kicker': "Licença MIT",
        'oss.title': "O ytDownloader é 100% Open Source",
        'oss.text': "O código-fonte deste projecto está publicado no GitHub sob a Licença MIT. Pode consultá-lo, estudá-lo e contribuir.",
        'oss.cta': "Ver o código-fonte",
        
        // Features Section
        'features.title': 'Funcionalidades poderosas',
        'features.description': 'Tudo o que precisa para descarregar vídeos de forma eficiente',
        
        'features.auto.badge': '✨ Destaque',
        'features.auto.title': 'Deteção Automática',
        'features.auto.description': 'Copie um link do YouTube e aparece automaticamente no ytDownloader. Sem necessidade de colar manualmente.',
        
        'features.multi.title': 'Múltiplos URLs',
        'features.multi.description': 'Cole vários links de uma só vez com Shift+Enter. Perfeito para descarregar playlists ou múltiplos vídeos.',
        
        'features.history.title': 'Histórico & Agendamento',
        'features.history.description': "Consulte o histórico e receba notificações de conclusão. Na v1.2.0, exporte o PDF ytDownloader Videos Report com o ícone da app.",
        
        'features.theme.title': 'Modo Claro & Escuro',
        'features.theme.description': 'Interface elegante que se adapta às suas preferências. Mude entre modos claro e escuro instantaneamente.',
        
        'features.quality.title': 'Qualidade & Miniaturas',
        'features.quality.description': 'Escolha a qualidade do vídeo (720p, 1080p, 4K) e visualize miniaturas antes de descarregar.',
        
        'features.updates.title': 'Sempre Atualizado',
        'features.updates.description': 'Atualizações automáticas de yt-dlp e FFmpeg integradas. Mantenha-se sempre com as últimas melhorias.',
        
        // Screenshots
        'screenshots.title': 'Veja o ytDownloader em acção',
        'screenshots.description': 'Da ligação ao histórico em 26 segundos, com transferências simuladas.',
        'tour.label': 'Demonstração do ytDownloader',
        'tour.seek': 'Posição no vídeo',
        'tour.chapters': 'Capítulos',
        'tour.c0': 'Colar ligações',
        'tour.c1': 'Formato e qualidade',
        'tour.c2': 'Transferências',
        'tour.c3': 'Pesquisar no histórico',
        'tour.c4': 'Ferramentas',
        'tour.c5': 'Tema claro e escuro',
        
        'screenshots.downloads.title': 'Lista de Downloads',
        'screenshots.downloads.description': 'Veja o progresso e histórico de todos os seus vídeos',
        
        'screenshots.empty.title': 'Começar é Simples',
        'screenshots.empty.description': 'Cole um URL do YouTube e comece imediatamente',
        
        'screenshots.settings.title': 'Controlo Total',
        'screenshots.settings.description': 'Aceda a definições avançadas e atualizações',
        
        // Download Section
        'download.title': 'Pronto para começar?',
        'download.description': "Se tens a versão 1.3.1 ou anterior, instala a 1.3.2 uma vez pelo website ou pelo DanielPro App Center. Depois, podes voltar a actualizar dentro da aplicação.",
        'download.button': "Descarregar ytDownloader",
        'download.spec.os': 'Windows 10/11',
        'download.spec.size': '45MB',
        'download.spec.price': 'Gratuito',
        
        // Legal Section (Homepage)
        'legal.title': 'Uso Responsável',
        'legal.description': 'Utilize o ytDownloader de forma ética e legal',
        'legal.learn.more': 'Saber mais',
        
        'legal.copyright.title': 'Respeite os Direitos de Autor',
        'legal.copyright.description': 'Descarregue apenas conteúdo que tem autorização para guardar. Verifique sempre as licenças e permissões antes de descarregar qualquer vídeo.',
        
        'legal.prohibit.title': 'O Que NÃO Descarregar',
        'legal.prohibit.list.1': 'Conteúdo comercial protegido sem permissão',
        'legal.prohibit.list.2': 'Filmes, música ou programas de TV pirateados',
        'legal.prohibit.list.3': 'Conteúdo que viole os Termos de Serviço do YouTube',
        'legal.prohibit.list.4': 'Material ilegal ou prejudicial',
        'legal.prohibit.list.5': 'Vídeos privados ou restritos sem autorização do criador',
        
        'legal.authorized.title': 'Uso Pessoal e Autorizado',
        'legal.authorized.description': 'Esta ferramenta destina-se exclusivamente a uso pessoal e para descarregar conteúdo que tem autorização para armazenar. Você é responsável por garantir que os seus downloads cumprem todas as leis aplicáveis e os termos de serviço das plataformas.',
        
        'legal.youtube.title': 'Termos de Serviço do YouTube',
        'legal.youtube.description': 'Esteja ciente de que descarregar vídeos pode violar os Termos de Serviço do YouTube. Utilize esta ferramenta apenas para conteúdo do qual é proprietário, tem permissão explícita, ou que está disponível sob licenças Creative Commons que permitam download.',
        
        'legal.disclaimer': '<strong>Aviso Importante:</strong> O ytDownloader é uma ferramenta fornecida "como está" para uso pessoal. O utilizador assume toda a responsabilidade pelo cumprimento das leis de direitos de autor, termos de serviço das plataformas, e regulamentos aplicáveis na sua jurisdição. Os desenvolvedores não se responsabilizam por qualquer uso indevido desta ferramenta.',
        
        // Footer
        'footer.tagline': 'Descarregue os seus vídeos favoritos com facilidade',
        'footer.product': 'Produto',
        'footer.product.features': 'Funcionalidades',
        'footer.product.screenshots': 'Capturas de Ecrã',
        'footer.product.download': 'Descarregar',
        'footer.legal': 'Legal',
        'footer.legal.responsible': 'Uso Responsável',
        'footer.developer': 'Desenvolvedor',
        'footer.developer.portfolio': 'Portfólio',
        'footer.developer.source': 'Código-fonte',
        'footer.developer.github': 'GitHub',
        'footer.notice': '<strong>Aviso Legal:</strong> Descarregue apenas conteúdo que está autorizado a guardar e utilizar. Respeite os direitos de autor e os termos de serviço aplicáveis ao conteúdo e plataforma.',
        'footer.notice.link': 'Saiba mais',
        'footer.copyright': '© 2026 ytDownloader. Desenvolvido por <a href="https://danielpro.dev" target="_blank" rel="noopener" class="footer-link">Daniel Marcos</a> em Moçambique 🇲🇿',
        
        // Legal Page (Full)
        'legal.page.title': 'Uso Responsável e Termos Legais',
        'legal.page.description': 'Compreenda as suas responsabilidades e o uso apropriado do ytDownloader',
        'legal.page.export': 'Exportar PDF',
        'legal.page.skip': 'Saltar para o conteúdo principal',
        'legal.page.back': 'Voltar ao Início',
        'legal.page.increase.text': 'Aumentar tamanho do texto',
        'legal.page.decrease.text': 'Diminuir tamanho do texto',
        'legal.page.high.contrast': 'Alto contraste',
        
        'legal.page.intro.title': 'Compromisso com o Uso Legal',
        'legal.page.intro.text': 'O ytDownloader é fornecido como uma ferramenta técnica para uso pessoal e educacional. Este documento explica as suas responsabilidades legais ao utilizar este software.',
        
        'legal.page.copyright.title': '1. Direitos de Autor e Propriedade Intelectual',
        'legal.page.copyright.berne.title': 'Convenção de Berna e Proteção Internacional',
        'legal.page.copyright.berne.text': 'A maioria dos países adere à Convenção de Berna, que protege automaticamente obras criativas (incluindo vídeos) sem necessidade de registo. Isto significa que quase todos os vídeos no YouTube estão protegidos por direitos de autor desde o momento da sua criação.',
        'legal.page.copyright.owner.title': 'Quem detém os direitos?',
        'legal.page.copyright.owner.text': 'O criador do vídeo (ou a entidade que detém os direitos) possui direitos exclusivos sobre cópia, distribuição e uso derivado do conteúdo. Descarregar e usar vídeos sem permissão pode constituir violação de direitos de autor.',
        'legal.page.copyright.fair.title': 'Uso Justo e Exceções',
        'legal.page.copyright.fair.text': 'Algumas jurisdições permitem "uso justo" ou "exceções de uso privado" limitadas, mas estes conceitos são complexos e variam significativamente entre países. Não assuma automaticamente que o seu uso está coberto por estas exceções.',
        
        'legal.page.youtube.title': '2. Termos de Serviço do YouTube',
        'legal.page.youtube.tos.title': 'Restrições dos Termos de Serviço',
        'legal.page.youtube.tos.text': 'Os Termos de Serviço do YouTube (Secção 4.b) proíbem explicitamente o acesso, reprodução, download, distribuição ou qualquer outra forma de uso de conteúdo exceto através da funcionalidade fornecida pelo Serviço ou conforme permitido por licenças de conteúdo separadas.',
        'legal.page.youtube.vs.title': 'Termos de Serviço vs. Lei de Direitos de Autor',
        'legal.page.youtube.vs.text': 'É importante distinguir: violar os Termos de Serviço do YouTube é uma questão <strong>contratual civil</strong> (entre si e o YouTube), enquanto violar direitos de autor pode resultar em consequências <strong>legais criminais</strong> em muitas jurisdições. Ambos devem ser levados a sério.',
        'legal.page.youtube.cc.title': 'Vídeos com Licença Creative Commons',
        'legal.page.youtube.cc.text': 'Alguns criadores publicam vídeos sob licenças Creative Commons que explicitamente permitem download e reutilização. Estes vídeos mostram a licença CC claramente na página do vídeo no YouTube.',
        
        'legal.page.prohibited.title': '3. O Que NÃO Deve Descarregar',
        'legal.page.prohibited.intro': 'Nunca utilize o ytDownloader para descarregar:',
        'legal.page.prohibited.1': '<strong>Conteúdo comercial protegido:</strong> Filmes, programas de TV, videoclipes musicais, ou qualquer conteúdo produzido comercialmente sem permissão explícita do detentor dos direitos.',
        'legal.page.prohibited.2': '<strong>Conteúdo protegido por subscrição:</strong> Vídeos destinados apenas a membros de canais, subscritores pagos, ou conteúdo premium.',
        'legal.page.prohibited.3': '<strong>Material educacional pago:</strong> Cursos, tutoriais, ou material de ensino que seja vendido ou disponibilizado apenas mediante pagamento.',
        'legal.page.prohibited.4': '<strong>Conteúdo privado ou restrito:</strong> Vídeos marcados como privados, não listados sem permissão, ou com acesso restrito pelo criador.',
        'legal.page.prohibited.5': '<strong>Conteúdo ilegal:</strong> Qualquer material que seja ilegal possuir, distribuir ou visualizar na sua jurisdição.',
        'legal.page.prohibited.6': '<strong>Uso comercial não autorizado:</strong> Descarregar conteúdo para usar em projetos comerciais, publicidade ou qualquer finalidade lucrativa sem permissão explícita.',
        
        'legal.page.permitted.title': '4. Usos Legítimos e Permitidos',
        'legal.page.permitted.intro': 'Pode utilizar o ytDownloader legalmente para:',
        'legal.page.permitted.1': '<strong>O seu próprio conteúdo:</strong> Descarregar vídeos que você mesmo criou e publicou no YouTube.',
        'legal.page.permitted.2': '<strong>Conteúdo com permissão explícita:</strong> Vídeos para os quais obteve permissão escrita do detentor dos direitos para descarregar e usar.',
        'legal.page.permitted.3': '<strong>Conteúdo Creative Commons:</strong> Vídeos explicitamente licenciados sob licenças Creative Commons que permitem download (verifique sempre os termos específicos da licença CC).',
        'legal.page.permitted.4': '<strong>Domínio público:</strong> Conteúdo que esteja genuinamente em domínio público na sua jurisdição.',
        'legal.page.permitted.5': '<strong>Material educacional autorizado:</strong> Quando um educador ou instituição lhe dá permissão explícita para descarregar o seu conteúdo educacional.',
        'legal.page.permitted.6': '<strong>Backup pessoal do seu próprio upload:</strong> Criar uma cópia de segurança dos vídeos que você publicou.',
        
        'legal.page.responsibility.title': '5. A Sua Responsabilidade',
        'legal.page.responsibility.text': 'Ao utilizar o ytDownloader, você assume total responsabilidade por:',
        'legal.page.responsibility.1': 'Verificar que tem direitos legais ou permissão para descarregar qualquer conteúdo',
        'legal.page.responsibility.2': 'Cumprir as leis de direitos de autor da sua jurisdição',
        'legal.page.responsibility.3': 'Respeitar os Termos de Serviço do YouTube e de outras plataformas',
        'legal.page.responsibility.4': 'Garantir que o uso do conteúdo descarregado está em conformidade com as leis aplicáveis',
        'legal.page.responsibility.5': 'Obter aconselhamento jurídico profissional se tiver dúvidas sobre a legalidade do seu uso',
        
        'legal.page.platform.title': '6. Compromisso da Plataforma',
        'legal.page.platform.text': 'Os desenvolvedores do ytDownloader:',
        'legal.page.platform.1': 'Fornecemos esta ferramenta exclusivamente para fins técnicos legítimos e educacionais',
        'legal.page.platform.2': 'Não hospedamos, armazenamos ou distribuímos qualquer conteúdo do YouTube',
        'legal.page.platform.3': 'Não encorajamos, apoiamos ou facilitamos a pirataria ou violação de direitos de autor',
        'legal.page.platform.4': 'Fornecemos a ferramenta "como está" sem garantias de qualquer tipo',
        'legal.page.platform.5': 'Não somos responsáveis pelo uso ou uso indevido da ferramenta pelos utilizadores',
        'legal.page.platform.6': 'Reservamo-nos o direito de modificar ou descontinuar a ferramenta a qualquer momento',
        
        'legal.page.disclaimer.title': '7. Aviso Legal e Limitação de Responsabilidade',
        'legal.page.disclaimer.text': 'ESTE DOCUMENTO NÃO CONSTITUI ACONSELHAMENTO JURÍDICO. Se precisa de orientação legal específica, consulte um advogado qualificado na sua jurisdição.',
        'legal.page.disclaimer.warranty': 'O ytDownloader é fornecido "COMO ESTÁ", sem garantias de qualquer tipo, expressas ou implícitas, incluindo mas não limitado a garantias de comercialização, adequação a um fim específico e não violação.',
        'legal.page.disclaimer.liability': 'Em nenhuma circunstância os desenvolvedores, contribuidores ou distribuidores serão responsáveis por quaisquer danos diretos, indiretos, incidentais, especiais, exemplares ou consequenciais decorrentes do uso ou incapacidade de usar este software.',
        
        'legal.page.jurisdiction.title': '8. Considerações Jurisdicionais',
        'legal.page.jurisdiction.text': 'As leis de direitos de autor e direitos digitais variam significativamente entre países e regiões. É sua responsabilidade compreender e cumprir as leis da sua jurisdição específica. Alguns países têm leis mais permissivas sobre cópias privadas, enquanto outros são mais restritivos.',
        
        'legal.page.updates.title': '9. Atualizações deste Documento',
        'legal.page.updates.text': 'Este documento pode ser atualizado periodicamente para refletir mudanças legais, alterações de plataforma ou esclarecimentos. A versão mais recente estará sempre disponível no website oficial do ytDownloader.',
        
        'legal.page.contact.title': '10. Perguntas e Recursos',
        'legal.page.contact.text': 'Se tiver questões sobre o uso responsável do ytDownloader, consulte:',
        'legal.page.contact.1': 'A documentação oficial do YouTube sobre direitos de autor e licenciamento',
        'legal.page.contact.2': 'Recursos sobre Creative Commons em creativecommons.org',
        'legal.page.contact.3': 'Um advogado qualificado especializado em direitos de autor na sua jurisdição',
        
        'legal.page.final.title': 'Uso Responsável Requer Diligência',
        'legal.page.final.text': 'A tecnologia é neutra; o uso que fazemos dela define a sua ética. O ytDownloader pode ser uma ferramenta valiosa quando usado de forma responsável e legal. Assegure-se sempre de que tem o direito de descarregar e usar qualquer conteúdo antes de o fazer.',
        
        'legal.page.acknowledgment.title': 'Reconhecimento',
        'legal.page.acknowledgment.text': 'Ao utilizar o ytDownloader, você reconhece que leu, compreendeu e concorda em cumprir os termos e responsabilidades descritos neste documento.',
        'nav.whatsnew': "Novidades",
        'footer.product.whatsnew': "Novidades",
        'footer.product.versions': "Versões anteriores",
        'download.soon': "Versão 1.3.2 disponível no website e no DanielPro App Center.",
        'versions.title': "Todas as versões",
        'versions.download': "Descarregar",
        'versions.soon': "Em breve",
        'versions.new': "Novo",
        'whatsnew.title': "Novidades da versão 1.3.2",
        'whatsnew.description': "A versão 1.3.2 renova a assinatura das actualizações e mantém o instalador personalizado para Windows.",
        'whatsnew.icon.title': "Ícone na barra de tarefas",
        'whatsnew.icon.text': "A app volta a mostrar o ícone na barra de tarefas do Windows, no instalador e no executável.",
        'whatsnew.schedule.title': "Agendamento mais capaz",
        'whatsnew.schedule.text': "Cole um ou mais links, escolha a data, a hora e a pasta. A app fica alerta na área de notificação, pode arrancar com o Windows e guarda a fila para não a perder ao reiniciar.",
        'whatsnew.channel.title': "Acompanhar um canal",
        'whatsnew.channel.text': "Cole o link de um canal do YouTube. A app verifica vídeos novos e descarrega-os para a pasta escolhida, sem repetir os que já foram obtidos.",
        'whatsnew.folders.title': "Playlists e vídeos em conjunto",
        'whatsnew.folders.text': "Pode descarregar uma playlist e um vídeo ao mesmo tempo. Cada playlist fica na sua própria pasta.",
        'whatsnew.link.title': "Copiar o link original",
        'whatsnew.link.text': "Na lista de vídeos descarregados ou falhados, o menu do botão direito copia ou abre o link original.",
        'whatsnew.update.title': "Actualizações dentro da app",
        'whatsnew.update.text': "Em «Acerca de», escolhe «Procurar atualizações». Antes da instalação, a aplicação confirma a assinatura do ficheiro.",
        'whatsnew.status.soon': "Em breve · o instalador está a ser preparado",
        'whatsnew.status.ready': "Disponível agora",
        'whatsnew.polish.title': "Downloads mais cuidados",
        'whatsnew.polish.text': "Melhor espaçamento na lista de Downloads e nas barras de ferramentas relacionadas.",
        'whatsnew.report.title': "Relatório PDF multi-site",
        'whatsnew.report.text': "O PDF do histórico passa a chamar-se ytDownloader Videos Report, com o ícone da app e vídeos de vários sites.",
        'whatsnew.paste.title': "Limpar todos os links",
        'whatsnew.paste.text': "Um botão × no cartão de colar links permite limpar tudo de uma vez.",
        'whatsnew.glow.title': "Um brilho renovado",
        'whatsnew.glow.text': "O brilho dos cartões é mais espesso por defeito e percorre vermelho → gradiente inspirado no Instagram → azul num ciclo de 3 segundos.",
        'whatsnew.jobs.title': "Trabalhos recentes",
        'whatsnew.jobs.text': "Ferramentas › Trabalhos recentes tem um novo desenho e uma opção para limpar o histórico.",
        'whatsnew.info.title': "Informação multimédia em TXT",
        'whatsnew.info.text': "Exporte os detalhes de Informação multimédia para um ficheiro TXT.",
        'whatsnew.playlists.title': "Playlists acompanhadas",
        'whatsnew.playlists.text': "Os novos vídeos ficam na mesma pasta da playlist. Acompanhe várias playlists, com pausa, retoma e paragem, além de pausa global.",
        'whatsnew.deeplink.title': "Links do navegador para a app",
        'whatsnew.deeplink.text': "A extensão MediaPulse pode enviar um link pelo protocolo ytdownloader:// para a caixa de colar links da app. O download só começa após a sua confirmação.",
    },
    
    en: {
        'safety.kicker': "Windows · Security",
        'safety.title': "Before you run the installer",
        'safety.lead': "In Microsoft Edge, an uncommon download warning means the file does not have an established reputation. It neither confirms the file is malicious nor establishes that it is safe. “Unknown publisher” means the warning does not confirm who published the file.",
        'safety.start': "On the official page, confirm the domain and click “Download for Windows” (or the button for your chosen Windows installer).",
        'safety.source': "Only if Edge says the file isn’t commonly downloaded: confirm the official domain, exact filename and expected version. The official page must publish a SHA-256 for that exact file. If it does not, stop. Official domain: youtubedownloader.danielpro.dev.",
        'safety.save': "In Edge Downloads, open the file’s ⋯ menu and choose Keep. Next, open the arrow beside Delete and choose Keep anyway. This only saves the file. Do not click “Open file”.",
        'safety.signature': "If a digital signature is present, check in the file’s Properties that it is valid and the publisher is the one you expect. Do not run the file if its signature is invalid or the publisher does not match.",
        'safety.hash': "If the file is already saved, open PowerShell in the folder where you saved it. Copy the command for your version, without running the installer, and compare the full Hash result with the published SHA-256. A match verifies integrity, not that the file is safe.",
        'safety.stop': "If you cannot verify the source or file, the SHA-256 differs, or there is an unsafe-file or malware warning or a policy or administrator block, stop and do not run the file. Keep protections enabled.",
        'safety.edge': "Microsoft Edge · Downloads",
        'safety.visual': "Silent simulation: saving in Edge and comparing SHA-256 before running.",
        'safety.warning': "This file isn’t commonly downloaded",
        'safety.publisher': "Publisher: Unknown",
        'safety.check': "Stop and verify the file",
        'safety.video': "Illustrated installer verification guide",
        'safety.releases': "SHA-256 by version",
        'safety.manifest': "See published checksums in the release manifest",
        'safety.unavailable': "No SHA-256 has been published for this version.",

        // Meta
        'meta.title': 'ytDownloader - Download YouTube Videos with Ease',
        'meta.description': 'ytDownloader is a powerful Windows application for downloading YouTube videos. 100% Open Source (MIT License). Fast, elegant, and packed with advanced features.',
        
        // Navigation
        'nav.features': 'Features',
        'nav.screenshots': 'Screenshots',
        'nav.legal': 'Responsible Use',
        'nav.download': 'Download',
        'nav.theme.toggle': 'Toggle theme',
        'nav.lang.toggle': 'Change language',
        
        // Hero
        'hero.migration': "On 1.3.1 or earlier? Install 1.3.2 once to resume in-app updates.",
        'hero.badge': "Windows · v1.3.2",
        'hero.title': 'Download videos from',
        'hero.title.sr': 'YouTube, Facebook, Instagram, X, TikTok and Vimeo',
        'hero.title.accent': 'with ease',
        'hero.description': 'ytDownloader is the definitive Windows application for downloading your favorite videos. Fast, elegant, and packed with powerful features that make everything simpler.',
        'hero.cta.primary': 'Download for Windows',
        'hero.cta.secondary': 'View Features',
        'hero.info': "Free · Windows 10/11 · Open Source",
        'hero.oss': "100% Open Source · MIT License",
        'oss.kicker': "MIT License",
        'oss.title': "ytDownloader is 100% Open Source",
        'oss.text': "The source code for this project is published on GitHub under the MIT License. You can inspect it, study it, and contribute.",
        'oss.cta': "View the source code",
        
        // Features Section
        'features.title': 'Powerful features',
        'features.description': 'Everything you need to download videos efficiently',
        
        'features.auto.badge': '✨ Featured',
        'features.auto.title': 'Auto Detection',
        'features.auto.description': 'Copy a YouTube link and it appears automatically in ytDownloader. No need to paste manually.',
        
        'features.multi.title': 'Multiple URLs',
        'features.multi.description': 'Paste multiple links at once with Shift+Enter. Perfect for downloading playlists or multiple videos.',
        
        'features.history.title': 'History & Scheduling',
        'features.history.description': "Track your history and get completion notifications. In v1.2.0, export the ytDownloader Videos Report PDF with the app icon.",
        
        'features.theme.title': 'Light & Dark Mode',
        'features.theme.description': 'Elegant interface that adapts to your preferences. Switch between light and dark modes instantly.',
        
        'features.quality.title': 'Quality & Thumbnails',
        'features.quality.description': 'Choose video quality (720p, 1080p, 4K) and preview thumbnails before downloading.',
        
        'features.updates.title': 'Always Updated',
        'features.updates.description': 'Automatic yt-dlp and FFmpeg updates integrated. Always stay with the latest improvements.',
        
        // Screenshots
        'screenshots.title': 'See ytDownloader in action',
        'screenshots.description': 'From link to history in 26 seconds, with simulated downloads.',
        'tour.label': 'ytDownloader walkthrough',
        'tour.seek': 'Video position',
        'tour.chapters': 'Chapters',
        'tour.c0': 'Paste links',
        'tour.c1': 'Format and quality',
        'tour.c2': 'Downloads',
        'tour.c3': 'Search history',
        'tour.c4': 'Tools',
        'tour.c5': 'Light and dark modes',
        
        'screenshots.downloads.title': 'Downloads List',
        'screenshots.downloads.description': 'See the progress and history of all your videos',
        
        'screenshots.empty.title': 'Getting Started is Simple',
        'screenshots.empty.description': 'Paste a YouTube URL and start immediately',
        
        'screenshots.settings.title': 'Total Control',
        'screenshots.settings.description': 'Access advanced settings and updates',
        
        // Download Section
        'download.title': 'Ready to get started?',
        'download.description': "If you use version 1.3.1 or earlier, install 1.3.2 once from this website or DanielPro App Center. You can then update directly in the app.",
        'download.button': "Download ytDownloader",
        'download.spec.os': 'Windows 10/11',
        'download.spec.size': '45MB',
        'download.spec.price': 'Free',
        
        // Legal Section (Homepage)
        'legal.title': 'Responsible Use',
        'legal.description': 'Use ytDownloader ethically and legally',
        'legal.learn.more': 'Learn more',
        
        'legal.copyright.title': 'Respect Copyright',
        'legal.copyright.description': 'Only download content you are authorized to save. Always check licenses and permissions before downloading any video.',
        
        'legal.prohibit.title': 'What NOT to Download',
        'legal.prohibit.list.1': 'Protected commercial content without permission',
        'legal.prohibit.list.2': 'Pirated movies, music or TV shows',
        'legal.prohibit.list.3': 'Content that violates YouTube Terms of Service',
        'legal.prohibit.list.4': 'Illegal or harmful material',
        'legal.prohibit.list.5': 'Private or restricted videos without creator authorization',
        
        'legal.authorized.title': 'Personal and Authorized Use',
        'legal.authorized.description': 'This tool is intended exclusively for personal use and for downloading content you are authorized to store. You are responsible for ensuring your downloads comply with all applicable laws and platform terms of service.',
        
        'legal.youtube.title': 'YouTube Terms of Service',
        'legal.youtube.description': 'Be aware that downloading videos may violate YouTube\'s Terms of Service. Use this tool only for content you own, have explicit permission for, or that is available under Creative Commons licenses that allow downloading.',
        
        'legal.disclaimer': '<strong>Important Notice:</strong> ytDownloader is provided "as is" for personal use. The user assumes all responsibility for complying with copyright laws, platform terms of service, and applicable regulations in their jurisdiction. The developers are not responsible for any misuse of this tool.',
        
        // Footer
        'footer.tagline': 'Download your favorite videos with ease',
        'footer.product': 'Product',
        'footer.product.features': 'Features',
        'footer.product.screenshots': 'Screenshots',
        'footer.product.download': 'Download',
        'footer.legal': 'Legal',
        'footer.legal.responsible': 'Responsible Use',
        'footer.developer': 'Developer',
        'footer.developer.portfolio': 'Portfolio',
        'footer.developer.source': 'Source code',
        'footer.developer.github': 'GitHub',
        'footer.notice': '<strong>Legal Notice:</strong> Only download content you are authorized to save and use. Respect copyright and applicable terms of service for content and platforms.',
        'footer.notice.link': 'Learn more',
        'footer.copyright': '© 2026 ytDownloader. Developed by <a href="https://danielpro.dev" target="_blank" rel="noopener" class="footer-link">Daniel Marcos</a> in Mozambique 🇲🇿',
        
        // Legal Page (Full)
        'legal.page.title': 'Responsible Use and Legal Terms',
        'legal.page.description': 'Understand your responsibilities and appropriate use of ytDownloader',
        'legal.page.export': 'Export PDF',
        'legal.page.skip': 'Skip to main content',
        'legal.page.back': 'Back to Home',
        'legal.page.increase.text': 'Increase text size',
        'legal.page.decrease.text': 'Decrease text size',
        'legal.page.high.contrast': 'High contrast',
        
        'legal.page.intro.title': 'Commitment to Legal Use',
        'legal.page.intro.text': 'ytDownloader is provided as a technical tool for personal and educational use. This document explains your legal responsibilities when using this software.',
        
        'legal.page.copyright.title': '1. Copyright and Intellectual Property',
        'legal.page.copyright.berne.title': 'Berne Convention and International Protection',
        'legal.page.copyright.berne.text': 'Most countries adhere to the Berne Convention, which automatically protects creative works (including videos) without registration. This means almost all videos on YouTube are copyrighted from the moment of their creation.',
        'legal.page.copyright.owner.title': 'Who Owns the Rights?',
        'legal.page.copyright.owner.text': 'The video creator (or rights-holding entity) has exclusive rights over copying, distribution, and derivative use of content. Downloading and using videos without permission may constitute copyright infringement.',
        'legal.page.copyright.fair.title': 'Fair Use and Exceptions',
        'legal.page.copyright.fair.text': 'Some jurisdictions allow limited "fair use" or "private use exceptions," but these concepts are complex and vary significantly between countries. Do not automatically assume your use is covered by these exceptions.',
        
        'legal.page.youtube.title': '2. YouTube Terms of Service',
        'legal.page.youtube.tos.title': 'Terms of Service Restrictions',
        'legal.page.youtube.tos.text': 'YouTube\'s Terms of Service (Section 4.b) explicitly prohibit accessing, reproducing, downloading, distributing, or otherwise using content except through the functionality provided by the Service or as permitted by separate content licenses.',
        'legal.page.youtube.vs.title': 'Terms of Service vs. Copyright Law',
        'legal.page.youtube.vs.text': 'It\'s important to distinguish: violating YouTube\'s Terms of Service is a <strong>civil contractual</strong> matter (between you and YouTube), while violating copyright can result in <strong>criminal legal</strong> consequences in many jurisdictions. Both should be taken seriously.',
        'legal.page.youtube.cc.title': 'Creative Commons Licensed Videos',
        'legal.page.youtube.cc.text': 'Some creators publish videos under Creative Commons licenses that explicitly allow download and reuse. These videos clearly show the CC license on the video page on YouTube.',
        
        'legal.page.prohibited.title': '3. What You Should NOT Download',
        'legal.page.prohibited.intro': 'Never use ytDownloader to download:',
        'legal.page.prohibited.1': '<strong>Protected commercial content:</strong> Movies, TV shows, music videos, or any commercially produced content without explicit permission from rights holders.',
        'legal.page.prohibited.2': '<strong>Subscription-protected content:</strong> Videos intended only for channel members, paid subscribers, or premium content.',
        'legal.page.prohibited.3': '<strong>Paid educational material:</strong> Courses, tutorials, or teaching material that is sold or made available only upon payment.',
        'legal.page.prohibited.4': '<strong>Private or restricted content:</strong> Videos marked as private, unlisted without permission, or with access restricted by the creator.',
        'legal.page.prohibited.5': '<strong>Illegal content:</strong> Any material that is illegal to possess, distribute, or view in your jurisdiction.',
        'legal.page.prohibited.6': '<strong>Unauthorized commercial use:</strong> Downloading content for use in commercial projects, advertising, or any profitable purpose without explicit permission.',
        
        'legal.page.permitted.title': '4. Legitimate and Permitted Uses',
        'legal.page.permitted.intro': 'You may use ytDownloader legally to:',
        'legal.page.permitted.1': '<strong>Your own content:</strong> Download videos you created and published on YouTube yourself.',
        'legal.page.permitted.2': '<strong>Content with explicit permission:</strong> Videos for which you obtained written permission from rights holders to download and use.',
        'legal.page.permitted.3': '<strong>Creative Commons content:</strong> Videos explicitly licensed under Creative Commons licenses that allow download (always check the specific CC license terms).',
        'legal.page.permitted.4': '<strong>Public domain:</strong> Content that is genuinely in the public domain in your jurisdiction.',
        'legal.page.permitted.5': '<strong>Authorized educational material:</strong> When an educator or institution gives you explicit permission to download their educational content.',
        'legal.page.permitted.6': '<strong>Personal backup of your own upload:</strong> Creating a backup copy of videos you published.',
        
        'legal.page.responsibility.title': '5. Your Responsibility',
        'legal.page.responsibility.text': 'By using ytDownloader, you assume full responsibility for:',
        'legal.page.responsibility.1': 'Verifying you have legal rights or permission to download any content',
        'legal.page.responsibility.2': 'Complying with copyright laws in your jurisdiction',
        'legal.page.responsibility.3': 'Respecting YouTube\'s and other platforms\' Terms of Service',
        'legal.page.responsibility.4': 'Ensuring downloaded content use complies with applicable laws',
        'legal.page.responsibility.5': 'Obtaining professional legal advice if you have questions about your use\'s legality',
        
        'legal.page.platform.title': '6. Platform Commitment',
        'legal.page.platform.text': 'ytDownloader developers:',
        'legal.page.platform.1': 'Provide this tool exclusively for legitimate technical and educational purposes',
        'legal.page.platform.2': 'Do not host, store, or distribute any YouTube content',
        'legal.page.platform.3': 'Do not encourage, support, or facilitate piracy or copyright infringement',
        'legal.page.platform.4': 'Provide the tool "as is" without warranties of any kind',
        'legal.page.platform.5': 'Are not responsible for user use or misuse of the tool',
        'legal.page.platform.6': 'Reserve the right to modify or discontinue the tool at any time',
        
        'legal.page.disclaimer.title': '7. Legal Disclaimer and Limitation of Liability',
        'legal.page.disclaimer.text': 'THIS DOCUMENT DOES NOT CONSTITUTE LEGAL ADVICE. If you need specific legal guidance, consult a qualified attorney in your jurisdiction.',
        'legal.page.disclaimer.warranty': 'ytDownloader is provided "AS IS," without warranties of any kind, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, and non-infringement.',
        'legal.page.disclaimer.liability': 'Under no circumstances shall the developers, contributors, or distributors be liable for any direct, indirect, incidental, special, exemplary, or consequential damages arising from the use or inability to use this software.',
        
        'legal.page.jurisdiction.title': '8. Jurisdictional Considerations',
        'legal.page.jurisdiction.text': 'Copyright and digital rights laws vary significantly between countries and regions. It is your responsibility to understand and comply with the laws of your specific jurisdiction. Some countries have more permissive laws regarding private copies, while others are more restrictive.',
        
        'legal.page.updates.title': '9. Updates to This Document',
        'legal.page.updates.text': 'This document may be updated periodically to reflect legal changes, platform modifications, or clarifications. The most recent version will always be available on the official ytDownloader website.',
        
        'legal.page.contact.title': '10. Questions and Resources',
        'legal.page.contact.text': 'If you have questions about responsible use of ytDownloader, consult:',
        'legal.page.contact.1': 'Official YouTube documentation on copyright and licensing',
        'legal.page.contact.2': 'Creative Commons resources at creativecommons.org',
        'legal.page.contact.3': 'A qualified attorney specializing in copyright in your jurisdiction',
        
        'legal.page.final.title': 'Responsible Use Requires Diligence',
        'legal.page.final.text': 'Technology is neutral; how we use it defines its ethics. ytDownloader can be a valuable tool when used responsibly and legally. Always ensure you have the right to download and use any content before doing so.',
        
        'legal.page.acknowledgment.title': 'Acknowledgment',
        'legal.page.acknowledgment.text': 'By using ytDownloader, you acknowledge that you have read, understood, and agree to comply with the terms and responsibilities described in this document.',
        'nav.whatsnew': "What's new",
        'footer.product.whatsnew': "What's new",
        'footer.product.versions': "Older versions",
        'download.soon': "Version 1.3.2 is available here and in DanielPro App Center.",
        'versions.title': "All versions",
        'versions.download': "Download",
        'versions.soon': "Coming soon",
        'versions.new': "New",
        'whatsnew.title': "What's new in version 1.3.2",
        'whatsnew.description': "Version 1.3.2 introduces a new update signing identity and keeps the custom Windows installer.",
        'whatsnew.icon.title': "Taskbar icon",
        'whatsnew.icon.text': "The app shows its icon on the Windows taskbar, in the installer, and on the executable.",
        'whatsnew.schedule.title': "A stronger scheduler",
        'whatsnew.schedule.text': "Paste one or more links, pick a date and time, and choose a folder. The app stays alert in the notification area, can start with Windows, and keeps the queue so a restart does not drop it.",
        'whatsnew.channel.title': "Watch a channel",
        'whatsnew.channel.text': "Paste a YouTube channel link. The app checks for new videos and downloads them into the folder you chose, without fetching the same video again.",
        'whatsnew.folders.title': "Playlists and videos together",
        'whatsnew.folders.text': "Download a playlist and a single video at the same time. Each playlist is saved in its own folder.",
        'whatsnew.link.title': "Copy the original link",
        'whatsnew.link.text': "In the list of downloaded or failed videos, the right-click menu copies or opens the original link.",
        'whatsnew.update.title': "Updates inside the app",
        'whatsnew.update.text': "Open About and check for updates. The app verifies the file signature before installation.",
        'whatsnew.status.soon': "Coming soon · the installer is being prepared",
        'whatsnew.status.ready': "Available now",
        'whatsnew.polish.title': "Tidier Downloads",
        'whatsnew.polish.text': "Better spacing in the Downloads list and related toolbars.",
        'whatsnew.report.title': "Multi-site PDF report",
        'whatsnew.report.text': "The history PDF is now titled ytDownloader Videos Report, with the app icon and videos from multiple sites.",
        'whatsnew.paste.title': "Clear every link",
        'whatsnew.paste.text': "A clear-all × button on the paste-link card lets you empty it in one go.",
        'whatsnew.glow.title': "A refreshed glow",
        'whatsnew.glow.text': "Card glow is thicker by default and cycles red → an Instagram-like gradient → blue over 3 seconds.",
        'whatsnew.jobs.title': "Recent Jobs",
        'whatsnew.jobs.text': "Tools › Recent Jobs has a new design and an option to clear history.",
        'whatsnew.info.title': "Media Info as TXT",
        'whatsnew.info.text': "Export Media Info details to a TXT file.",
        'whatsnew.playlists.title': "Watched playlists",
        'whatsnew.playlists.text': "New videos stay in the same playlist folder. Watch multiple playlists with pause, resume and stop, plus global pause.",
        'whatsnew.deeplink.title': "Send browser links to the app",
        'whatsnew.deeplink.text': "The MediaPulse extension can send a link via ytdownloader:// to the app’s paste box. Nothing downloads until you confirm.",
    }
};

class I18n {
    constructor() {
        this.currentLang = this.getStoredLanguage() || this.detectLanguage();
        this.init();
    }
    
    getStoredLanguage() {
        return localStorage.getItem('ytd-lang');
    }
    
    detectLanguage() {
        const browserLang = navigator.language || navigator.userLanguage;
        return browserLang.startsWith('pt') ? 'pt' : 'en';
    }
    
    init() {
        this.setLanguage(this.currentLang);
        this.setupToggle();
    }
    
    setupToggle() {
        const toggle = document.getElementById('langToggle');
        if (toggle) {
            toggle.addEventListener('click', () => {
                const newLang = this.currentLang === 'pt' ? 'en' : 'pt';
                this.setLanguage(newLang);
            });
        }
    }
    
    setLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('ytd-lang', lang);
        document.documentElement.setAttribute('lang', lang === 'pt' ? 'pt-PT' : 'en');
        this.translatePage();
        this.updateLangToggle();
    }
    
    translatePage() {
        // Translate all elements with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.t(key);
            
            if (element.hasAttribute('data-i18n-html')) {
                element.innerHTML = translation;
            } else {
                element.textContent = translation;
            }
        });
        
        // Translate elements with data-i18n-placeholder
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            element.placeholder = this.t(key);
        });
        
        // Translate elements with data-i18n-aria
        document.querySelectorAll('[data-i18n-aria]').forEach(element => {
            const key = element.getAttribute('data-i18n-aria');
            element.setAttribute('aria-label', this.t(key));
        });
        
        // Translate elements with data-i18n-title
        document.querySelectorAll('[data-i18n-title]').forEach(element => {
            const key = element.getAttribute('data-i18n-title');
            element.title = this.t(key);
        });
        
        // Update document title and meta description
        document.title = this.t('meta.title');
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.content = this.t('meta.description');
        }
    }
    
    updateLangToggle() {
        const toggle = document.getElementById('langToggle');
        if (toggle) {
            const ptFlag = toggle.querySelector('.lang-flag-pt');
            const enFlag = toggle.querySelector('.lang-flag-en');
            
            if (this.currentLang === 'pt') {
                if (ptFlag) ptFlag.style.display = 'none';
                if (enFlag) enFlag.style.display = 'block';
            } else {
                if (ptFlag) ptFlag.style.display = 'block';
                if (enFlag) enFlag.style.display = 'none';
            }
        }
    }
    
    t(key) {
        // First, try flat key lookup
        let value = translations[this.currentLang]?.[key];
        
        // If flat lookup succeeded and returned a string, use it
        if (typeof value === 'string') {
            return value;
        }
        
        // Otherwise, try nested path walk for backwards compatibility
        const keys = key.split('.');
        value = translations[this.currentLang];
        
        for (const k of keys) {
            if (value && typeof value === 'object') {
                value = value[k];
            } else {
                break;
            }
        }
        
        // Fallback to English if translation not found
        if (!value && this.currentLang !== 'en') {
            // Try flat lookup in English
            value = translations.en?.[key];
            
            // If flat lookup succeeded and returned a string, use it
            if (typeof value === 'string') {
                return value;
            }
            
            // Otherwise, try nested path walk in English
            value = translations.en;
            for (const k of keys) {
                if (value && typeof value === 'object') {
                    value = value[k];
                } else {
                    break;
                }
            }
        }
        
        return value || key;
    }
}

// Export for use in other scripts
window.I18n = I18n;
window.i18n = null;

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.i18n = new I18n();
    });
} else {
    window.i18n = new I18n();
}

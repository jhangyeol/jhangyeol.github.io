require 'cgi'
require 'nokogiri'

module Jekyll
  module PublicationFormat
    CATEGORIES = %w[Preprints Conferences Journals Workshops].freeze
    CONFERENCE_NAMES = {
      'NeurIPS' => /\b(?:NeurIPS|NIPS|(?:Advances in )?Neural Information Processing Systems)\b/i,
      'ICML' => /\b(?:ICML|International Conference on Machine Learning)\b/i,
      'ICLR' => /\b(?:ICLR|International Conference on Learning Representations)\b/i,
      'CVPR' => /\b(?:CVPR|(?:IEEE\/CVF )?Conference on Computer Vision and Pattern Recognition)\b/i,
      'ICCV' => /\b(?:ICCV|International Conference on Computer Vision)\b/i,
      'ECCV' => /\b(?:ECCV|European Conference on Computer Vision)\b/i,
      'VLSI Design' => /\b(?:VLSI Design|International Conference on VLSI Design)\b/i,
      'AAAI' => /\bAAAI\b/i,
      'IJCAI' => /\bIJCAI\b/i,
      'ACL' => /\bACL\b/i,
      'EMNLP' => /\bEMNLP\b/i,
      'NAACL' => /\bNAACL\b/i,
      'AISTATS' => /\bAISTATS\b/i,
      'UAI' => /\bUAI\b/i,
      'KDD' => /\bKDD\b/i
    }.freeze
    # Display emphasis is independent of automatic conference classification.
    HIGHLIGHTED_CONFERENCES = %w[NeurIPS ICML ICLR AAAI CVPR ICCV ECCV IJCAI ACL EMNLP NAACL AISTATS UAI KDD].freeze

    # An optional category field can override inference for ambiguous venues.
    def publication_category(entry)
      override = CATEGORIES.find { |category| category.casecmp(entry['category'].to_s).zero? }
      return override if override

      venue = [entry['booktitle'], entry['journal'], entry['abbr']].join(' ')
      return 'Preprints' if venue.match?(/\b(?:under review|submitted|preprint)\b/i)
      return 'Workshops' if venue.match?(/\bworkshops?\b/i)
      return 'Conferences' if CONFERENCE_NAMES.values.any? { |pattern| venue.match?(pattern) }
      return 'Conferences' if venue.match?(/\b(?:conference|symposium|proceedings)\b/i)
      return 'Conferences' if %w[inproceedings conference].include?(entry['type'].to_s)
      return 'Preprints' if venue.match?(/\b(?:arxiv|biorxiv|medrxiv|techrxiv)\b/i)
      return 'Journals' unless entry['journal'].to_s.strip.empty?

      'Preprints'
    end

    def publication_venue(venue)
      venue.to_s.gsub(/\s+/, ' ').strip
    end

    def conference_venue(venue)
      text = publication_venue(venue)
      # Preserve the BibTeX wording; emphasize only recognized parenthesized acronyms.
      acronyms = Regexp.union(HIGHLIGHTED_CONFERENCES)
      CGI.escapeHTML(text).gsub(/\((#{acronyms})\)/i) do
        "(<strong class=\"conference-venue\"><span class=\"conference-name\">#{Regexp.last_match(1)}</span></strong>)"
      end
    end

    def group_publications(html)
      fragment = Nokogiri::HTML.fragment(html)
      entries = fragment.css('ol.bibliography > li').group_by do |item|
        item.at_css('[data-publication-category]')&.[]('data-publication-category') || 'Preprints'
      end
      CATEGORIES.map do |category|
        items = entries[category]
        next if items.nil? || items.empty?

        years = items.group_by { |item| item.at_css('[data-publication-year]')&.[]('data-publication-year').to_s }
        year_sections = years.keys.sort_by { |year| -year.to_i }.map do |year|
          heading = year.empty? ? '' : "<h3 class=\"bibliography-year\">#{CGI.escapeHTML(year)}</h3>"
          "#{heading}<ol class=\"bibliography\">#{years[year].map(&:to_html).join}</ol>"
        end
        "<h2 class=\"bibliography publication-category\">#{category}</h2>#{year_sections.join}"
      end.compact.join("\n")
    end
  end
end

Liquid::Template.register_filter(Jekyll::PublicationFormat)

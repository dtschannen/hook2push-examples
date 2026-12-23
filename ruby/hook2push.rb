# Sends a push through hook2push. Reads HOOK2PUSH_URL and, for a secured endpoint, HOOK2PUSH_SECRET.
#
# Usage: ruby hook2push.rb "Deploy finished" "api v2.4.1 is live"

require "json"
require "net/http"
require "uri"

module Hook2Push
  # Never raises: a failed notification must not fail the caller.
  def self.notify(title, body: nil, url: nil, time_sensitive: false)
    endpoint = ENV["HOOK2PUSH_URL"]
    return if endpoint.nil? || endpoint.empty?

    uri = URI(endpoint)
    headers = { "Content-Type" => "application/json" }
    secret = ENV["HOOK2PUSH_SECRET"]
    headers["Authorization"] = "Bearer #{secret}" unless secret.nil? || secret.empty?
    payload = { title: title, body: body, url: url }.compact
    payload[:time_sensitive] = true if time_sensitive

    response = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https", open_timeout: 3, read_timeout: 3) do |http|
      http.post(uri.request_uri, payload.to_json, headers)
    end
    warn "hook2push: #{response.code} #{response.body}" unless response.is_a?(Net::HTTPSuccess)
  rescue StandardError => e
    warn "hook2push: notification not sent (#{e.message})"
  end
end

Hook2Push.notify(ARGV[0] || "Hello from Ruby", body: ARGV[1]) if $PROGRAM_NAME == __FILE__

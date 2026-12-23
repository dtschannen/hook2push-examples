// Sends a push through hook2push. Reads HOOK2PUSH_URL and, for a secured endpoint, HOOK2PUSH_SECRET.
//
// Usage: go run . "Deploy finished" "api v2.4.1 is live"
package main

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"log"
	"net/http"
	"os"
	"time"
)

// Push is one notification. Only Title is required.
type Push struct {
	Title         string `json:"title"`
	Body          string `json:"body,omitempty"`
	URL           string `json:"url,omitempty"`            // https:// link opened on tap
	TimeSensitive bool   `json:"time_sensitive,omitempty"` // breaks through Focus; only for events that cannot wait
}

// Notify sends p and never returns an error: a failed notification must not fail the caller.
func Notify(ctx context.Context, p Push) {
	endpoint := os.Getenv("HOOK2PUSH_URL")
	if endpoint == "" {
		return
	}
	payload, _ := json.Marshal(p)
	ctx, cancel := context.WithTimeout(ctx, 3*time.Second)
	defer cancel()
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, endpoint, bytes.NewReader(payload))
	if err != nil {
		log.Printf("hook2push: %v", err)
		return
	}
	req.Header.Set("Content-Type", "application/json")
	if secret := os.Getenv("HOOK2PUSH_SECRET"); secret != "" {
		req.Header.Set("Authorization", "Bearer "+secret)
	}
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		log.Printf("hook2push: notification not sent: %v", err)
		return
	}
	defer res.Body.Close()
	if res.StatusCode >= 300 {
		body, _ := io.ReadAll(res.Body)
		log.Printf("hook2push: %d %s", res.StatusCode, body)
	}
}

func main() {
	p := Push{Title: "Hello from Go"}
	if len(os.Args) > 1 {
		p.Title = os.Args[1]
	}
	if len(os.Args) > 2 {
		p.Body = os.Args[2]
	}
	Notify(context.Background(), p)
}

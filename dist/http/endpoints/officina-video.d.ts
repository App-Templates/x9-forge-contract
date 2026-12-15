import { z } from 'zod';
/** cap-video -> Officina video engine. Internal calls only, authenticated with INTERNAL_SECRET_HEADER. */
export declare const officinaVideoJobContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/jobs";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        videoProjectId: z.ZodString;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        requestedBy: z.ZodString;
        presetId: z.ZodString;
        settings: z.ZodObject<{
            aspectRatio: z.ZodEnum<{
                "9:16": "9:16";
                "16:9": "16:9";
                "1:1": "1:1";
            }>;
            provider: z.ZodEnum<{
                demo: "demo";
                minimax: "minimax";
                fal: "fal";
                byteplus: "byteplus";
            }>;
            durationSeconds: z.ZodNumber;
            sceneCount: z.ZodNumber;
            planner: z.ZodOptional<z.ZodString>;
            renderer: z.ZodOptional<z.ZodEnum<{
                ffmpeg: "ffmpeg";
                remotion: "remotion";
            }>>;
            frameProvider: z.ZodOptional<z.ZodEnum<{
                demo: "demo";
                minimax: "minimax";
                fal: "fal";
                byteplus: "byteplus";
            }>>;
            audioSource: z.ZodOptional<z.ZodEnum<{
                none: "none";
                track: "track";
                native: "native";
                mix: "mix";
            }>>;
        }, z.core.$strict>;
        budgetUsd: z.ZodNumber;
        mode: z.ZodEnum<{
            approval: "approval";
            autonomous: "autonomous";
        }>;
        name: z.ZodString;
        brief: z.ZodString;
        externalRef: z.ZodOptional<z.ZodString>;
        episode: z.ZodOptional<z.ZodObject<{
            seriesId: z.ZodString;
            seriesTitle: z.ZodString;
            logline: z.ZodString;
            language: z.ZodEnum<{
                it: "it";
                en: "en";
            }>;
            episodeNumber: z.ZodNumber;
            totalEpisodes: z.ZodNumber;
            paywallEpisode: z.ZodNumber;
            previousEnding: z.ZodNullable<z.ZodObject<{
                type: z.ZodEnum<{
                    "interrupted-reveal": "interrupted-reveal";
                    "incoming-threat": "incoming-threat";
                    "unexpected-arrival": "unexpected-arrival";
                    "impossible-choice": "impossible-choice";
                    "identity-flash": "identity-flash";
                    "public-humiliation-pending": "public-humiliation-pending";
                    "betrayal-glimpse": "betrayal-glimpse";
                }>;
                text: z.ZodString;
            }, z.core.$strict>>;
            hooks: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                description: z.ZodString;
                plantedEpisode: z.ZodNumber;
                lastTouchedEpisode: z.ZodNumber;
                status: z.ZodEnum<{
                    open: "open";
                    paid: "paid";
                }>;
                isMain: z.ZodBoolean;
                paidEpisode: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            characters: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
                description: z.ZodString;
                portrait: z.ZodNullable<z.ZodObject<{
                    engineProjectId: z.ZodString;
                    fileName: z.ZodString;
                    sha256: z.ZodString;
                }, z.core.$strict>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        engineProjectId: z.ZodString;
        status: z.ZodString;
    }, z.core.$strict>;
};
/** cap-video -> Officina video engine health probe. Internal calls only, authenticated with INTERNAL_SECRET_HEADER. */
export declare const officinaVideoHealthContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        ok: z.ZodBoolean;
        ffmpeg: z.ZodBoolean;
        ffprobe: z.ZodBoolean;
        paid_enabled: z.ZodOptional<z.ZodBoolean>;
        listino: z.ZodOptional<z.ZodObject<{
            voci: z.ZodArray<z.ZodObject<{
                voce: z.ZodString;
                etichetta: z.ZodString;
                passi: z.ZodArray<z.ZodString>;
                controllatoIl: z.ZodString;
                scadeIl: z.ZodString;
                giorniRimasti: z.ZodNumber;
                stato: z.ZodEnum<{
                    fresca: "fresca";
                    in_scadenza: "in_scadenza";
                    scaduta: "scaduta";
                }>;
                fonte: z.ZodString;
                bloccaLaSpesa: z.ZodBoolean;
            }, z.core.$strict>>;
            inScadenza: z.ZodNumber;
            scadute: z.ZodNumber;
            errore: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
    }, z.core.$loose>;
    readonly responseStatus: 200;
    readonly method: "GET";
    readonly path: "/api/health";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
};
/** cap-video -> engine: read one project. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoProjectGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/projects/:engineProjectId";
    readonly paramsSchema: z.ZodObject<{
        engineProjectId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        status: z.ZodString;
        revision: z.ZodNumber;
        scenes: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodOptional<z.ZodString>;
            narration: z.ZodOptional<z.ZodString>;
            frame_prompt: z.ZodOptional<z.ZodString>;
            frame_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            clip_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$loose>>;
        jobs: z.ZodArray<z.ZodObject<{
            stage: z.ZodOptional<z.ZodString>;
            status: z.ZodOptional<z.ZodString>;
            error: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$loose>>;
        output_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        subtitles_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        spent_usd: z.ZodOptional<z.ZodNumber>;
        story: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            status: z.ZodEnum<{
                failed: "failed";
                completed: "completed";
                queued: "queued";
                running: "running";
                interrupted: "interrupted";
            }>;
            step: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            output_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            subtitles_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            error: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$loose>>>;
        episode_outcome: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            phase: z.ZodEnum<{
                golden_three: "golden_three";
                free_escalation: "free_escalation";
                paywall_cliffhanger: "paywall_cliffhanger";
                central_loop: "central_loop";
                mid_twist: "mid_twist";
                climax: "climax";
                finale: "finale";
            }>;
            cycleBeat: z.ZodNullable<z.ZodEnum<{
                provocation: "provocation";
                humiliation_peak: "humiliation_peak";
                false_confirmation: "false_confirmation";
                face_slap: "face_slap";
            }>>;
            ending: z.ZodObject<{
                type: z.ZodEnum<{
                    "interrupted-reveal": "interrupted-reveal";
                    "incoming-threat": "incoming-threat";
                    "unexpected-arrival": "unexpected-arrival";
                    "impossible-choice": "impossible-choice";
                    "identity-flash": "identity-flash";
                    "public-humiliation-pending": "public-humiliation-pending";
                    "betrayal-glimpse": "betrayal-glimpse";
                }>;
                text: z.ZodString;
            }, z.core.$strict>;
            hooksOpened: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                description: z.ZodString;
            }, z.core.$strict>>;
            hooksTouched: z.ZodArray<z.ZodString>;
            hooksClosed: z.ZodArray<z.ZodString>;
        }, z.core.$strict>>>;
        episode_estimate: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            framesUsd: z.ZodNumber;
            clipsUsd: z.ZodNumber;
            totalUsd: z.ZodNumber;
            availableUsd: z.ZodNumber;
            fitsBudget: z.ZodBoolean;
            source: z.ZodString;
        }, z.core.$strict>>>;
        episode_portraits: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            characterId: z.ZodString;
            portrait: z.ZodObject<{
                engineProjectId: z.ZodString;
                fileName: z.ZodString;
                sha256: z.ZodString;
            }, z.core.$strict>;
        }, z.core.$strict>>>>;
    }, z.core.$loose>;
};
/** cap-video -> engine: write the plan of a project. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoPlanContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/projects/:engineProjectId/plan";
    readonly paramsSchema: z.ZodObject<{
        engineProjectId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        quote_id: z.ZodOptional<z.ZodString>;
        retry_authorization_id: z.ZodOptional<z.ZodString>;
        revision: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        status: z.ZodString;
        revision: z.ZodNumber;
        scenes: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodOptional<z.ZodString>;
            narration: z.ZodOptional<z.ZodString>;
            frame_prompt: z.ZodOptional<z.ZodString>;
            frame_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            clip_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$loose>>;
        jobs: z.ZodArray<z.ZodObject<{
            stage: z.ZodOptional<z.ZodString>;
            status: z.ZodOptional<z.ZodString>;
            error: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$loose>>;
        output_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        subtitles_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        spent_usd: z.ZodOptional<z.ZodNumber>;
        story: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            status: z.ZodEnum<{
                failed: "failed";
                completed: "completed";
                queued: "queued";
                running: "running";
                interrupted: "interrupted";
            }>;
            step: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            output_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            subtitles_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            error: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$loose>>>;
        episode_outcome: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            phase: z.ZodEnum<{
                golden_three: "golden_three";
                free_escalation: "free_escalation";
                paywall_cliffhanger: "paywall_cliffhanger";
                central_loop: "central_loop";
                mid_twist: "mid_twist";
                climax: "climax";
                finale: "finale";
            }>;
            cycleBeat: z.ZodNullable<z.ZodEnum<{
                provocation: "provocation";
                humiliation_peak: "humiliation_peak";
                false_confirmation: "false_confirmation";
                face_slap: "face_slap";
            }>>;
            ending: z.ZodObject<{
                type: z.ZodEnum<{
                    "interrupted-reveal": "interrupted-reveal";
                    "incoming-threat": "incoming-threat";
                    "unexpected-arrival": "unexpected-arrival";
                    "impossible-choice": "impossible-choice";
                    "identity-flash": "identity-flash";
                    "public-humiliation-pending": "public-humiliation-pending";
                    "betrayal-glimpse": "betrayal-glimpse";
                }>;
                text: z.ZodString;
            }, z.core.$strict>;
            hooksOpened: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                description: z.ZodString;
            }, z.core.$strict>>;
            hooksTouched: z.ZodArray<z.ZodString>;
            hooksClosed: z.ZodArray<z.ZodString>;
        }, z.core.$strict>>>;
        episode_estimate: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            framesUsd: z.ZodNumber;
            clipsUsd: z.ZodNumber;
            totalUsd: z.ZodNumber;
            availableUsd: z.ZodNumber;
            fitsBudget: z.ZodBoolean;
            source: z.ZodString;
        }, z.core.$strict>>>;
        episode_portraits: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            characterId: z.ZodString;
            portrait: z.ZodObject<{
                engineProjectId: z.ZodString;
                fileName: z.ZodString;
                sha256: z.ZodString;
            }, z.core.$strict>;
        }, z.core.$strict>>>>;
    }, z.core.$loose>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: approve a stage at the revision that was shown. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoApproveContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/projects/:engineProjectId/approve";
    readonly paramsSchema: z.ZodObject<{
        engineProjectId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        stage: z.ZodEnum<{
            voice: "voice";
            frames: "frames";
            plan: "plan";
            final: "final";
            references: "references";
        }>;
        revision: z.ZodNumber;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        status: z.ZodString;
        revision: z.ZodNumber;
        scenes: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodOptional<z.ZodString>;
            narration: z.ZodOptional<z.ZodString>;
            frame_prompt: z.ZodOptional<z.ZodString>;
            frame_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            clip_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$loose>>;
        jobs: z.ZodArray<z.ZodObject<{
            stage: z.ZodOptional<z.ZodString>;
            status: z.ZodOptional<z.ZodString>;
            error: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$loose>>;
        output_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        subtitles_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        spent_usd: z.ZodOptional<z.ZodNumber>;
        story: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            status: z.ZodEnum<{
                failed: "failed";
                completed: "completed";
                queued: "queued";
                running: "running";
                interrupted: "interrupted";
            }>;
            step: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            output_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            subtitles_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            error: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$loose>>>;
        episode_outcome: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            phase: z.ZodEnum<{
                golden_three: "golden_three";
                free_escalation: "free_escalation";
                paywall_cliffhanger: "paywall_cliffhanger";
                central_loop: "central_loop";
                mid_twist: "mid_twist";
                climax: "climax";
                finale: "finale";
            }>;
            cycleBeat: z.ZodNullable<z.ZodEnum<{
                provocation: "provocation";
                humiliation_peak: "humiliation_peak";
                false_confirmation: "false_confirmation";
                face_slap: "face_slap";
            }>>;
            ending: z.ZodObject<{
                type: z.ZodEnum<{
                    "interrupted-reveal": "interrupted-reveal";
                    "incoming-threat": "incoming-threat";
                    "unexpected-arrival": "unexpected-arrival";
                    "impossible-choice": "impossible-choice";
                    "identity-flash": "identity-flash";
                    "public-humiliation-pending": "public-humiliation-pending";
                    "betrayal-glimpse": "betrayal-glimpse";
                }>;
                text: z.ZodString;
            }, z.core.$strict>;
            hooksOpened: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                description: z.ZodString;
            }, z.core.$strict>>;
            hooksTouched: z.ZodArray<z.ZodString>;
            hooksClosed: z.ZodArray<z.ZodString>;
        }, z.core.$strict>>>;
        episode_estimate: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            framesUsd: z.ZodNumber;
            clipsUsd: z.ZodNumber;
            totalUsd: z.ZodNumber;
            availableUsd: z.ZodNumber;
            fitsBudget: z.ZodBoolean;
            source: z.ZodString;
        }, z.core.$strict>>>;
        episode_portraits: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            characterId: z.ZodString;
            portrait: z.ZodObject<{
                engineProjectId: z.ZodString;
                fileName: z.ZodString;
                sha256: z.ZodString;
            }, z.core.$strict>;
        }, z.core.$strict>>>>;
    }, z.core.$loose>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: start a production stage (asynchronous, 202). Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoRunContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/projects/:engineProjectId/run";
    readonly paramsSchema: z.ZodObject<{
        engineProjectId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        stage: z.ZodEnum<{
            voice: "voice";
            frames: "frames";
            clips: "clips";
            assemble: "assemble";
            animatic: "animatic";
        }>;
        scene_ids: z.ZodOptional<z.ZodArray<z.ZodString>>;
        revision: z.ZodOptional<z.ZodNumber>;
        quote_id: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        status: z.ZodString;
        revision: z.ZodNumber;
        scenes: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodOptional<z.ZodString>;
            narration: z.ZodOptional<z.ZodString>;
            frame_prompt: z.ZodOptional<z.ZodString>;
            frame_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            clip_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$loose>>;
        jobs: z.ZodArray<z.ZodObject<{
            stage: z.ZodOptional<z.ZodString>;
            status: z.ZodOptional<z.ZodString>;
            error: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$loose>>;
        output_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        subtitles_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        spent_usd: z.ZodOptional<z.ZodNumber>;
        story: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            status: z.ZodEnum<{
                failed: "failed";
                completed: "completed";
                queued: "queued";
                running: "running";
                interrupted: "interrupted";
            }>;
            step: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            output_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            subtitles_url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            error: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$loose>>>;
        episode_outcome: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            phase: z.ZodEnum<{
                golden_three: "golden_three";
                free_escalation: "free_escalation";
                paywall_cliffhanger: "paywall_cliffhanger";
                central_loop: "central_loop";
                mid_twist: "mid_twist";
                climax: "climax";
                finale: "finale";
            }>;
            cycleBeat: z.ZodNullable<z.ZodEnum<{
                provocation: "provocation";
                humiliation_peak: "humiliation_peak";
                false_confirmation: "false_confirmation";
                face_slap: "face_slap";
            }>>;
            ending: z.ZodObject<{
                type: z.ZodEnum<{
                    "interrupted-reveal": "interrupted-reveal";
                    "incoming-threat": "incoming-threat";
                    "unexpected-arrival": "unexpected-arrival";
                    "impossible-choice": "impossible-choice";
                    "identity-flash": "identity-flash";
                    "public-humiliation-pending": "public-humiliation-pending";
                    "betrayal-glimpse": "betrayal-glimpse";
                }>;
                text: z.ZodString;
            }, z.core.$strict>;
            hooksOpened: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                description: z.ZodString;
            }, z.core.$strict>>;
            hooksTouched: z.ZodArray<z.ZodString>;
            hooksClosed: z.ZodArray<z.ZodString>;
        }, z.core.$strict>>>;
        episode_estimate: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            framesUsd: z.ZodNumber;
            clipsUsd: z.ZodNumber;
            totalUsd: z.ZodNumber;
            availableUsd: z.ZodNumber;
            fitsBudget: z.ZodBoolean;
            source: z.ZodString;
        }, z.core.$strict>>>;
        episode_portraits: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            characterId: z.ZodString;
            portrait: z.ZodObject<{
                engineProjectId: z.ZodString;
                fileName: z.ZodString;
                sha256: z.ZodString;
            }, z.core.$strict>;
        }, z.core.$strict>>>>;
    }, z.core.$loose>;
    readonly responseStatus: 202;
};
/**
 * cap-video -> engine: produce the story of a preset (voice, lip sync, graphic capture, montage) from the approved
 * regia. Asynchronous (202) and idempotent on `revision`; the state is read with GET project. Internal, INTERNAL_SECRET_HEADER.
 */
export declare const officinaVideoStoryContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/projects/:engineProjectId/story";
    readonly paramsSchema: z.ZodObject<{
        engineProjectId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        scenes: z.ZodArray<z.ZodObject<{
            text: z.ZodString;
            tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strict>>;
        graphicHtml: z.ZodString;
        footage: z.ZodOptional<z.ZodArray<z.ZodString>>;
        outro: z.ZodObject<{
            title: z.ZodString;
            line: z.ZodString;
        }, z.core.$strict>;
        resolution: z.ZodDefault<z.ZodEnum<{
            "480p": "480p";
            "720p": "720p";
            "1080p": "1080p";
        }>>;
        voice: z.ZodOptional<z.ZodString>;
        revision: z.ZodNumber;
    }, z.core.$strict>;
    readonly responseStatus: 202;
};
/**
 * cap-video -> engine: upper estimate of a story, before email 1. Same body as the story (validated by the same contract),
 * no side effect, nothing paid: answers the figure the story start compares with the budget. Internal, INTERNAL_SECRET_HEADER.
 */
export declare const officinaVideoStoryEstimateContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/projects/:engineProjectId/story/estimate";
    readonly paramsSchema: z.ZodObject<{
        engineProjectId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        scenes: z.ZodArray<z.ZodObject<{
            text: z.ZodString;
            tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strict>>;
        graphicHtml: z.ZodString;
        footage: z.ZodOptional<z.ZodArray<z.ZodString>>;
        outro: z.ZodObject<{
            title: z.ZodString;
            line: z.ZodString;
        }, z.core.$strict>;
        resolution: z.ZodDefault<z.ZodEnum<{
            "480p": "480p";
            "720p": "720p";
            "1080p": "1080p";
        }>>;
        voice: z.ZodOptional<z.ZodString>;
        revision: z.ZodNumber;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        estimateUsd: z.ZodNumber;
        voiceUsd: z.ZodNumber;
        lipSyncUsd: z.ZodNumber;
        estimatedSeconds: z.ZodNumber;
        characters: z.ZodNumber;
        availableUsd: z.ZodNumber;
        serverAvailableUsd: z.ZodNullable<z.ZodNumber>;
        fitsBudget: z.ZodBoolean;
        source: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: one media file of a project. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoMediaContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly pathSchema: z.ZodString;
};
/**
 * cap-video -> engine: add one shot to the footage archive. The body is the video itself (binary), the metadata and the
 * identity are in the query. Checks that are fast answer now (422 with the reason in `code`, e.g. a duplicate); the rest
 * runs in a job (202 + id), read with GET job. Internal, INTERNAL_SECRET_HEADER.
 */
export declare const officinaVideoFootageAddContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly rejectedSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodLiteral<"rejected">;
        code: z.ZodEnum<{
            doppione: "doppione";
            illeggibile: "illeggibile";
            troppo_corta: "troppo_corta";
            risoluzione_bassa: "risoluzione_bassa";
            senza_volto: "senza_volto";
            nessuna_scena: "nessuna_scena";
        }>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/footage";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        person: z.ZodString;
        place: z.ZodString;
        outfit: z.ZodString;
        group: z.ZodOptional<z.ZodString>;
        framing: z.ZodEnum<{
            largo: "largo";
            medio: "medio";
            stretto: "stretto";
        }>;
        note: z.ZodOptional<z.ZodString>;
        fileName: z.ZodString;
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly bodyMediaTypes: readonly ["video/mp4", "video/quicktime", "video/x-m4v"];
    readonly maxBodyBytes: number;
    readonly responseSchema: z.ZodObject<{
        jobId: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 202;
};
/** cap-video -> engine: state of one footage job. The job of another tenant is 404. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFootageJobGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/footage/jobs/:jobId";
    readonly paramsSchema: z.ZodObject<{
        jobId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
        status: z.ZodLiteral<"queued">;
        jobId: z.ZodString;
        fileName: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        status: z.ZodLiteral<"running">;
        jobId: z.ZodString;
        fileName: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        status: z.ZodLiteral<"completed">;
        footage: z.ZodObject<{
            id: z.ZodString;
            scenes: z.ZodNumber;
            durationSeconds: z.ZodNumber;
        }, z.core.$strict>;
        jobId: z.ZodString;
        fileName: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        status: z.ZodLiteral<"rejected">;
        code: z.ZodEnum<{
            doppione: "doppione";
            illeggibile: "illeggibile";
            troppo_corta: "troppo_corta";
            risoluzione_bassa: "risoluzione_bassa";
            senza_volto: "senza_volto";
            nessuna_scena: "nessuna_scena";
        }>;
        error: z.ZodString;
        jobId: z.ZodString;
        fileName: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        status: z.ZodLiteral<"failed">;
        error: z.ZodString;
        jobId: z.ZodString;
        fileName: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        status: z.ZodLiteral<"interrupted">;
        error: z.ZodString;
        jobId: z.ZodString;
        fileName: z.ZodString;
    }, z.core.$strict>], "status">;
    readonly responseStatus: 200;
};
/**
 * cap-video -> engine: the footage archive of one person of the tenant. A person without an archive is `shots: []`.
 * Internal, INTERNAL_SECRET_HEADER only.
 */
export declare const officinaVideoFootageListContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/footage";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        person: z.ZodString;
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        person: z.ZodString;
        shots: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            place: z.ZodString;
            outfit: z.ZodString;
            framing: z.ZodEnum<{
                largo: "largo";
                medio: "medio";
                stretto: "stretto";
            }>;
            group: z.ZodOptional<z.ZodString>;
            durationSeconds: z.ZodNumber;
            scenes: z.ZodNumber;
            sha256: z.ZodString;
            fileName: z.ZodString;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: model Create. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export declare const officinaVideoModelCreateContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/modelle";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        name: z.ZodString;
        description: z.ZodObject<{
            face: z.ZodString;
            body: z.ZodString;
            hair: z.ZodString;
        }, z.core.$strict>;
        generation: z.ZodObject<{
            model: z.ZodString;
            seed: z.ZodNullable<z.ZodNumber>;
            parameters: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                value: z.ZodString;
            }, z.core.$strict>>;
        }, z.core.$strict>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        versions: z.ZodArray<z.ZodObject<{
            version: z.ZodNumber;
            status: z.ZodEnum<{
                bozza: "bozza";
                approvata: "approvata";
                sostituita: "sostituita";
            }>;
            description: z.ZodObject<{
                face: z.ZodString;
                body: z.ZodString;
                hair: z.ZodString;
            }, z.core.$strict>;
            refs: z.ZodArray<z.ZodObject<{
                kind: z.ZodEnum<{
                    frontale: "frontale";
                    tre_quarti: "tre_quarti";
                    profilo: "profilo";
                    figura_intera: "figura_intera";
                }>;
                fileName: z.ZodString;
                sha256: z.ZodString;
                width: z.ZodNumber;
                height: z.ZodNumber;
                sizeBytes: z.ZodNumber;
            }, z.core.$strict>>;
            generation: z.ZodObject<{
                model: z.ZodString;
                seed: z.ZodNullable<z.ZodNumber>;
                parameters: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    value: z.ZodString;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            createdAt: z.ZodString;
            approvedAt: z.ZodNullable<z.ZodString>;
            digest: z.ZodString;
        }, z.core.$strict>>;
        currentVersion: z.ZodNullable<z.ZodNumber>;
        origin: z.ZodOptional<z.ZodEnum<{
            manuale: "manuale";
            parallel: "parallel";
        }>>;
        parallelRef: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            communityId: z.ZodString;
            characterId: z.ZodString;
            version: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>>;
    }, z.core.$strict>;
    readonly responseStatus: 201;
};
/** cap-video -> engine: model List. An empty scope returns models: []. Internal, INTERNAL_SECRET_HEADER only. */
export declare const officinaVideoModelListContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/modelle";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        models: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            identity: z.ZodObject<{
                agentId: z.ZodString;
                ownerId: z.ZodString;
                tenantId: z.ZodString;
            }, z.core.$strict>;
            versions: z.ZodArray<z.ZodObject<{
                version: z.ZodNumber;
                status: z.ZodEnum<{
                    bozza: "bozza";
                    approvata: "approvata";
                    sostituita: "sostituita";
                }>;
                description: z.ZodObject<{
                    face: z.ZodString;
                    body: z.ZodString;
                    hair: z.ZodString;
                }, z.core.$strict>;
                refs: z.ZodArray<z.ZodObject<{
                    kind: z.ZodEnum<{
                        frontale: "frontale";
                        tre_quarti: "tre_quarti";
                        profilo: "profilo";
                        figura_intera: "figura_intera";
                    }>;
                    fileName: z.ZodString;
                    sha256: z.ZodString;
                    width: z.ZodNumber;
                    height: z.ZodNumber;
                    sizeBytes: z.ZodNumber;
                }, z.core.$strict>>;
                generation: z.ZodObject<{
                    model: z.ZodString;
                    seed: z.ZodNullable<z.ZodNumber>;
                    parameters: z.ZodArray<z.ZodObject<{
                        name: z.ZodString;
                        value: z.ZodString;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                createdAt: z.ZodString;
                approvedAt: z.ZodNullable<z.ZodString>;
                digest: z.ZodString;
            }, z.core.$strict>>;
            currentVersion: z.ZodNullable<z.ZodNumber>;
            origin: z.ZodOptional<z.ZodEnum<{
                manuale: "manuale";
                parallel: "parallel";
            }>>;
            parallelRef: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                communityId: z.ZodString;
                characterId: z.ZodString;
                version: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>>;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: model Get. A model belonging to another tenant or agent is 404. Internal, INTERNAL_SECRET_HEADER only. */
export declare const officinaVideoModelGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/modelle/:modelId";
    readonly paramsSchema: z.ZodObject<{
        modelId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        versions: z.ZodArray<z.ZodObject<{
            version: z.ZodNumber;
            status: z.ZodEnum<{
                bozza: "bozza";
                approvata: "approvata";
                sostituita: "sostituita";
            }>;
            description: z.ZodObject<{
                face: z.ZodString;
                body: z.ZodString;
                hair: z.ZodString;
            }, z.core.$strict>;
            refs: z.ZodArray<z.ZodObject<{
                kind: z.ZodEnum<{
                    frontale: "frontale";
                    tre_quarti: "tre_quarti";
                    profilo: "profilo";
                    figura_intera: "figura_intera";
                }>;
                fileName: z.ZodString;
                sha256: z.ZodString;
                width: z.ZodNumber;
                height: z.ZodNumber;
                sizeBytes: z.ZodNumber;
            }, z.core.$strict>>;
            generation: z.ZodObject<{
                model: z.ZodString;
                seed: z.ZodNullable<z.ZodNumber>;
                parameters: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    value: z.ZodString;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            createdAt: z.ZodString;
            approvedAt: z.ZodNullable<z.ZodString>;
            digest: z.ZodString;
        }, z.core.$strict>>;
        currentVersion: z.ZodNullable<z.ZodNumber>;
        origin: z.ZodOptional<z.ZodEnum<{
            manuale: "manuale";
            parallel: "parallel";
        }>>;
        parallelRef: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            communityId: z.ZodString;
            characterId: z.ZodString;
            version: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/**
 * cap-video -> engine: compose an outfit in the imported character's style, without creating a resource.
 * Errors use VideoEngineErrorSchema.code: non_da_parallel, richiesta_non_valida, modello_non_trovato.
 * A model belonging to another tenant or agent is 404. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only.
 */
export declare const officinaVideoModelOutfitStyleContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/modelle/:modelId/abito-stile";
    readonly paramsSchema: z.ZodObject<{
        modelId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        request: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        description: z.ZodString;
        constraints: z.ZodArray<z.ZodString>;
        rules: z.ZodEnum<{
            complete: "complete";
            senza_regole: "senza_regole";
            senza_stile: "senza_stile";
        }>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: model VersionCreate. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export declare const officinaVideoModelVersionCreateContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/modelle/:modelId/versioni";
    readonly paramsSchema: z.ZodObject<{
        modelId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        description: z.ZodObject<{
            face: z.ZodString;
            body: z.ZodString;
            hair: z.ZodString;
        }, z.core.$strict>;
        generation: z.ZodObject<{
            model: z.ZodString;
            seed: z.ZodNullable<z.ZodNumber>;
            parameters: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                value: z.ZodString;
            }, z.core.$strict>>;
        }, z.core.$strict>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        version: z.ZodNumber;
        status: z.ZodEnum<{
            bozza: "bozza";
            approvata: "approvata";
            sostituita: "sostituita";
        }>;
        description: z.ZodObject<{
            face: z.ZodString;
            body: z.ZodString;
            hair: z.ZodString;
        }, z.core.$strict>;
        refs: z.ZodArray<z.ZodObject<{
            kind: z.ZodEnum<{
                frontale: "frontale";
                tre_quarti: "tre_quarti";
                profilo: "profilo";
                figura_intera: "figura_intera";
            }>;
            fileName: z.ZodString;
            sha256: z.ZodString;
            width: z.ZodNumber;
            height: z.ZodNumber;
            sizeBytes: z.ZodNumber;
        }, z.core.$strict>>;
        generation: z.ZodObject<{
            model: z.ZodString;
            seed: z.ZodNullable<z.ZodNumber>;
            parameters: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                value: z.ZodString;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        createdAt: z.ZodString;
        approvedAt: z.ZodNullable<z.ZodString>;
        digest: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 201;
};
/** cap-video -> engine: model RefAdd. The image is binary; identity and kind are in the query. Internal, INTERNAL_SECRET_HEADER only. */
export declare const officinaVideoModelRefAddContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/modelle/:modelId/versioni/:version/riferimenti";
    readonly paramsSchema: z.ZodObject<{
        modelId: z.ZodString;
        version: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        kind: z.ZodEnum<{
            frontale: "frontale";
            tre_quarti: "tre_quarti";
            profilo: "profilo";
            figura_intera: "figura_intera";
        }>;
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly bodyMediaTypes: readonly ["image/png", "image/jpeg"];
    readonly maxBodyBytes: number;
    readonly responseSchema: z.ZodObject<{
        version: z.ZodNumber;
        status: z.ZodEnum<{
            bozza: "bozza";
            approvata: "approvata";
            sostituita: "sostituita";
        }>;
        description: z.ZodObject<{
            face: z.ZodString;
            body: z.ZodString;
            hair: z.ZodString;
        }, z.core.$strict>;
        refs: z.ZodArray<z.ZodObject<{
            kind: z.ZodEnum<{
                frontale: "frontale";
                tre_quarti: "tre_quarti";
                profilo: "profilo";
                figura_intera: "figura_intera";
            }>;
            fileName: z.ZodString;
            sha256: z.ZodString;
            width: z.ZodNumber;
            height: z.ZodNumber;
            sizeBytes: z.ZodNumber;
        }, z.core.$strict>>;
        generation: z.ZodObject<{
            model: z.ZodString;
            seed: z.ZodNullable<z.ZodNumber>;
            parameters: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                value: z.ZodString;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        createdAt: z.ZodString;
        approvedAt: z.ZodNullable<z.ZodString>;
        digest: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: model RefGet. The response is a binary image. Internal, INTERNAL_SECRET_HEADER only. */
export declare const officinaVideoModelRefGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/modelle/:modelId/versioni/:version/riferimenti/:kind";
    readonly paramsSchema: z.ZodObject<{
        modelId: z.ZodString;
        version: z.ZodString;
        kind: z.ZodEnum<{
            frontale: "frontale";
            tre_quarti: "tre_quarti";
            profilo: "profilo";
            figura_intera: "figura_intera";
        }>;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseMediaTypes: readonly ["image/png", "image/jpeg"];
    readonly responseStatus: 200;
};
/** cap-video -> engine: model Approve. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export declare const officinaVideoModelApproveContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/modelle/:modelId/versioni/:version/approva";
    readonly paramsSchema: z.ZodObject<{
        modelId: z.ZodString;
        version: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        digest: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        version: z.ZodNumber;
        status: z.ZodEnum<{
            bozza: "bozza";
            approvata: "approvata";
            sostituita: "sostituita";
        }>;
        description: z.ZodObject<{
            face: z.ZodString;
            body: z.ZodString;
            hair: z.ZodString;
        }, z.core.$strict>;
        refs: z.ZodArray<z.ZodObject<{
            kind: z.ZodEnum<{
                frontale: "frontale";
                tre_quarti: "tre_quarti";
                profilo: "profilo";
                figura_intera: "figura_intera";
            }>;
            fileName: z.ZodString;
            sha256: z.ZodString;
            width: z.ZodNumber;
            height: z.ZodNumber;
            sizeBytes: z.ZodNumber;
        }, z.core.$strict>>;
        generation: z.ZodObject<{
            model: z.ZodString;
            seed: z.ZodNullable<z.ZodNumber>;
            parameters: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                value: z.ZodString;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        createdAt: z.ZodString;
        approvedAt: z.ZodNullable<z.ZodString>;
        digest: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: environment Create. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export declare const officinaVideoEnvironmentCreateContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/ambienti";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        name: z.ZodString;
        kind: z.ZodEnum<{
            studio: "studio";
            esterno: "esterno";
            documentario: "documentario";
        }>;
        description: z.ZodObject<{
            room: z.ZodString;
            furniture: z.ZodString;
            light: z.ZodString;
        }, z.core.$strict>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        kind: z.ZodEnum<{
            studio: "studio";
            esterno: "esterno";
            documentario: "documentario";
        }>;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        versions: z.ZodArray<z.ZodObject<{
            number: z.ZodNumber;
            status: z.ZodEnum<{
                bozza: "bozza";
                approvata: "approvata";
                sostituita: "sostituita";
            }>;
            description: z.ZodObject<{
                room: z.ZodString;
                furniture: z.ZodString;
                light: z.ZodString;
            }, z.core.$strict>;
            angles: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                framing: z.ZodString;
                imagePath: z.ZodString;
                sha256: z.ZodString;
            }, z.core.$strict>>;
            createdAt: z.ZodString;
            approvedAt: z.ZodNullable<z.ZodString>;
            digest: z.ZodString;
        }, z.core.$strict>>;
        currentVersion: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    readonly responseStatus: 201;
};
/** cap-video -> engine: environment List. An empty scope returns environments: []. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export declare const officinaVideoEnvironmentListContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/ambienti";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        environments: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            kind: z.ZodEnum<{
                studio: "studio";
                esterno: "esterno";
                documentario: "documentario";
            }>;
            identity: z.ZodObject<{
                agentId: z.ZodString;
                ownerId: z.ZodString;
                tenantId: z.ZodString;
            }, z.core.$strict>;
            versions: z.ZodArray<z.ZodObject<{
                number: z.ZodNumber;
                status: z.ZodEnum<{
                    bozza: "bozza";
                    approvata: "approvata";
                    sostituita: "sostituita";
                }>;
                description: z.ZodObject<{
                    room: z.ZodString;
                    furniture: z.ZodString;
                    light: z.ZodString;
                }, z.core.$strict>;
                angles: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    framing: z.ZodString;
                    imagePath: z.ZodString;
                    sha256: z.ZodString;
                }, z.core.$strict>>;
                createdAt: z.ZodString;
                approvedAt: z.ZodNullable<z.ZodString>;
                digest: z.ZodString;
            }, z.core.$strict>>;
            currentVersion: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: environment Get. An environment of another tenant or agent is 404. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export declare const officinaVideoEnvironmentGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/ambienti/:environmentId";
    readonly paramsSchema: z.ZodObject<{
        environmentId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        kind: z.ZodEnum<{
            studio: "studio";
            esterno: "esterno";
            documentario: "documentario";
        }>;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        versions: z.ZodArray<z.ZodObject<{
            number: z.ZodNumber;
            status: z.ZodEnum<{
                bozza: "bozza";
                approvata: "approvata";
                sostituita: "sostituita";
            }>;
            description: z.ZodObject<{
                room: z.ZodString;
                furniture: z.ZodString;
                light: z.ZodString;
            }, z.core.$strict>;
            angles: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                framing: z.ZodString;
                imagePath: z.ZodString;
                sha256: z.ZodString;
            }, z.core.$strict>>;
            createdAt: z.ZodString;
            approvedAt: z.ZodNullable<z.ZodString>;
            digest: z.ZodString;
        }, z.core.$strict>>;
        currentVersion: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: environment VersionCreate. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export declare const officinaVideoEnvironmentVersionCreateContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/ambienti/:environmentId/versioni";
    readonly paramsSchema: z.ZodObject<{
        environmentId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        description: z.ZodObject<{
            room: z.ZodString;
            furniture: z.ZodString;
            light: z.ZodString;
        }, z.core.$strict>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        number: z.ZodNumber;
        status: z.ZodEnum<{
            bozza: "bozza";
            approvata: "approvata";
            sostituita: "sostituita";
        }>;
        description: z.ZodObject<{
            room: z.ZodString;
            furniture: z.ZodString;
            light: z.ZodString;
        }, z.core.$strict>;
        angles: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            framing: z.ZodString;
            imagePath: z.ZodString;
            sha256: z.ZodString;
        }, z.core.$strict>>;
        createdAt: z.ZodString;
        approvedAt: z.ZodNullable<z.ZodString>;
        digest: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 201;
};
/** cap-video -> engine: environment AngleAdd. The generation happens inside the call. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export declare const officinaVideoEnvironmentAngleAddContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/ambienti/:environmentId/versioni/:version/angolazioni";
    readonly paramsSchema: z.ZodObject<{
        environmentId: z.ZodString;
        version: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        projectId: z.ZodString;
        name: z.ZodString;
        framing: z.ZodString;
        modelId: z.ZodNullable<z.ZodString>;
        maxCostUsd: z.ZodNumber;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        number: z.ZodNumber;
        status: z.ZodEnum<{
            bozza: "bozza";
            approvata: "approvata";
            sostituita: "sostituita";
        }>;
        description: z.ZodObject<{
            room: z.ZodString;
            furniture: z.ZodString;
            light: z.ZodString;
        }, z.core.$strict>;
        angles: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            framing: z.ZodString;
            imagePath: z.ZodString;
            sha256: z.ZodString;
        }, z.core.$strict>>;
        createdAt: z.ZodString;
        approvedAt: z.ZodNullable<z.ZodString>;
        digest: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 201;
};
/** cap-video -> engine: environment AngleGet. The response is a binary image. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export declare const officinaVideoEnvironmentAngleGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/ambienti/:environmentId/versioni/:version/angolazioni/:angle";
    readonly paramsSchema: z.ZodObject<{
        environmentId: z.ZodString;
        version: z.ZodString;
        angle: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseMediaTypes: readonly ["image/png", "image/jpeg"];
    readonly responseStatus: 200;
};
/** cap-video -> engine: environment Approve. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export declare const officinaVideoEnvironmentApproveContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/ambienti/:environmentId/versioni/:version/approva";
    readonly paramsSchema: z.ZodObject<{
        environmentId: z.ZodString;
        version: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        digest: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        number: z.ZodNumber;
        status: z.ZodEnum<{
            bozza: "bozza";
            approvata: "approvata";
            sostituita: "sostituita";
        }>;
        description: z.ZodObject<{
            room: z.ZodString;
            furniture: z.ZodString;
            light: z.ZodString;
        }, z.core.$strict>;
        angles: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            framing: z.ZodString;
            imagePath: z.ZodString;
            sha256: z.ZodString;
        }, z.core.$strict>>;
        createdAt: z.ZodString;
        approvedAt: z.ZodNullable<z.ZodString>;
        digest: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: create a production from the approved model and binary look image. */
export declare const officinaVideoModelProductionCreateContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/produzioni-modella";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        videoProjectId: z.ZodString;
        modelId: z.ZodString;
        modelVersion: z.ZodString;
        purpose: z.ZodString;
        name: z.ZodString;
        durationSeconds: z.ZodString;
        budgetUsd: z.ZodString;
        fileName: z.ZodString;
        lookNote: z.ZodOptional<z.ZodString>;
        environmentId: z.ZodOptional<z.ZodString>;
        environmentVersion: z.ZodOptional<z.ZodString>;
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly bodyMediaTypes: readonly ["image/png", "image/jpeg"];
    readonly maxBodyBytes: number;
    readonly responseSchema: z.ZodObject<{
        engineProjectId: z.ZodString;
        lookSha256: z.ZodString;
        modelDigest: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 201;
};
/** cap-video -> engine: create an outfit-change production from the person's own video (binary body). */
export declare const officinaVideoOutfitProductionCreateContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/produzioni-abito";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        videoProjectId: z.ZodString;
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        model: z.ZodEnum<{
            "kling-4-edit": "kling-4-edit";
            "happy-horse": "happy-horse";
            "kling-o1-edit": "kling-o1-edit";
        }>;
        resolution: z.ZodEnum<{
            "720p": "720p";
            "1080p": "1080p";
        }>;
        budgetUsd: z.ZodString;
        fileName: z.ZodString;
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly bodyMediaTypes: readonly ["video/mp4", "video/quicktime"];
    readonly maxBodyBytes: number;
    readonly responseSchema: z.ZodObject<{
        engineProjectId: z.ZodString;
        sourceSha256: z.ZodString;
        durationSeconds: z.ZodNumber;
    }, z.core.$strict>;
    readonly responseStatus: 201;
};
/** cap-video -> engine: model production RegiaApply. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoModelRegiaApplyContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/projects/:engineProjectId/regia-modella";
    readonly paramsSchema: z.ZodObject<{
        engineProjectId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        version: z.ZodLiteral<2>;
        shots: z.ZodArray<z.ZodObject<{
            title: z.ZodString;
            location: z.ZodString;
            environment: z.ZodString;
            interior: z.ZodBoolean;
            action: z.ZodString;
            camera: z.ZodString;
            wardrobe: z.ZodEnum<{
                base: "base";
                look: "look";
            }>;
            durationSeconds: z.ZodNumber;
        }, z.core.$strict>>;
        outfitNote: z.ZodOptional<z.ZodString>;
        caption: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        modelId: z.ZodString;
        modelVersion: z.ZodNumber;
        modelDigest: z.ZodString;
        lookSha256: z.ZodString;
        purpose: z.ZodString;
        regiaApplied: z.ZodBoolean;
        frame: z.ZodObject<{
            status: z.ZodEnum<{
                in_corso: "in_corso";
                fallito: "fallito";
                assente: "assente";
                pronto: "pronto";
            }>;
            frameUrl: z.ZodNullable<z.ZodString>;
            frameSha256: z.ZodNullable<z.ZodString>;
            similarity: z.ZodNullable<z.ZodObject<{
                outcome: z.ZodEnum<{
                    ok: "ok";
                    da_rivedere: "da_rivedere";
                    respinto: "respinto";
                }>;
                reason: z.ZodEnum<{
                    confermata: "confermata";
                    sotto_soglia: "sotto_soglia";
                    volto_non_rilevato: "volto_non_rilevato";
                    modello_non_disponibile: "modello_non_disponibile";
                    riferimenti_insufficienti: "riferimenti_insufficienti";
                }>;
                score: z.ZodNullable<z.ZodNumber>;
                threshold: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            approvedAt: z.ZodNullable<z.ZodString>;
            approvedBy: z.ZodNullable<z.ZodLiteral<"persona">>;
            reviewConfirmed: z.ZodBoolean;
            error: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: model production State. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoModelStateContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/projects/:engineProjectId/modella";
    readonly paramsSchema: z.ZodObject<{
        engineProjectId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        modelId: z.ZodString;
        modelVersion: z.ZodNumber;
        modelDigest: z.ZodString;
        lookSha256: z.ZodString;
        purpose: z.ZodString;
        regiaApplied: z.ZodBoolean;
        frame: z.ZodObject<{
            status: z.ZodEnum<{
                in_corso: "in_corso";
                fallito: "fallito";
                assente: "assente";
                pronto: "pronto";
            }>;
            frameUrl: z.ZodNullable<z.ZodString>;
            frameSha256: z.ZodNullable<z.ZodString>;
            similarity: z.ZodNullable<z.ZodObject<{
                outcome: z.ZodEnum<{
                    ok: "ok";
                    da_rivedere: "da_rivedere";
                    respinto: "respinto";
                }>;
                reason: z.ZodEnum<{
                    confermata: "confermata";
                    sotto_soglia: "sotto_soglia";
                    volto_non_rilevato: "volto_non_rilevato";
                    modello_non_disponibile: "modello_non_disponibile";
                    riferimenti_insufficienti: "riferimenti_insufficienti";
                }>;
                score: z.ZodNullable<z.ZodNumber>;
                threshold: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            approvedAt: z.ZodNullable<z.ZodString>;
            approvedBy: z.ZodNullable<z.ZodLiteral<"persona">>;
            reviewConfirmed: z.ZodBoolean;
            error: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: model production Frame. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoModelFrameContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/projects/:engineProjectId/frame-campione";
    readonly paramsSchema: z.ZodObject<{
        engineProjectId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        revision: z.ZodNumber;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        modelId: z.ZodString;
        modelVersion: z.ZodNumber;
        modelDigest: z.ZodString;
        lookSha256: z.ZodString;
        purpose: z.ZodString;
        regiaApplied: z.ZodBoolean;
        frame: z.ZodObject<{
            status: z.ZodEnum<{
                in_corso: "in_corso";
                fallito: "fallito";
                assente: "assente";
                pronto: "pronto";
            }>;
            frameUrl: z.ZodNullable<z.ZodString>;
            frameSha256: z.ZodNullable<z.ZodString>;
            similarity: z.ZodNullable<z.ZodObject<{
                outcome: z.ZodEnum<{
                    ok: "ok";
                    da_rivedere: "da_rivedere";
                    respinto: "respinto";
                }>;
                reason: z.ZodEnum<{
                    confermata: "confermata";
                    sotto_soglia: "sotto_soglia";
                    volto_non_rilevato: "volto_non_rilevato";
                    modello_non_disponibile: "modello_non_disponibile";
                    riferimenti_insufficienti: "riferimenti_insufficienti";
                }>;
                score: z.ZodNullable<z.ZodNumber>;
                threshold: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            approvedAt: z.ZodNullable<z.ZodString>;
            approvedBy: z.ZodNullable<z.ZodLiteral<"persona">>;
            reviewConfirmed: z.ZodBoolean;
            error: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>;
    }, z.core.$strict>;
    readonly responseStatus: 202;
};
/** cap-video -> engine: model production FrameApprove. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoModelFrameApproveContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/projects/:engineProjectId/frame-campione/approva";
    readonly paramsSchema: z.ZodObject<{
        engineProjectId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        revision: z.ZodNumber;
        frameSha256: z.ZodString;
        confirmReview: z.ZodBoolean;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        modelId: z.ZodString;
        modelVersion: z.ZodNumber;
        modelDigest: z.ZodString;
        lookSha256: z.ZodString;
        purpose: z.ZodString;
        regiaApplied: z.ZodBoolean;
        frame: z.ZodObject<{
            status: z.ZodEnum<{
                in_corso: "in_corso";
                fallito: "fallito";
                assente: "assente";
                pronto: "pronto";
            }>;
            frameUrl: z.ZodNullable<z.ZodString>;
            frameSha256: z.ZodNullable<z.ZodString>;
            similarity: z.ZodNullable<z.ZodObject<{
                outcome: z.ZodEnum<{
                    ok: "ok";
                    da_rivedere: "da_rivedere";
                    respinto: "respinto";
                }>;
                reason: z.ZodEnum<{
                    confermata: "confermata";
                    sotto_soglia: "sotto_soglia";
                    volto_non_rilevato: "volto_non_rilevato";
                    modello_non_disponibile: "modello_non_disponibile";
                    riferimenti_insufficienti: "riferimenti_insufficienti";
                }>;
                score: z.ZodNullable<z.ZodNumber>;
                threshold: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            approvedAt: z.ZodNullable<z.ZodString>;
            approvedBy: z.ZodNullable<z.ZodLiteral<"persona">>;
            reviewConfirmed: z.ZodBoolean;
            error: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: start a preset from an example video (URL). Identity in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoPresetFromVideoStartContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/preset-da-video";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        url: z.ZodString;
        name: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        jobId: z.ZodString;
        status: z.ZodEnum<{
            failed: "failed";
            done: "done";
            queued: "queued";
            downloading: "downloading";
            analyzing: "analyzing";
        }>;
        presetId: z.ZodNullable<z.ZodString>;
        code: z.ZodNullable<z.ZodString>;
        error: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 202;
};
/** cap-video -> engine: state of one preset job. The job of another tenant is 404. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoPresetFromVideoJobGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/preset-da-video/jobs/:jobId";
    readonly paramsSchema: z.ZodObject<{
        jobId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        jobId: z.ZodString;
        status: z.ZodEnum<{
            failed: "failed";
            done: "done";
            queued: "queued";
            downloading: "downloading";
            analyzing: "analyzing";
        }>;
        presetId: z.ZodNullable<z.ZodString>;
        code: z.ZodNullable<z.ZodString>;
        error: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: the presets of the tenant. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoUserPresetListContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/preset-utente";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        presets: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            identity: z.ZodObject<{
                agentId: z.ZodString;
                ownerId: z.ZodString;
                tenantId: z.ZodString;
            }, z.core.$strict>;
            status: z.ZodEnum<{
                bozza: "bozza";
                salvato: "salvato";
            }>;
            revision: z.ZodNumber;
            basedOn: z.ZodDefault<z.ZodString>;
            source: z.ZodObject<{
                durationSeconds: z.ZodNumber;
                aspectRatio: z.ZodEnum<{
                    "9:16": "9:16";
                    "16:9": "16:9";
                    "1:1": "1:1";
                }>;
                sceneCount: z.ZodNumber;
            }, z.core.$strict>;
            scenes: z.ZodArray<z.ZodObject<{
                index: z.ZodNumber;
                durationSeconds: z.ZodNumber;
                framing: z.ZodEnum<{
                    largo: "largo";
                    medio: "medio";
                    stretto: "stretto";
                }>;
                movement: z.ZodEnum<{
                    fissa: "fissa";
                    "push-in": "push-in";
                    "pull-out": "pull-out";
                    panoramica: "panoramica";
                }>;
                transitionIn: z.ZodEnum<{
                    taglio: "taglio";
                    dissolvenza: "dissolvenza";
                    "dissolvenza-nero": "dissolvenza-nero";
                    scorrimento: "scorrimento";
                    zoom: "zoom";
                }>;
                role: z.ZodEnum<{
                    gancio: "gancio";
                    contesto: "contesto";
                    info: "info";
                    prova: "prova";
                    svolta: "svolta";
                    conclusione: "conclusione";
                    invito: "invito";
                    atmosfera: "atmosfera";
                }>;
                roleSource: z.ZodEnum<{
                    stimato: "stimato";
                    corretto: "corretto";
                }>;
            }, z.core.$strict>>;
            createdAt: z.ZodString;
            updatedAt: z.ZodString;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: one preset of the tenant. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoUserPresetGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/preset-utente/:presetId";
    readonly paramsSchema: z.ZodObject<{
        presetId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        status: z.ZodEnum<{
            bozza: "bozza";
            salvato: "salvato";
        }>;
        revision: z.ZodNumber;
        basedOn: z.ZodDefault<z.ZodString>;
        source: z.ZodObject<{
            durationSeconds: z.ZodNumber;
            aspectRatio: z.ZodEnum<{
                "9:16": "9:16";
                "16:9": "16:9";
                "1:1": "1:1";
            }>;
            sceneCount: z.ZodNumber;
        }, z.core.$strict>;
        scenes: z.ZodArray<z.ZodObject<{
            index: z.ZodNumber;
            durationSeconds: z.ZodNumber;
            framing: z.ZodEnum<{
                largo: "largo";
                medio: "medio";
                stretto: "stretto";
            }>;
            movement: z.ZodEnum<{
                fissa: "fissa";
                "push-in": "push-in";
                "pull-out": "pull-out";
                panoramica: "panoramica";
            }>;
            transitionIn: z.ZodEnum<{
                taglio: "taglio";
                dissolvenza: "dissolvenza";
                "dissolvenza-nero": "dissolvenza-nero";
                scorrimento: "scorrimento";
                zoom: "zoom";
            }>;
            role: z.ZodEnum<{
                gancio: "gancio";
                contesto: "contesto";
                info: "info";
                prova: "prova";
                svolta: "svolta";
                conclusione: "conclusione";
                invito: "invito";
                atmosfera: "atmosfera";
            }>;
            roleSource: z.ZodEnum<{
                stimato: "stimato";
                corretto: "corretto";
            }>;
        }, z.core.$strict>>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: save the user's correction of a preset (status becomes `salvato`). Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoUserPresetSaveContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/preset-utente/:presetId";
    readonly paramsSchema: z.ZodObject<{
        presetId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        revision: z.ZodNumber;
        name: z.ZodString;
        basedOn: z.ZodString;
        scenes: z.ZodArray<z.ZodObject<{
            index: z.ZodNumber;
            durationSeconds: z.ZodNumber;
            framing: z.ZodEnum<{
                largo: "largo";
                medio: "medio";
                stretto: "stretto";
            }>;
            movement: z.ZodEnum<{
                fissa: "fissa";
                "push-in": "push-in";
                "pull-out": "pull-out";
                panoramica: "panoramica";
            }>;
            transitionIn: z.ZodEnum<{
                taglio: "taglio";
                dissolvenza: "dissolvenza";
                "dissolvenza-nero": "dissolvenza-nero";
                scorrimento: "scorrimento";
                zoom: "zoom";
            }>;
            role: z.ZodEnum<{
                gancio: "gancio";
                contesto: "contesto";
                info: "info";
                prova: "prova";
                svolta: "svolta";
                conclusione: "conclusione";
                invito: "invito";
                atmosfera: "atmosfera";
            }>;
            roleSource: z.ZodEnum<{
                stimato: "stimato";
                corretto: "corretto";
            }>;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        status: z.ZodEnum<{
            bozza: "bozza";
            salvato: "salvato";
        }>;
        revision: z.ZodNumber;
        basedOn: z.ZodDefault<z.ZodString>;
        source: z.ZodObject<{
            durationSeconds: z.ZodNumber;
            aspectRatio: z.ZodEnum<{
                "9:16": "9:16";
                "16:9": "16:9";
                "1:1": "1:1";
            }>;
            sceneCount: z.ZodNumber;
        }, z.core.$strict>;
        scenes: z.ZodArray<z.ZodObject<{
            index: z.ZodNumber;
            durationSeconds: z.ZodNumber;
            framing: z.ZodEnum<{
                largo: "largo";
                medio: "medio";
                stretto: "stretto";
            }>;
            movement: z.ZodEnum<{
                fissa: "fissa";
                "push-in": "push-in";
                "pull-out": "pull-out";
                panoramica: "panoramica";
            }>;
            transitionIn: z.ZodEnum<{
                taglio: "taglio";
                dissolvenza: "dissolvenza";
                "dissolvenza-nero": "dissolvenza-nero";
                scorrimento: "scorrimento";
                zoom: "zoom";
            }>;
            role: z.ZodEnum<{
                gancio: "gancio";
                contesto: "contesto";
                info: "info";
                prova: "prova";
                svolta: "svolta";
                conclusione: "conclusione";
                invito: "invito";
                atmosfera: "atmosfera";
            }>;
            roleSource: z.ZodEnum<{
                stimato: "stimato";
                corretto: "corretto";
            }>;
        }, z.core.$strict>>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project Create. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongCreateContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/lunghi";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        name: z.ZodString;
        family: z.ZodEnum<{
            essay: "essay";
            podcast: "podcast";
            brand: "brand";
            microdrama: "microdrama";
        }>;
        presetId: z.ZodString;
        aspectRatio: z.ZodEnum<{
            "9:16": "9:16";
            "16:9": "16:9";
            "1:1": "1:1";
        }>;
        durationSeconds: z.ZodNumber;
        modelId: z.ZodNullable<z.ZodString>;
        brief: z.ZodString;
        budgetUsd: z.ZodNumber;
        environmentId: z.ZodOptional<z.ZodString>;
        environmentVersion: z.ZodOptional<z.ZodNumber>;
        followsProjectId: z.ZodOptional<z.ZodString>;
        requestedBy: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        steps: z.ZodArray<z.ZodObject<{
            step: z.ZodEnum<{
                video: "video";
                ricerca: "ricerca";
                bozza: "bozza";
                capitoli: "capitoli";
                fotogrammi: "fotogrammi";
            }>;
            status: z.ZodEnum<{
                "da-fare": "da-fare";
                "in-corso": "in-corso";
                "da-approvare": "da-approvare";
                approvato: "approvato";
                fallito: "fallito";
            }>;
        }, z.core.$strict>>;
        createdAt: z.ZodString;
        name: z.ZodString;
        family: z.ZodEnum<{
            essay: "essay";
            podcast: "podcast";
            brand: "brand";
            microdrama: "microdrama";
        }>;
        presetId: z.ZodString;
        aspectRatio: z.ZodEnum<{
            "9:16": "9:16";
            "16:9": "16:9";
            "1:1": "1:1";
        }>;
        durationSeconds: z.ZodNumber;
        modelId: z.ZodNullable<z.ZodString>;
        brief: z.ZodString;
        budgetUsd: z.ZodNumber;
        environmentId: z.ZodOptional<z.ZodString>;
        environmentVersion: z.ZodOptional<z.ZodNumber>;
        followsProjectId: z.ZodOptional<z.ZodString>;
        id: z.ZodString;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
    }, z.core.$strict>;
    readonly responseStatus: 201;
};
/** cap-video -> engine: long project List. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongListContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/lunghi";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        projects: z.ZodArray<z.ZodObject<{
            steps: z.ZodArray<z.ZodObject<{
                step: z.ZodEnum<{
                    video: "video";
                    ricerca: "ricerca";
                    bozza: "bozza";
                    capitoli: "capitoli";
                    fotogrammi: "fotogrammi";
                }>;
                status: z.ZodEnum<{
                    "da-fare": "da-fare";
                    "in-corso": "in-corso";
                    "da-approvare": "da-approvare";
                    approvato: "approvato";
                    fallito: "fallito";
                }>;
            }, z.core.$strict>>;
            createdAt: z.ZodString;
            name: z.ZodString;
            family: z.ZodEnum<{
                essay: "essay";
                podcast: "podcast";
                brand: "brand";
                microdrama: "microdrama";
            }>;
            presetId: z.ZodString;
            aspectRatio: z.ZodEnum<{
                "9:16": "9:16";
                "16:9": "16:9";
                "1:1": "1:1";
            }>;
            durationSeconds: z.ZodNumber;
            modelId: z.ZodNullable<z.ZodString>;
            brief: z.ZodString;
            budgetUsd: z.ZodNumber;
            environmentId: z.ZodOptional<z.ZodString>;
            environmentVersion: z.ZodOptional<z.ZodNumber>;
            followsProjectId: z.ZodOptional<z.ZodString>;
            id: z.ZodString;
            identity: z.ZodObject<{
                agentId: z.ZodString;
                ownerId: z.ZodString;
                tenantId: z.ZodString;
            }, z.core.$strict>;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project Get. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/lunghi/:projectId";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        steps: z.ZodArray<z.ZodObject<{
            step: z.ZodEnum<{
                video: "video";
                ricerca: "ricerca";
                bozza: "bozza";
                capitoli: "capitoli";
                fotogrammi: "fotogrammi";
            }>;
            status: z.ZodEnum<{
                "da-fare": "da-fare";
                "in-corso": "in-corso";
                "da-approvare": "da-approvare";
                approvato: "approvato";
                fallito: "fallito";
            }>;
        }, z.core.$strict>>;
        createdAt: z.ZodString;
        name: z.ZodString;
        family: z.ZodEnum<{
            essay: "essay";
            podcast: "podcast";
            brand: "brand";
            microdrama: "microdrama";
        }>;
        presetId: z.ZodString;
        aspectRatio: z.ZodEnum<{
            "9:16": "9:16";
            "16:9": "16:9";
            "1:1": "1:1";
        }>;
        durationSeconds: z.ZodNumber;
        modelId: z.ZodNullable<z.ZodString>;
        brief: z.ZodString;
        budgetUsd: z.ZodNumber;
        environmentId: z.ZodOptional<z.ZodString>;
        environmentVersion: z.ZodOptional<z.ZodNumber>;
        followsProjectId: z.ZodOptional<z.ZodString>;
        id: z.ZodString;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project DraftPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongDraftPutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/lunghi/:projectId/bozza";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        logline: z.ZodString;
        thesis: z.ZodString;
        paragraphs: z.ZodArray<z.ZodString>;
        chapters: z.ZodArray<z.ZodObject<{
            index: z.ZodNumber;
            title: z.ZodString;
            summary: z.ZodString;
            targetSeconds: z.ZodNumber;
        }, z.core.$strict>>;
        usage: z.ZodNullable<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            inputTokens: z.ZodNumber;
            outputTokens: z.ZodNumber;
            measured: z.ZodBoolean;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        revision: z.ZodNumber;
        status: z.ZodEnum<{
            bozza: "bozza";
            approvata: "approvata";
        }>;
        logline: z.ZodString;
        thesis: z.ZodString;
        paragraphs: z.ZodArray<z.ZodString>;
        chapters: z.ZodArray<z.ZodObject<{
            index: z.ZodNumber;
            title: z.ZodString;
            summary: z.ZodString;
            targetSeconds: z.ZodNumber;
        }, z.core.$strict>>;
        usage: z.ZodNullable<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            inputTokens: z.ZodNumber;
            outputTokens: z.ZodNumber;
            measured: z.ZodBoolean;
        }, z.core.$strict>>;
        totalSeconds: z.ZodNumber;
        digest: z.ZodString;
        approvedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project DraftGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongDraftGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/lunghi/:projectId/bozza";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        revision: z.ZodNumber;
        status: z.ZodEnum<{
            bozza: "bozza";
            approvata: "approvata";
        }>;
        logline: z.ZodString;
        thesis: z.ZodString;
        paragraphs: z.ZodArray<z.ZodString>;
        chapters: z.ZodArray<z.ZodObject<{
            index: z.ZodNumber;
            title: z.ZodString;
            summary: z.ZodString;
            targetSeconds: z.ZodNumber;
        }, z.core.$strict>>;
        usage: z.ZodNullable<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            inputTokens: z.ZodNumber;
            outputTokens: z.ZodNumber;
            measured: z.ZodBoolean;
        }, z.core.$strict>>;
        totalSeconds: z.ZodNumber;
        digest: z.ZodString;
        approvedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project DraftApprove. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongDraftApproveContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/lunghi/:projectId/bozza/approva";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        revision: z.ZodNumber;
        digest: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        revision: z.ZodNumber;
        status: z.ZodEnum<{
            bozza: "bozza";
            approvata: "approvata";
        }>;
        logline: z.ZodString;
        thesis: z.ZodString;
        paragraphs: z.ZodArray<z.ZodString>;
        chapters: z.ZodArray<z.ZodObject<{
            index: z.ZodNumber;
            title: z.ZodString;
            summary: z.ZodString;
            targetSeconds: z.ZodNumber;
        }, z.core.$strict>>;
        usage: z.ZodNullable<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            inputTokens: z.ZodNumber;
            outputTokens: z.ZodNumber;
            measured: z.ZodBoolean;
        }, z.core.$strict>>;
        totalSeconds: z.ZodNumber;
        digest: z.ZodString;
        approvedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project CostGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongCostGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/lunghi/:projectId/costi";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        projectId: z.ZodString;
        steps: z.ZodArray<z.ZodObject<{
            step: z.ZodEnum<{
                video: "video";
                ricerca: "ricerca";
                bozza: "bozza";
                capitoli: "capitoli";
                fotogrammi: "fotogrammi";
            }>;
            estimatedUsd: z.ZodNumber;
            confirmedUsd: z.ZodNumber;
            entries: z.ZodArray<z.ZodObject<{
                step: z.ZodEnum<{
                    video: "video";
                    ricerca: "ricerca";
                    bozza: "bozza";
                    capitoli: "capitoli";
                    fotogrammi: "fotogrammi";
                }>;
                provider: z.ZodString;
                model: z.ZodString;
                quantity: z.ZodNumber;
                unit: z.ZodEnum<{
                    token: "token";
                    clip: "clip";
                    char: "char";
                    second: "second";
                    image: "image";
                }>;
                costUsd: z.ZodNumber;
                basis: z.ZodEnum<{
                    stimato: "stimato";
                    misurato: "misurato";
                    "non-misurato": "non-misurato";
                }>;
                chapterIndex: z.ZodOptional<z.ZodNumber>;
                at: z.ZodString;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        totalUsd: z.ZodNumber;
        finishedSeconds: z.ZodNullable<z.ZodNumber>;
        usdPerMinute: z.ZodNullable<z.ZodNumber>;
        models: z.ZodOptional<z.ZodArray<z.ZodObject<{
            step: z.ZodEnum<{
                video: "video";
                ricerca: "ricerca";
                bozza: "bozza";
                capitoli: "capitoli";
                fotogrammi: "fotogrammi";
            }>;
            provider: z.ZodString;
            model: z.ZodString;
            quantity: z.ZodNumber;
            unit: z.ZodEnum<{
                token: "token";
                clip: "clip";
                char: "char";
                second: "second";
                image: "image";
            }>;
            costUsd: z.ZodNumber;
            basis: z.ZodEnum<{
                stimato: "stimato";
                misurato: "misurato";
                "non-misurato": "non-misurato";
            }>;
        }, z.core.$strict>>>;
        chapters: z.ZodOptional<z.ZodArray<z.ZodObject<{
            chapterIndex: z.ZodNumber;
            costUsd: z.ZodNumber;
            seconds: z.ZodNullable<z.ZodNumber>;
            usdPerMinute: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>>;
        usdPerMinuteBasis: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            stimato: "stimato";
            misurato: "misurato";
            "non-misurato": "non-misurato";
        }>>>;
        unmeasuredEntries: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project ResearchStart. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongResearchStartContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/lunghi/:projectId/ricerca";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        draftRevision: z.ZodNumber;
        draftDigest: z.ZodString;
        questions: z.ZodArray<z.ZodString>;
        labClientId: z.ZodString;
        labProjectId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        projectId: z.ZodString;
        draftRevision: z.ZodNumber;
        draftDigest: z.ZodString;
        state: z.ZodEnum<{
            failed: "failed";
            completed: "completed";
            queued: "queued";
            running: "running";
            budget_exhausted: "budget_exhausted";
        }>;
        gapsRef: z.ZodNullable<z.ZodString>;
        researchIds: z.ZodArray<z.ZodString>;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 202;
};
/** cap-video -> engine: long project ResearchGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongResearchGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/lunghi/:projectId/ricerca";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        projectId: z.ZodString;
        draftRevision: z.ZodNumber;
        draftDigest: z.ZodString;
        state: z.ZodEnum<{
            failed: "failed";
            completed: "completed";
            queued: "queued";
            running: "running";
            budget_exhausted: "budget_exhausted";
        }>;
        gapsRef: z.ZodNullable<z.ZodString>;
        researchIds: z.ZodArray<z.ZodString>;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project DossierPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongDossierPutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/lunghi/:projectId/dossier";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        draftRevision: z.ZodNumber;
        researchIds: z.ZodArray<z.ZodString>;
        sources: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodNullable<z.ZodString>;
            url: z.ZodNullable<z.ZodURL>;
            publisher: z.ZodNullable<z.ZodString>;
            excerpt: z.ZodString;
            origin: z.ZodEnum<{
                web: "web";
                dataset: "dataset";
                human: "human";
            }>;
            labPageSlug: z.ZodNullable<z.ZodString>;
            retrievedAt: z.ZodString;
        }, z.core.$strict>>;
        claims: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            text: z.ZodString;
            sourceIds: z.ZodArray<z.ZodString>;
            attributed: z.ZodBoolean;
        }, z.core.$strict>>;
        costUsd: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        draftRevision: z.ZodNumber;
        researchIds: z.ZodArray<z.ZodString>;
        sources: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodNullable<z.ZodString>;
            url: z.ZodNullable<z.ZodURL>;
            publisher: z.ZodNullable<z.ZodString>;
            excerpt: z.ZodString;
            origin: z.ZodEnum<{
                web: "web";
                dataset: "dataset";
                human: "human";
            }>;
            labPageSlug: z.ZodNullable<z.ZodString>;
            retrievedAt: z.ZodString;
        }, z.core.$strict>>;
        claims: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            text: z.ZodString;
            sourceIds: z.ZodArray<z.ZodString>;
            attributed: z.ZodBoolean;
        }, z.core.$strict>>;
        costUsd: z.ZodNullable<z.ZodNumber>;
        revision: z.ZodNumber;
        digest: z.ZodString;
        recordedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project DossierGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongDossierGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/lunghi/:projectId/dossier";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        draftRevision: z.ZodNumber;
        researchIds: z.ZodArray<z.ZodString>;
        sources: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodNullable<z.ZodString>;
            url: z.ZodNullable<z.ZodURL>;
            publisher: z.ZodNullable<z.ZodString>;
            excerpt: z.ZodString;
            origin: z.ZodEnum<{
                web: "web";
                dataset: "dataset";
                human: "human";
            }>;
            labPageSlug: z.ZodNullable<z.ZodString>;
            retrievedAt: z.ZodString;
        }, z.core.$strict>>;
        claims: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            text: z.ZodString;
            sourceIds: z.ZodArray<z.ZodString>;
            attributed: z.ZodBoolean;
        }, z.core.$strict>>;
        costUsd: z.ZodNullable<z.ZodNumber>;
        revision: z.ZodNumber;
        digest: z.ZodString;
        recordedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project ChaptersPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongChaptersPutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/lunghi/:projectId/capitoli";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        draftRevision: z.ZodNumber;
        dossierRevision: z.ZodNumber;
        chapters: z.ZodArray<z.ZodObject<{
            index: z.ZodNumber;
            title: z.ZodString;
            summary: z.ZodString;
            targetSeconds: z.ZodNumber;
            sourceIds: z.ZodArray<z.ZodString>;
            frameHypotheses: z.ZodArray<z.ZodObject<{
                description: z.ZodString;
                framing: z.ZodEnum<{
                    intervista: "intervista";
                    immagini: "immagini";
                    ambiente: "ambiente";
                    grafica: "grafica";
                }>;
                sourceId: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        usage: z.ZodNullable<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            inputTokens: z.ZodNumber;
            outputTokens: z.ZodNumber;
            measured: z.ZodBoolean;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        draftRevision: z.ZodNumber;
        dossierRevision: z.ZodNumber;
        chapters: z.ZodArray<z.ZodObject<{
            index: z.ZodNumber;
            title: z.ZodString;
            summary: z.ZodString;
            targetSeconds: z.ZodNumber;
            sourceIds: z.ZodArray<z.ZodString>;
            frameHypotheses: z.ZodArray<z.ZodObject<{
                description: z.ZodString;
                framing: z.ZodEnum<{
                    intervista: "intervista";
                    immagini: "immagini";
                    ambiente: "ambiente";
                    grafica: "grafica";
                }>;
                sourceId: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        usage: z.ZodNullable<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            inputTokens: z.ZodNumber;
            outputTokens: z.ZodNumber;
            measured: z.ZodBoolean;
        }, z.core.$strict>>;
        revision: z.ZodNumber;
        status: z.ZodEnum<{
            "da-approvare": "da-approvare";
            approvati: "approvati";
        }>;
        totalSeconds: z.ZodNumber;
        digest: z.ZodString;
        approvedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project ChaptersGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongChaptersGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/lunghi/:projectId/capitoli";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        draftRevision: z.ZodNumber;
        dossierRevision: z.ZodNumber;
        chapters: z.ZodArray<z.ZodObject<{
            index: z.ZodNumber;
            title: z.ZodString;
            summary: z.ZodString;
            targetSeconds: z.ZodNumber;
            sourceIds: z.ZodArray<z.ZodString>;
            frameHypotheses: z.ZodArray<z.ZodObject<{
                description: z.ZodString;
                framing: z.ZodEnum<{
                    intervista: "intervista";
                    immagini: "immagini";
                    ambiente: "ambiente";
                    grafica: "grafica";
                }>;
                sourceId: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        usage: z.ZodNullable<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            inputTokens: z.ZodNumber;
            outputTokens: z.ZodNumber;
            measured: z.ZodBoolean;
        }, z.core.$strict>>;
        revision: z.ZodNumber;
        status: z.ZodEnum<{
            "da-approvare": "da-approvare";
            approvati: "approvati";
        }>;
        totalSeconds: z.ZodNumber;
        digest: z.ZodString;
        approvedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project ChaptersApprove. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongChaptersApproveContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/lunghi/:projectId/capitoli/approva";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        revision: z.ZodNumber;
        digest: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        draftRevision: z.ZodNumber;
        dossierRevision: z.ZodNumber;
        chapters: z.ZodArray<z.ZodObject<{
            index: z.ZodNumber;
            title: z.ZodString;
            summary: z.ZodString;
            targetSeconds: z.ZodNumber;
            sourceIds: z.ZodArray<z.ZodString>;
            frameHypotheses: z.ZodArray<z.ZodObject<{
                description: z.ZodString;
                framing: z.ZodEnum<{
                    intervista: "intervista";
                    immagini: "immagini";
                    ambiente: "ambiente";
                    grafica: "grafica";
                }>;
                sourceId: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        usage: z.ZodNullable<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            inputTokens: z.ZodNumber;
            outputTokens: z.ZodNumber;
            measured: z.ZodBoolean;
        }, z.core.$strict>>;
        revision: z.ZodNumber;
        status: z.ZodEnum<{
            "da-approvare": "da-approvare";
            approvati: "approvati";
        }>;
        totalSeconds: z.ZodNumber;
        digest: z.ZodString;
        approvedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project FramesPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongFramesPutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/lunghi/:projectId/fotogrammi";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        chaptersRevision: z.ZodNumber;
        chapters: z.ZodArray<z.ZodObject<{
            chapterIndex: z.ZodNumber;
            shots: z.ZodArray<z.ZodObject<{
                index: z.ZodNumber;
                framing: z.ZodEnum<{
                    intervista: "intervista";
                    immagini: "immagini";
                    ambiente: "ambiente";
                    grafica: "grafica";
                }>;
                description: z.ZodString;
                motion: z.ZodString;
                seconds: z.ZodNumber;
                render: z.ZodEnum<{
                    clip: "clip";
                    fermo: "fermo";
                }>;
                narration: z.ZodString;
                environmentAngle: z.ZodNullable<z.ZodString>;
                withCharacter: z.ZodBoolean;
                sourceId: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        usage: z.ZodNullable<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            inputTokens: z.ZodNumber;
            outputTokens: z.ZodNumber;
            measured: z.ZodBoolean;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        chaptersRevision: z.ZodNumber;
        chapters: z.ZodArray<z.ZodObject<{
            chapterIndex: z.ZodNumber;
            shots: z.ZodArray<z.ZodObject<{
                index: z.ZodNumber;
                framing: z.ZodEnum<{
                    intervista: "intervista";
                    immagini: "immagini";
                    ambiente: "ambiente";
                    grafica: "grafica";
                }>;
                description: z.ZodString;
                motion: z.ZodString;
                seconds: z.ZodNumber;
                render: z.ZodEnum<{
                    clip: "clip";
                    fermo: "fermo";
                }>;
                narration: z.ZodString;
                environmentAngle: z.ZodNullable<z.ZodString>;
                withCharacter: z.ZodBoolean;
                sourceId: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        usage: z.ZodNullable<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            inputTokens: z.ZodNumber;
            outputTokens: z.ZodNumber;
            measured: z.ZodBoolean;
        }, z.core.$strict>>;
        revision: z.ZodNumber;
        status: z.ZodEnum<{
            "da-approvare": "da-approvare";
            approvati: "approvati";
        }>;
        totalSeconds: z.ZodNumber;
        shotCount: z.ZodNumber;
        interviewShare: z.ZodNumber;
        warnings: z.ZodArray<z.ZodString>;
        digest: z.ZodString;
        approvedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project FramesGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongFramesGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/lunghi/:projectId/fotogrammi";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        chaptersRevision: z.ZodNumber;
        chapters: z.ZodArray<z.ZodObject<{
            chapterIndex: z.ZodNumber;
            shots: z.ZodArray<z.ZodObject<{
                index: z.ZodNumber;
                framing: z.ZodEnum<{
                    intervista: "intervista";
                    immagini: "immagini";
                    ambiente: "ambiente";
                    grafica: "grafica";
                }>;
                description: z.ZodString;
                motion: z.ZodString;
                seconds: z.ZodNumber;
                render: z.ZodEnum<{
                    clip: "clip";
                    fermo: "fermo";
                }>;
                narration: z.ZodString;
                environmentAngle: z.ZodNullable<z.ZodString>;
                withCharacter: z.ZodBoolean;
                sourceId: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        usage: z.ZodNullable<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            inputTokens: z.ZodNumber;
            outputTokens: z.ZodNumber;
            measured: z.ZodBoolean;
        }, z.core.$strict>>;
        revision: z.ZodNumber;
        status: z.ZodEnum<{
            "da-approvare": "da-approvare";
            approvati: "approvati";
        }>;
        totalSeconds: z.ZodNumber;
        shotCount: z.ZodNumber;
        interviewShare: z.ZodNumber;
        warnings: z.ZodArray<z.ZodString>;
        digest: z.ZodString;
        approvedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project FramesApprove. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongFramesApproveContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/lunghi/:projectId/fotogrammi/approva";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        revision: z.ZodNumber;
        digest: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        chaptersRevision: z.ZodNumber;
        chapters: z.ZodArray<z.ZodObject<{
            chapterIndex: z.ZodNumber;
            shots: z.ZodArray<z.ZodObject<{
                index: z.ZodNumber;
                framing: z.ZodEnum<{
                    intervista: "intervista";
                    immagini: "immagini";
                    ambiente: "ambiente";
                    grafica: "grafica";
                }>;
                description: z.ZodString;
                motion: z.ZodString;
                seconds: z.ZodNumber;
                render: z.ZodEnum<{
                    clip: "clip";
                    fermo: "fermo";
                }>;
                narration: z.ZodString;
                environmentAngle: z.ZodNullable<z.ZodString>;
                withCharacter: z.ZodBoolean;
                sourceId: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        usage: z.ZodNullable<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            inputTokens: z.ZodNumber;
            outputTokens: z.ZodNumber;
            measured: z.ZodBoolean;
        }, z.core.$strict>>;
        revision: z.ZodNumber;
        status: z.ZodEnum<{
            "da-approvare": "da-approvare";
            approvati: "approvati";
        }>;
        totalSeconds: z.ZodNumber;
        shotCount: z.ZodNumber;
        interviewShare: z.ZodNumber;
        warnings: z.ZodArray<z.ZodString>;
        digest: z.ZodString;
        approvedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project ProductionSettingsPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongProductionSettingsPutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/lunghi/:projectId/produzione/impostazioni";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        frameProvider: z.ZodEnum<{
            minimax: "minimax";
            fal: "fal";
            byteplus: "byteplus";
        }>;
        frameModel: z.ZodNullable<z.ZodString>;
        clipProvider: z.ZodEnum<{
            minimax: "minimax";
            fal: "fal";
            byteplus: "byteplus";
        }>;
        clipModel: z.ZodString;
        voice: z.ZodObject<{
            provider: z.ZodEnum<{
                openai: "openai";
                elevenlabs: "elevenlabs";
            }>;
            model: z.ZodString;
            voice: z.ZodString;
        }, z.core.$strict>;
        subtitles: z.ZodEnum<{
            nessuno: "nessuno";
            morbidi: "morbidi";
        }>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        projectId: z.ZodString;
        settings: z.ZodNullable<z.ZodObject<{
            frameProvider: z.ZodEnum<{
                minimax: "minimax";
                fal: "fal";
                byteplus: "byteplus";
            }>;
            frameModel: z.ZodNullable<z.ZodString>;
            clipProvider: z.ZodEnum<{
                minimax: "minimax";
                fal: "fal";
                byteplus: "byteplus";
            }>;
            clipModel: z.ZodString;
            voice: z.ZodObject<{
                provider: z.ZodEnum<{
                    openai: "openai";
                    elevenlabs: "elevenlabs";
                }>;
                model: z.ZodString;
                voice: z.ZodString;
            }, z.core.$strict>;
            subtitles: z.ZodEnum<{
                nessuno: "nessuno";
                morbidi: "morbidi";
            }>;
        }, z.core.$strict>>;
        chapters: z.ZodArray<z.ZodObject<{
            chapterIndex: z.ZodNumber;
            batches: z.ZodNumber;
            stages: z.ZodArray<z.ZodObject<{
                stage: z.ZodEnum<{
                    voce: "voce";
                    fotogrammi: "fotogrammi";
                    montaggio: "montaggio";
                    clip: "clip";
                }>;
                status: z.ZodEnum<{
                    "da-fare": "da-fare";
                    "in-corso": "in-corso";
                    "da-approvare": "da-approvare";
                    approvato: "approvato";
                    fallito: "fallito";
                    completo: "completo";
                }>;
                done: z.ZodNumber;
                total: z.ZodNumber;
                reused: z.ZodNumber;
                estimatedUsd: z.ZodNumber;
                confirmedUsd: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            chapterVideo: z.ZodNullable<z.ZodObject<{
                path: z.ZodString;
                sha256: z.ZodString;
                seconds: z.ZodNumber;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        finalVideo: z.ZodNullable<z.ZodObject<{
            path: z.ZodString;
            sha256: z.ZodString;
            seconds: z.ZodNumber;
            aspectRatio: z.ZodLiteral<"16:9">;
            chapters: z.ZodArray<z.ZodObject<{
                index: z.ZodNumber;
                startSeconds: z.ZodNumber;
                seconds: z.ZodNumber;
            }, z.core.$strict>>;
            subtitles: z.ZodBoolean;
            createdAt: z.ZodString;
        }, z.core.$strict>>;
        updatedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project ProductionGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongProductionGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/lunghi/:projectId/produzione";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        projectId: z.ZodString;
        settings: z.ZodNullable<z.ZodObject<{
            frameProvider: z.ZodEnum<{
                minimax: "minimax";
                fal: "fal";
                byteplus: "byteplus";
            }>;
            frameModel: z.ZodNullable<z.ZodString>;
            clipProvider: z.ZodEnum<{
                minimax: "minimax";
                fal: "fal";
                byteplus: "byteplus";
            }>;
            clipModel: z.ZodString;
            voice: z.ZodObject<{
                provider: z.ZodEnum<{
                    openai: "openai";
                    elevenlabs: "elevenlabs";
                }>;
                model: z.ZodString;
                voice: z.ZodString;
            }, z.core.$strict>;
            subtitles: z.ZodEnum<{
                nessuno: "nessuno";
                morbidi: "morbidi";
            }>;
        }, z.core.$strict>>;
        chapters: z.ZodArray<z.ZodObject<{
            chapterIndex: z.ZodNumber;
            batches: z.ZodNumber;
            stages: z.ZodArray<z.ZodObject<{
                stage: z.ZodEnum<{
                    voce: "voce";
                    fotogrammi: "fotogrammi";
                    montaggio: "montaggio";
                    clip: "clip";
                }>;
                status: z.ZodEnum<{
                    "da-fare": "da-fare";
                    "in-corso": "in-corso";
                    "da-approvare": "da-approvare";
                    approvato: "approvato";
                    fallito: "fallito";
                    completo: "completo";
                }>;
                done: z.ZodNumber;
                total: z.ZodNumber;
                reused: z.ZodNumber;
                estimatedUsd: z.ZodNumber;
                confirmedUsd: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            chapterVideo: z.ZodNullable<z.ZodObject<{
                path: z.ZodString;
                sha256: z.ZodString;
                seconds: z.ZodNumber;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        finalVideo: z.ZodNullable<z.ZodObject<{
            path: z.ZodString;
            sha256: z.ZodString;
            seconds: z.ZodNumber;
            aspectRatio: z.ZodLiteral<"16:9">;
            chapters: z.ZodArray<z.ZodObject<{
                index: z.ZodNumber;
                startSeconds: z.ZodNumber;
                seconds: z.ZodNumber;
            }, z.core.$strict>>;
            subtitles: z.ZodBoolean;
            createdAt: z.ZodString;
        }, z.core.$strict>>;
        updatedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project RunQuote. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongRunQuoteContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/lunghi/:projectId/produzione/preventivo";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        chapterIndex: z.ZodNumber;
        stage: z.ZodEnum<{
            voce: "voce";
            fotogrammi: "fotogrammi";
            montaggio: "montaggio";
            clip: "clip";
        }>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        chapterIndex: z.ZodNumber;
        stage: z.ZodEnum<{
            voce: "voce";
            fotogrammi: "fotogrammi";
            montaggio: "montaggio";
            clip: "clip";
        }>;
        units: z.ZodNumber;
        unit: z.ZodEnum<{
            token: "token";
            clip: "clip";
            char: "char";
            second: "second";
            image: "image";
        }>;
        estimatedUsd: z.ZodNullable<z.ZodNumber>;
        reserveUsd: z.ZodNullable<z.ZodNumber>;
        remainingBudgetUsd: z.ZodNumber;
        tariffDate: z.ZodString;
        tariffFresh: z.ZodBoolean;
        expiresAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project RunStart. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongRunStartContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/lunghi/:projectId/produzione/avvia";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        chapterIndex: z.ZodNumber;
        stage: z.ZodEnum<{
            voce: "voce";
            fotogrammi: "fotogrammi";
            montaggio: "montaggio";
            clip: "clip";
        }>;
        quoteId: z.ZodString;
        framesRevision: z.ZodNumber;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        chapterIndex: z.ZodNumber;
        batches: z.ZodNumber;
        stages: z.ZodArray<z.ZodObject<{
            stage: z.ZodEnum<{
                voce: "voce";
                fotogrammi: "fotogrammi";
                montaggio: "montaggio";
                clip: "clip";
            }>;
            status: z.ZodEnum<{
                "da-fare": "da-fare";
                "in-corso": "in-corso";
                "da-approvare": "da-approvare";
                approvato: "approvato";
                fallito: "fallito";
                completo: "completo";
            }>;
            done: z.ZodNumber;
            total: z.ZodNumber;
            reused: z.ZodNumber;
            estimatedUsd: z.ZodNumber;
            confirmedUsd: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
        chapterVideo: z.ZodNullable<z.ZodObject<{
            path: z.ZodString;
            sha256: z.ZodString;
            seconds: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseStatus: 202;
};
/** cap-video -> engine: long project ChapterFramesGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongChapterFramesGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/lunghi/:projectId/capitoli/:chapterIndex/fotogrammi";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
        chapterIndex: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        chapterIndex: z.ZodNumber;
        revision: z.ZodNumber;
        status: z.ZodEnum<{
            "da-approvare": "da-approvare";
            approvati: "approvati";
        }>;
        digest: z.ZodString;
        frames: z.ZodArray<z.ZodObject<{
            shotIndex: z.ZodNumber;
            imagePath: z.ZodString;
            sha256: z.ZodString;
            similarity: z.ZodNullable<z.ZodNumber>;
            status: z.ZodEnum<{
                approvato: "approvato";
                generato: "generato";
                "da-rigenerare": "da-rigenerare";
            }>;
        }, z.core.$strict>>;
        approvedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project ChapterFramesApprove. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongChapterFramesApproveContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/lunghi/:projectId/capitoli/:chapterIndex/fotogrammi/approva";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
        chapterIndex: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        revision: z.ZodNumber;
        digest: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        chapterIndex: z.ZodNumber;
        revision: z.ZodNumber;
        status: z.ZodEnum<{
            "da-approvare": "da-approvare";
            approvati: "approvati";
        }>;
        digest: z.ZodString;
        frames: z.ZodArray<z.ZodObject<{
            shotIndex: z.ZodNumber;
            imagePath: z.ZodString;
            sha256: z.ZodString;
            similarity: z.ZodNullable<z.ZodNumber>;
            status: z.ZodEnum<{
                approvato: "approvato";
                generato: "generato";
                "da-rigenerare": "da-rigenerare";
            }>;
        }, z.core.$strict>>;
        approvedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project ChapterFrameImageGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongChapterFrameImageGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/lunghi/:projectId/capitoli/:chapterIndex/fotogrammi/:file";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
        chapterIndex: z.ZodString;
        file: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseMediaTypes: readonly ["image/png", "image/jpeg"];
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project Join. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongJoinContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/lunghi/:projectId/unione";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        framesRevision: z.ZodNumber;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        projectId: z.ZodString;
        settings: z.ZodNullable<z.ZodObject<{
            frameProvider: z.ZodEnum<{
                minimax: "minimax";
                fal: "fal";
                byteplus: "byteplus";
            }>;
            frameModel: z.ZodNullable<z.ZodString>;
            clipProvider: z.ZodEnum<{
                minimax: "minimax";
                fal: "fal";
                byteplus: "byteplus";
            }>;
            clipModel: z.ZodString;
            voice: z.ZodObject<{
                provider: z.ZodEnum<{
                    openai: "openai";
                    elevenlabs: "elevenlabs";
                }>;
                model: z.ZodString;
                voice: z.ZodString;
            }, z.core.$strict>;
            subtitles: z.ZodEnum<{
                nessuno: "nessuno";
                morbidi: "morbidi";
            }>;
        }, z.core.$strict>>;
        chapters: z.ZodArray<z.ZodObject<{
            chapterIndex: z.ZodNumber;
            batches: z.ZodNumber;
            stages: z.ZodArray<z.ZodObject<{
                stage: z.ZodEnum<{
                    voce: "voce";
                    fotogrammi: "fotogrammi";
                    montaggio: "montaggio";
                    clip: "clip";
                }>;
                status: z.ZodEnum<{
                    "da-fare": "da-fare";
                    "in-corso": "in-corso";
                    "da-approvare": "da-approvare";
                    approvato: "approvato";
                    fallito: "fallito";
                    completo: "completo";
                }>;
                done: z.ZodNumber;
                total: z.ZodNumber;
                reused: z.ZodNumber;
                estimatedUsd: z.ZodNumber;
                confirmedUsd: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            chapterVideo: z.ZodNullable<z.ZodObject<{
                path: z.ZodString;
                sha256: z.ZodString;
                seconds: z.ZodNumber;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        finalVideo: z.ZodNullable<z.ZodObject<{
            path: z.ZodString;
            sha256: z.ZodString;
            seconds: z.ZodNumber;
            aspectRatio: z.ZodLiteral<"16:9">;
            chapters: z.ZodArray<z.ZodObject<{
                index: z.ZodNumber;
                startSeconds: z.ZodNumber;
                seconds: z.ZodNumber;
            }, z.core.$strict>>;
            subtitles: z.ZodBoolean;
            createdAt: z.ZodString;
        }, z.core.$strict>>;
        updatedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project VideoGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongVideoGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/lunghi/:projectId/video";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        path: z.ZodString;
        sha256: z.ZodString;
        seconds: z.ZodNumber;
        aspectRatio: z.ZodLiteral<"16:9">;
        chapters: z.ZodArray<z.ZodObject<{
            index: z.ZodNumber;
            startSeconds: z.ZodNumber;
            seconds: z.ZodNumber;
        }, z.core.$strict>>;
        subtitles: z.ZodBoolean;
        createdAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: long project VideoFileGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoLongVideoFileGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/lunghi/:projectId/video/file";
    readonly paramsSchema: z.ZodObject<{
        projectId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseMediaTypes: readonly ["video/mp4"];
    readonly responseStatus: 200;
};
/** cap-video -> engine: read the analyses and the models built on them. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoAnalysisCatalogGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/analisi";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        analyses: z.ZodArray<z.ZodObject<{
            id: z.ZodEnum<{
                voce: "voce";
                "chi-parla": "chi-parla";
                musica: "musica";
                "apertura-a-freddo": "apertura-a-freddo";
                "parole-al-minuto": "parole-al-minuto";
                "spazio-protagonista": "spazio-protagonista";
                "ritmo-immagine": "ritmo-immagine";
                suono: "suono";
                silenzi: "silenzi";
                "pause-del-parlato": "pause-del-parlato";
                "risposta-della-sala": "risposta-della-sala";
                "battute-e-risate": "battute-e-risate";
                "attesa-fra-le-voci": "attesa-fra-le-voci";
                coppie: "coppie";
                racconto: "racconto";
                "volto-in-scena": "volto-in-scena";
                "racconto-comico": "racconto-comico";
            }>;
            name: z.ZodString;
            summary: z.ZodString;
            appliesTo: z.ZodEnum<{
                persona: "persona";
                parlato: "parlato";
                tutti: "tutti";
                dialogo: "dialogo";
                sala: "sala";
                comico: "comico";
            }>;
            source: z.ZodEnum<{
                audio: "audio";
                parlato: "parlato";
                immagine: "immagine";
                letture: "letture";
                volto: "volto";
            }>;
            paid: z.ZodBoolean;
            ready: z.ZodBoolean;
            tracks: z.ZodArray<z.ZodEnum<{
                fotogrammi: "fotogrammi";
                "forma-onda": "forma-onda";
                spettro: "spettro";
                pause: "pause";
                "chi-parla": "chi-parla";
                "battute-risate": "battute-risate";
                musica: "musica";
            }>>;
            measures: z.ZodArray<z.ZodEnum<{
                room: "room";
                measuredSeconds: "measuredSeconds";
                shotCount: "shotCount";
                meanShotSeconds: "meanShotSeconds";
                wordsPerMinute: "wordsPerMinute";
                pauseCount: "pauseCount";
                longestPauseSeconds: "longestPauseSeconds";
                meanPauseBeforeLineSeconds: "meanPauseBeforeLineSeconds";
                laughsPerMinute: "laughsPerMinute";
                secondsBetweenJokes: "secondsBetweenJokes";
                coldOpenSeconds: "coldOpenSeconds";
                musicSharePct: "musicSharePct";
                speakers: "speakers";
                pairs: "pairs";
                speechPauses: "speechPauses";
            }>>;
            compared: z.ZodArray<z.ZodEnum<{
                "apertura-a-freddo": "apertura-a-freddo";
                "durata-media-piani": "durata-media-piani";
                "parole-al-minuto": "parole-al-minuto";
                "pausa-prima-battuta": "pausa-prima-battuta";
                "battuta-ogni": "battuta-ogni";
                "spazio-protagonista": "spazio-protagonista";
                "musica-sul-totale": "musica-sul-totale";
            }>>;
        }, z.core.$strict>>;
        profiles: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
            name: z.ZodString;
            summary: z.ZodString;
            analyses: z.ZodArray<z.ZodEnum<{
                voce: "voce";
                "chi-parla": "chi-parla";
                musica: "musica";
                "apertura-a-freddo": "apertura-a-freddo";
                "parole-al-minuto": "parole-al-minuto";
                "spazio-protagonista": "spazio-protagonista";
                "ritmo-immagine": "ritmo-immagine";
                suono: "suono";
                silenzi: "silenzi";
                "pause-del-parlato": "pause-del-parlato";
                "risposta-della-sala": "risposta-della-sala";
                "battute-e-risate": "battute-e-risate";
                "attesa-fra-le-voci": "attesa-fra-le-voci";
                coppie: "coppie";
                racconto: "racconto";
                "volto-in-scena": "volto-in-scena";
                "racconto-comico": "racconto-comico";
            }>>;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: choose the analysis model of a format or of a measured video. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoAnalysisProfilePutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/format/:formatId/profilo";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        profile: z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        formatId: z.ZodString;
        profile: z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: create a video measured without a format. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoMeasuredVideoCreateContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/format/video";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        requestedBy: z.ZodString;
        title: z.ZodString;
        source: z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"link">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            kind: z.ZodLiteral<"file">;
        }, z.core.$strict>], "kind">;
        profile: z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        title: z.ZodString;
        workId: z.ZodLiteral<"video">;
        selectionRevision: z.ZodNumber;
        source: z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"link">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            kind: z.ZodLiteral<"file">;
        }, z.core.$strict>], "kind">;
        profile: z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>;
        state: z.ZodEnum<{
            "in-corso": "in-corso";
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
            "attesa-file": "attesa-file";
            "in-scarico": "in-scarico";
            "scarico-fallito": "scarico-fallito";
        }>;
        failure: z.ZodNullable<z.ZodEnum<{
            tempo_scaduto: "tempo_scaduto";
            url_non_valida: "url_non_valida";
            host_non_risolto: "host_non_risolto";
            rete_interna: "rete_interna";
            troppi_redirect: "troppi_redirect";
            errore_http: "errore_http";
            non_e_un_video: "non_e_un_video";
            sito_non_ammesso: "sito_non_ammesso";
            pagina_non_scaricabile: "pagina_non_scaricabile";
            video_troppo_grande: "video_troppo_grande";
            video_troppo_lungo: "video_troppo_lungo";
            scarico_fallito: "scarico_fallito";
            limiti_non_validi: "limiti_non_validi";
            niente_audio: "niente_audio";
            errore_interno: "errore_interno";
        }>>;
        durationSeconds: z.ZodNullable<z.ZodNumber>;
        spentUsd: z.ZodNumber;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 201;
};
/** cap-video -> engine: list the videos measured without a format. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoMeasuredVideoListContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/video";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        videos: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            identity: z.ZodObject<{
                agentId: z.ZodString;
                ownerId: z.ZodString;
                tenantId: z.ZodString;
            }, z.core.$strict>;
            title: z.ZodString;
            workId: z.ZodLiteral<"video">;
            selectionRevision: z.ZodNumber;
            source: z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"link">;
                url: z.ZodString;
            }, z.core.$strict>, z.ZodObject<{
                kind: z.ZodLiteral<"file">;
            }, z.core.$strict>], "kind">;
            profile: z.ZodObject<{
                id: z.ZodString;
                version: z.ZodNumber;
            }, z.core.$strict>;
            state: z.ZodEnum<{
                "in-corso": "in-corso";
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
                "attesa-file": "attesa-file";
                "in-scarico": "in-scarico";
                "scarico-fallito": "scarico-fallito";
            }>;
            failure: z.ZodNullable<z.ZodEnum<{
                tempo_scaduto: "tempo_scaduto";
                url_non_valida: "url_non_valida";
                host_non_risolto: "host_non_risolto";
                rete_interna: "rete_interna";
                troppi_redirect: "troppi_redirect";
                errore_http: "errore_http";
                non_e_un_video: "non_e_un_video";
                sito_non_ammesso: "sito_non_ammesso";
                pagina_non_scaricabile: "pagina_non_scaricabile";
                video_troppo_grande: "video_troppo_grande";
                video_troppo_lungo: "video_troppo_lungo";
                scarico_fallito: "scarico_fallito";
                limiti_non_validi: "limiti_non_validi";
                niente_audio: "niente_audio";
                errore_interno: "errore_interno";
            }>>;
            durationSeconds: z.ZodNullable<z.ZodNumber>;
            spentUsd: z.ZodNumber;
            createdAt: z.ZodString;
            updatedAt: z.ZodString;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: read one video measured without a format. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoMeasuredVideoGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/video/:formatId";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        title: z.ZodString;
        workId: z.ZodLiteral<"video">;
        selectionRevision: z.ZodNumber;
        source: z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"link">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            kind: z.ZodLiteral<"file">;
        }, z.core.$strict>], "kind">;
        profile: z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>;
        state: z.ZodEnum<{
            "in-corso": "in-corso";
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
            "attesa-file": "attesa-file";
            "in-scarico": "in-scarico";
            "scarico-fallito": "scarico-fallito";
        }>;
        failure: z.ZodNullable<z.ZodEnum<{
            tempo_scaduto: "tempo_scaduto";
            url_non_valida: "url_non_valida";
            host_non_risolto: "host_non_risolto";
            rete_interna: "rete_interna";
            troppi_redirect: "troppi_redirect";
            errore_http: "errore_http";
            non_e_un_video: "non_e_un_video";
            sito_non_ammesso: "sito_non_ammesso";
            pagina_non_scaricabile: "pagina_non_scaricabile";
            video_troppo_grande: "video_troppo_grande";
            video_troppo_lungo: "video_troppo_lungo";
            scarico_fallito: "scarico_fallito";
            limiti_non_validi: "limiti_non_validi";
            niente_audio: "niente_audio";
            errore_interno: "errore_interno";
        }>>;
        durationSeconds: z.ZodNullable<z.ZodNumber>;
        spentUsd: z.ZodNumber;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: read the price list with its prices. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoTariffListContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/listino";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        inScadenza: z.ZodNumber;
        scadute: z.ZodNumber;
        errore: z.ZodNullable<z.ZodString>;
        voci: z.ZodArray<z.ZodObject<{
            voce: z.ZodString;
            etichetta: z.ZodString;
            passi: z.ZodArray<z.ZodString>;
            controllatoIl: z.ZodString;
            scadeIl: z.ZodString;
            giorniRimasti: z.ZodNumber;
            stato: z.ZodEnum<{
                fresca: "fresca";
                in_scadenza: "in_scadenza";
                scaduta: "scaduta";
            }>;
            fonte: z.ZodString;
            bloccaLaSpesa: z.ZodBoolean;
            unita: z.ZodString;
            valuta: z.ZodString;
            prezzi: z.ZodArray<z.ZodObject<{
                chiave: z.ZodString;
                valore: z.ZodString;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: confirm or renew a price of the price list. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoTariffConfirmContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/format/listino";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        voce: z.ZodString;
        fonte: z.ZodString;
        da: z.ZodString;
        il: z.ZodOptional<z.ZodString>;
        prezzi: z.ZodOptional<z.ZodArray<z.ZodObject<{
            chiave: z.ZodString;
            valore: z.ZodString;
        }, z.core.$strict>>>;
        cambioForte: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        inScadenza: z.ZodNumber;
        scadute: z.ZodNumber;
        errore: z.ZodNullable<z.ZodString>;
        voci: z.ZodArray<z.ZodObject<{
            voce: z.ZodString;
            etichetta: z.ZodString;
            passi: z.ZodArray<z.ZodString>;
            controllatoIl: z.ZodString;
            scadeIl: z.ZodString;
            giorniRimasti: z.ZodNumber;
            stato: z.ZodEnum<{
                fresca: "fresca";
                in_scadenza: "in_scadenza";
                scaduta: "scaduta";
            }>;
            fonte: z.ZodString;
            bloccaLaSpesa: z.ZodBoolean;
            unita: z.ZodString;
            valuta: z.ZodString;
            prezzi: z.ZodArray<z.ZodObject<{
                chiave: z.ZodString;
                valore: z.ZodString;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: create a format. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatCreateContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/format";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        requestedBy: z.ZodString;
        name: z.ZodString;
        profile: z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        name: z.ZodString;
        brief: z.ZodNullable<z.ZodObject<{
            revision: z.ZodNumber;
            text: z.ZodString;
            writtenBy: z.ZodString;
            writtenAt: z.ZodString;
        }, z.core.$strict>>;
        mandate: z.ZodNullable<z.ZodObject<{
            revision: z.ZodNumber;
            briefRevision: z.ZodNumber;
            template: z.ZodObject<{
                id: z.ZodString;
                version: z.ZodNumber;
            }, z.core.$strict>;
            sections: z.ZodArray<z.ZodObject<{
                title: z.ZodString;
                body: z.ZodString;
            }, z.core.$strict>>;
            digest: z.ZodString;
            composedAt: z.ZodString;
        }, z.core.$strict>>;
        profile: z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>>;
        steps: z.ZodArray<z.ZodObject<{
            step: z.ZodEnum<{
                brief: "brief";
                ricerche: "ricerche";
                opere: "opere";
                misure: "misure";
                bibbia: "bibbia";
            }>;
            status: z.ZodEnum<{
                "da-fare": "da-fare";
                "in-corso": "in-corso";
                "da-approvare": "da-approvare";
                approvato: "approvato";
                fallito: "fallito";
            }>;
        }, z.core.$strict>>;
        counts: z.ZodObject<{
            worksStudied: z.ZodNumber;
            minutesMeasured: z.ZodNumber;
            rulesWithMeasuredSource: z.ZodNumber;
            rulesTotal: z.ZodNumber;
        }, z.core.$strict>;
        spentUsd: z.ZodNumber;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 201;
};
/** cap-video -> engine: list formats. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatListContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        formats: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            identity: z.ZodObject<{
                agentId: z.ZodString;
                ownerId: z.ZodString;
                tenantId: z.ZodString;
            }, z.core.$strict>;
            name: z.ZodString;
            brief: z.ZodNullable<z.ZodObject<{
                revision: z.ZodNumber;
                text: z.ZodString;
                writtenBy: z.ZodString;
                writtenAt: z.ZodString;
            }, z.core.$strict>>;
            mandate: z.ZodNullable<z.ZodObject<{
                revision: z.ZodNumber;
                briefRevision: z.ZodNumber;
                template: z.ZodObject<{
                    id: z.ZodString;
                    version: z.ZodNumber;
                }, z.core.$strict>;
                sections: z.ZodArray<z.ZodObject<{
                    title: z.ZodString;
                    body: z.ZodString;
                }, z.core.$strict>>;
                digest: z.ZodString;
                composedAt: z.ZodString;
            }, z.core.$strict>>;
            profile: z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                version: z.ZodNumber;
            }, z.core.$strict>>;
            steps: z.ZodArray<z.ZodObject<{
                step: z.ZodEnum<{
                    brief: "brief";
                    ricerche: "ricerche";
                    opere: "opere";
                    misure: "misure";
                    bibbia: "bibbia";
                }>;
                status: z.ZodEnum<{
                    "da-fare": "da-fare";
                    "in-corso": "in-corso";
                    "da-approvare": "da-approvare";
                    approvato: "approvato";
                    fallito: "fallito";
                }>;
            }, z.core.$strict>>;
            counts: z.ZodObject<{
                worksStudied: z.ZodNumber;
                minutesMeasured: z.ZodNumber;
                rulesWithMeasuredSource: z.ZodNumber;
                rulesTotal: z.ZodNumber;
            }, z.core.$strict>;
            spentUsd: z.ZodNumber;
            createdAt: z.ZodString;
            updatedAt: z.ZodString;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: read one format. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/:formatId";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        name: z.ZodString;
        brief: z.ZodNullable<z.ZodObject<{
            revision: z.ZodNumber;
            text: z.ZodString;
            writtenBy: z.ZodString;
            writtenAt: z.ZodString;
        }, z.core.$strict>>;
        mandate: z.ZodNullable<z.ZodObject<{
            revision: z.ZodNumber;
            briefRevision: z.ZodNumber;
            template: z.ZodObject<{
                id: z.ZodString;
                version: z.ZodNumber;
            }, z.core.$strict>;
            sections: z.ZodArray<z.ZodObject<{
                title: z.ZodString;
                body: z.ZodString;
            }, z.core.$strict>>;
            digest: z.ZodString;
            composedAt: z.ZodString;
        }, z.core.$strict>>;
        profile: z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>>;
        steps: z.ZodArray<z.ZodObject<{
            step: z.ZodEnum<{
                brief: "brief";
                ricerche: "ricerche";
                opere: "opere";
                misure: "misure";
                bibbia: "bibbia";
            }>;
            status: z.ZodEnum<{
                "da-fare": "da-fare";
                "in-corso": "in-corso";
                "da-approvare": "da-approvare";
                approvato: "approvato";
                fallito: "fallito";
            }>;
        }, z.core.$strict>>;
        counts: z.ZodObject<{
            worksStudied: z.ZodNumber;
            minutesMeasured: z.ZodNumber;
            rulesWithMeasuredSource: z.ZodNumber;
            rulesTotal: z.ZodNumber;
        }, z.core.$strict>;
        spentUsd: z.ZodNumber;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: save the brief and compose its mandate. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatBriefPutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/format/:formatId/brief";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        text: z.ZodString;
        baseRevision: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        name: z.ZodString;
        brief: z.ZodNullable<z.ZodObject<{
            revision: z.ZodNumber;
            text: z.ZodString;
            writtenBy: z.ZodString;
            writtenAt: z.ZodString;
        }, z.core.$strict>>;
        mandate: z.ZodNullable<z.ZodObject<{
            revision: z.ZodNumber;
            briefRevision: z.ZodNumber;
            template: z.ZodObject<{
                id: z.ZodString;
                version: z.ZodNumber;
            }, z.core.$strict>;
            sections: z.ZodArray<z.ZodObject<{
                title: z.ZodString;
                body: z.ZodString;
            }, z.core.$strict>>;
            digest: z.ZodString;
            composedAt: z.ZodString;
        }, z.core.$strict>>;
        profile: z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>>;
        steps: z.ZodArray<z.ZodObject<{
            step: z.ZodEnum<{
                brief: "brief";
                ricerche: "ricerche";
                opere: "opere";
                misure: "misure";
                bibbia: "bibbia";
            }>;
            status: z.ZodEnum<{
                "da-fare": "da-fare";
                "in-corso": "in-corso";
                "da-approvare": "da-approvare";
                approvato: "approvato";
                fallito: "fallito";
            }>;
        }, z.core.$strict>>;
        counts: z.ZodObject<{
            worksStudied: z.ZodNumber;
            minutesMeasured: z.ZodNumber;
            rulesWithMeasuredSource: z.ZodNumber;
            rulesTotal: z.ZodNumber;
        }, z.core.$strict>;
        spentUsd: z.ZodNumber;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: format research Quote. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatResearchQuoteContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/format/:formatId/ricerche/preventivo";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        mandateRevision: z.ZodNumber;
        mandateDigest: z.ZodString;
        astraTariff: z.ZodOptional<z.ZodObject<{
            tariffDate: z.ZodString;
            confirmed: z.ZodBoolean;
            minimumUsd: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        mandateRevision: z.ZodNumber;
        mandateDigest: z.ZodString;
        researchers: z.ZodObject<{
            astra: z.ZodObject<{
                estimatedUsd: z.ZodNullable<z.ZodNumber>;
                capUsd: z.ZodNumber;
            }, z.core.$strict>;
            fable: z.ZodObject<{
                estimatedUsd: z.ZodNullable<z.ZodNumber>;
                capUsd: z.ZodNumber;
            }, z.core.$strict>;
        }, z.core.$strict>;
        estimatedUsd: z.ZodNullable<z.ZodNumber>;
        capUsd: z.ZodNumber;
        tariffDate: z.ZodString;
        tariffFresh: z.ZodBoolean;
        expiresAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: format research Start. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatResearchStartContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/format/:formatId/ricerche";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        quoteId: z.ZodString;
        mandateRevision: z.ZodNumber;
        mandateDigest: z.ZodString;
        approvedUsd: z.ZodNumber;
        approvedBy: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodUnion<readonly [z.ZodObject<{
        formatId: z.ZodString;
        mandateRevision: z.ZodNumber;
        mandateDigest: z.ZodString;
        approval: z.ZodObject<{
            quoteId: z.ZodString;
            approvedUsd: z.ZodNumber;
            approvedBy: z.ZodString;
            approvedAt: z.ZodString;
        }, z.core.$strict>;
        reports: z.ZodObject<{
            astra: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                researchId: z.ZodNullable<z.ZodString>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"astra">;
                route: z.ZodLiteral<"cap-ricerca">;
            }, z.core.$strict>;
            fable: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                researchId: z.ZodNullable<z.ZodString>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"fable">;
                route: z.ZodLiteral<"regia">;
            }, z.core.$strict>;
        }, z.core.$strict>;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        formatId: z.ZodString;
        mandateRevision: z.ZodNumber;
        mandateDigest: z.ZodString;
        approval: z.ZodNull;
        startedBy: z.ZodString;
        reports: z.ZodObject<{
            astra: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"astra">;
                route: z.ZodLiteral<"manuale">;
                researchId: z.ZodNull;
            }, z.core.$strict>;
            fable: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"fable">;
                route: z.ZodLiteral<"manuale">;
                researchId: z.ZodNull;
            }, z.core.$strict>;
        }, z.core.$strict>;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>]>;
    readonly responseStatus: 202;
};
/**
 * cap-video -> engine: start both researchers manually. Identity is in the query.
 * Internal, INTERNAL_SECRET_HEADER. The engine rejects mandato_mancante,
 * revisione_cambiata, impronta_diversa and ricerca_gia_avviata (including an
 * existing automatic research). Quote, start, launch and failure on a manual
 * research are rejected as ricerca_a_mano.
 */
export declare const officinaVideoFormatResearchManualStartContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/format/:formatId/ricerche/a-mano";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        mandateRevision: z.ZodNumber;
        mandateDigest: z.ZodString;
        startedBy: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodUnion<readonly [z.ZodObject<{
        formatId: z.ZodString;
        mandateRevision: z.ZodNumber;
        mandateDigest: z.ZodString;
        approval: z.ZodObject<{
            quoteId: z.ZodString;
            approvedUsd: z.ZodNumber;
            approvedBy: z.ZodString;
            approvedAt: z.ZodString;
        }, z.core.$strict>;
        reports: z.ZodObject<{
            astra: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                researchId: z.ZodNullable<z.ZodString>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"astra">;
                route: z.ZodLiteral<"cap-ricerca">;
            }, z.core.$strict>;
            fable: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                researchId: z.ZodNullable<z.ZodString>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"fable">;
                route: z.ZodLiteral<"regia">;
            }, z.core.$strict>;
        }, z.core.$strict>;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        formatId: z.ZodString;
        mandateRevision: z.ZodNumber;
        mandateDigest: z.ZodString;
        approval: z.ZodNull;
        startedBy: z.ZodString;
        reports: z.ZodObject<{
            astra: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"astra">;
                route: z.ZodLiteral<"manuale">;
                researchId: z.ZodNull;
            }, z.core.$strict>;
            fable: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"fable">;
                route: z.ZodLiteral<"manuale">;
                researchId: z.ZodNull;
            }, z.core.$strict>;
        }, z.core.$strict>;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>]>;
    readonly responseStatus: 201;
};
/** cap-video -> engine: format research Get. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatResearchGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/:formatId/ricerche";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodUnion<readonly [z.ZodObject<{
        formatId: z.ZodString;
        mandateRevision: z.ZodNumber;
        mandateDigest: z.ZodString;
        approval: z.ZodObject<{
            quoteId: z.ZodString;
            approvedUsd: z.ZodNumber;
            approvedBy: z.ZodString;
            approvedAt: z.ZodString;
        }, z.core.$strict>;
        reports: z.ZodObject<{
            astra: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                researchId: z.ZodNullable<z.ZodString>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"astra">;
                route: z.ZodLiteral<"cap-ricerca">;
            }, z.core.$strict>;
            fable: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                researchId: z.ZodNullable<z.ZodString>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"fable">;
                route: z.ZodLiteral<"regia">;
            }, z.core.$strict>;
        }, z.core.$strict>;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        formatId: z.ZodString;
        mandateRevision: z.ZodNumber;
        mandateDigest: z.ZodString;
        approval: z.ZodNull;
        startedBy: z.ZodString;
        reports: z.ZodObject<{
            astra: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"astra">;
                route: z.ZodLiteral<"manuale">;
                researchId: z.ZodNull;
            }, z.core.$strict>;
            fable: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"fable">;
                route: z.ZodLiteral<"manuale">;
                researchId: z.ZodNull;
            }, z.core.$strict>;
        }, z.core.$strict>;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>]>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: format research ReportPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatResearchReportPutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/format/:formatId/ricerche/:researcher/rapporto";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        researcher: z.ZodEnum<{
            astra: "astra";
            fable: "fable";
        }>;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        mandateDigest: z.ZodString;
        markdown: z.ZodString;
        works: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            whereToWatch: z.ZodString;
            why: z.ZodString;
            access: z.ZodEnum<{
                pubblica: "pubblica";
                protetta: "protetta";
            }>;
            url: z.ZodNullable<z.ZodURL>;
        }, z.core.$strict>>;
        sourcesRead: z.ZodNumber;
        spentUsd: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodUnion<readonly [z.ZodObject<{
        formatId: z.ZodString;
        mandateRevision: z.ZodNumber;
        mandateDigest: z.ZodString;
        approval: z.ZodObject<{
            quoteId: z.ZodString;
            approvedUsd: z.ZodNumber;
            approvedBy: z.ZodString;
            approvedAt: z.ZodString;
        }, z.core.$strict>;
        reports: z.ZodObject<{
            astra: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                researchId: z.ZodNullable<z.ZodString>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"astra">;
                route: z.ZodLiteral<"cap-ricerca">;
            }, z.core.$strict>;
            fable: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                researchId: z.ZodNullable<z.ZodString>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"fable">;
                route: z.ZodLiteral<"regia">;
            }, z.core.$strict>;
        }, z.core.$strict>;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        formatId: z.ZodString;
        mandateRevision: z.ZodNumber;
        mandateDigest: z.ZodString;
        approval: z.ZodNull;
        startedBy: z.ZodString;
        reports: z.ZodObject<{
            astra: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"astra">;
                route: z.ZodLiteral<"manuale">;
                researchId: z.ZodNull;
            }, z.core.$strict>;
            fable: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"fable">;
                route: z.ZodLiteral<"manuale">;
                researchId: z.ZodNull;
            }, z.core.$strict>;
        }, z.core.$strict>;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>]>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: record research launch. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatResearchLaunchPutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/format/:formatId/ricerche/:researcher/lancio";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        researcher: z.ZodEnum<{
            astra: "astra";
            fable: "fable";
        }>;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        mandateDigest: z.ZodString;
        route: z.ZodEnum<{
            "cap-ricerca": "cap-ricerca";
            regia: "regia";
        }>;
        researchId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodUnion<readonly [z.ZodObject<{
        formatId: z.ZodString;
        mandateRevision: z.ZodNumber;
        mandateDigest: z.ZodString;
        approval: z.ZodObject<{
            quoteId: z.ZodString;
            approvedUsd: z.ZodNumber;
            approvedBy: z.ZodString;
            approvedAt: z.ZodString;
        }, z.core.$strict>;
        reports: z.ZodObject<{
            astra: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                researchId: z.ZodNullable<z.ZodString>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"astra">;
                route: z.ZodLiteral<"cap-ricerca">;
            }, z.core.$strict>;
            fable: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                researchId: z.ZodNullable<z.ZodString>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"fable">;
                route: z.ZodLiteral<"regia">;
            }, z.core.$strict>;
        }, z.core.$strict>;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        formatId: z.ZodString;
        mandateRevision: z.ZodNumber;
        mandateDigest: z.ZodString;
        approval: z.ZodNull;
        startedBy: z.ZodString;
        reports: z.ZodObject<{
            astra: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"astra">;
                route: z.ZodLiteral<"manuale">;
                researchId: z.ZodNull;
            }, z.core.$strict>;
            fable: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"fable">;
                route: z.ZodLiteral<"manuale">;
                researchId: z.ZodNull;
            }, z.core.$strict>;
        }, z.core.$strict>;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>]>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: record research failure. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatResearchFailurePutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/format/:formatId/ricerche/:researcher/fallimento";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        researcher: z.ZodEnum<{
            astra: "astra";
            fable: "fable";
        }>;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        mandateDigest: z.ZodString;
        reason: z.ZodEnum<{
            tetto_esaurito: "tetto_esaurito";
            ricerca_fallita: "ricerca_fallita";
            tempo_scaduto: "tempo_scaduto";
            via_non_disponibile: "via_non_disponibile";
            rapporto_non_valido: "rapporto_non_valido";
        }>;
        detail: z.ZodString;
        spentUsd: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodUnion<readonly [z.ZodObject<{
        formatId: z.ZodString;
        mandateRevision: z.ZodNumber;
        mandateDigest: z.ZodString;
        approval: z.ZodObject<{
            quoteId: z.ZodString;
            approvedUsd: z.ZodNumber;
            approvedBy: z.ZodString;
            approvedAt: z.ZodString;
        }, z.core.$strict>;
        reports: z.ZodObject<{
            astra: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                researchId: z.ZodNullable<z.ZodString>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"astra">;
                route: z.ZodLiteral<"cap-ricerca">;
            }, z.core.$strict>;
            fable: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                researchId: z.ZodNullable<z.ZodString>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"fable">;
                route: z.ZodLiteral<"regia">;
            }, z.core.$strict>;
        }, z.core.$strict>;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        formatId: z.ZodString;
        mandateRevision: z.ZodNumber;
        mandateDigest: z.ZodString;
        approval: z.ZodNull;
        startedBy: z.ZodString;
        reports: z.ZodObject<{
            astra: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"astra">;
                route: z.ZodLiteral<"manuale">;
                researchId: z.ZodNull;
            }, z.core.$strict>;
            fable: z.ZodObject<{
                mandateRevision: z.ZodNumber;
                mandateDigest: z.ZodString;
                state: z.ZodEnum<{
                    failed: "failed";
                    completed: "completed";
                    queued: "queued";
                    running: "running";
                    budget_exhausted: "budget_exhausted";
                }>;
                summary: z.ZodNullable<z.ZodString>;
                worksProposed: z.ZodNumber;
                sourcesRead: z.ZodNumber;
                spentUsd: z.ZodNullable<z.ZodNumber>;
                hasReport: z.ZodBoolean;
                startedAt: z.ZodString;
                finishedAt: z.ZodNullable<z.ZodString>;
                failure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    reason: z.ZodEnum<{
                        tetto_esaurito: "tetto_esaurito";
                        ricerca_fallita: "ricerca_fallita";
                        tempo_scaduto: "tempo_scaduto";
                        via_non_disponibile: "via_non_disponibile";
                        rapporto_non_valido: "rapporto_non_valido";
                    }>;
                    detail: z.ZodString;
                    failedAt: z.ZodString;
                }, z.core.$strict>>>;
                researcher: z.ZodLiteral<"fable">;
                route: z.ZodLiteral<"manuale">;
                researchId: z.ZodNull;
            }, z.core.$strict>;
        }, z.core.$strict>;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>]>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: format research ReportGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatResearchReportGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/:formatId/ricerche/:researcher/rapporto";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        researcher: z.ZodEnum<{
            astra: "astra";
            fable: "fable";
        }>;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        mandateDigest: z.ZodString;
        markdown: z.ZodString;
        works: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            whereToWatch: z.ZodString;
            why: z.ZodString;
            access: z.ZodEnum<{
                pubblica: "pubblica";
                protetta: "protetta";
            }>;
            url: z.ZodNullable<z.ZodURL>;
        }, z.core.$strict>>;
        sourcesRead: z.ZodNumber;
        spentUsd: z.ZodNullable<z.ZodNumber>;
        researcher: z.ZodEnum<{
            astra: "astra";
            fable: "fable";
        }>;
        digest: z.ZodString;
        recordedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: format ComparisonPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatComparisonPutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/format/:formatId/confronto";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        mandateDigest: z.ZodString;
        reportDigests: z.ZodObject<{
            astra: z.ZodString;
            fable: z.ZodString;
        }, z.core.$strict>;
        works: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            whereToWatch: z.ZodString;
            why: z.ZodString;
            access: z.ZodEnum<{
                pubblica: "pubblica";
                protetta: "protetta";
            }>;
            url: z.ZodNullable<z.ZodURL>;
            proposedBy: z.ZodArray<z.ZodEnum<{
                astra: "astra";
                fable: "fable";
            }>>;
            addedByUser: z.ZodBoolean;
        }, z.core.$strict>>;
        points: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            section: z.ZodEnum<{
                concordano: "concordano";
                "solo-uno": "solo-uno";
                divergono: "divergono";
                "da-verificare": "da-verificare";
            }>;
            topic: z.ZodString;
            question: z.ZodString;
            positions: z.ZodObject<{
                astra: z.ZodNullable<z.ZodObject<{
                    says: z.ZodString;
                    why: z.ZodString;
                }, z.core.$strict>>;
                fable: z.ZodNullable<z.ZodObject<{
                    says: z.ZodString;
                    why: z.ZodString;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            workIds: z.ZodArray<z.ZodString>;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        mandateDigest: z.ZodString;
        reportDigests: z.ZodObject<{
            astra: z.ZodString;
            fable: z.ZodString;
        }, z.core.$strict>;
        works: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            whereToWatch: z.ZodString;
            why: z.ZodString;
            access: z.ZodEnum<{
                pubblica: "pubblica";
                protetta: "protetta";
            }>;
            url: z.ZodNullable<z.ZodURL>;
            proposedBy: z.ZodArray<z.ZodEnum<{
                astra: "astra";
                fable: "fable";
            }>>;
            addedByUser: z.ZodBoolean;
        }, z.core.$strict>>;
        points: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            section: z.ZodEnum<{
                concordano: "concordano";
                "solo-uno": "solo-uno";
                divergono: "divergono";
                "da-verificare": "da-verificare";
            }>;
            topic: z.ZodString;
            question: z.ZodString;
            positions: z.ZodObject<{
                astra: z.ZodNullable<z.ZodObject<{
                    says: z.ZodString;
                    why: z.ZodString;
                }, z.core.$strict>>;
                fable: z.ZodNullable<z.ZodObject<{
                    says: z.ZodString;
                    why: z.ZodString;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            workIds: z.ZodArray<z.ZodString>;
        }, z.core.$strict>>;
        formatId: z.ZodString;
        revision: z.ZodNumber;
        digest: z.ZodString;
        composedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: format ComparisonGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatComparisonGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/:formatId/confronto";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        mandateDigest: z.ZodString;
        reportDigests: z.ZodObject<{
            astra: z.ZodString;
            fable: z.ZodString;
        }, z.core.$strict>;
        works: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            whereToWatch: z.ZodString;
            why: z.ZodString;
            access: z.ZodEnum<{
                pubblica: "pubblica";
                protetta: "protetta";
            }>;
            url: z.ZodNullable<z.ZodURL>;
            proposedBy: z.ZodArray<z.ZodEnum<{
                astra: "astra";
                fable: "fable";
            }>>;
            addedByUser: z.ZodBoolean;
        }, z.core.$strict>>;
        points: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            section: z.ZodEnum<{
                concordano: "concordano";
                "solo-uno": "solo-uno";
                divergono: "divergono";
                "da-verificare": "da-verificare";
            }>;
            topic: z.ZodString;
            question: z.ZodString;
            positions: z.ZodObject<{
                astra: z.ZodNullable<z.ZodObject<{
                    says: z.ZodString;
                    why: z.ZodString;
                }, z.core.$strict>>;
                fable: z.ZodNullable<z.ZodObject<{
                    says: z.ZodString;
                    why: z.ZodString;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            workIds: z.ZodArray<z.ZodString>;
        }, z.core.$strict>>;
        formatId: z.ZodString;
        revision: z.ZodNumber;
        digest: z.ZodString;
        composedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: format SelectionPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatSelectionPutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/format/:formatId/scelta";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        comparisonRevision: z.ZodNumber;
        comparisonDigest: z.ZodString;
        workIds: z.ZodArray<z.ZodString>;
        userWorks: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            whereToWatch: z.ZodString;
            why: z.ZodString;
            access: z.ZodEnum<{
                pubblica: "pubblica";
                protetta: "protetta";
            }>;
            url: z.ZodNullable<z.ZodURL>;
        }, z.core.$strict>>;
        decisions: z.ZodArray<z.ZodObject<{
            pointId: z.ZodString;
            decision: z.ZodEnum<{
                "da-decidere": "da-decidere";
                "deciso-da-te": "deciso-da-te";
                "lo-dicono-le-misure": "lo-dicono-le-misure";
            }>;
            note: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        confirmedBy: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        confirmedAt: z.ZodString;
        comparisonRevision: z.ZodNumber;
        comparisonDigest: z.ZodString;
        workIds: z.ZodArray<z.ZodString>;
        userWorks: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            whereToWatch: z.ZodString;
            why: z.ZodString;
            access: z.ZodEnum<{
                pubblica: "pubblica";
                protetta: "protetta";
            }>;
            url: z.ZodNullable<z.ZodURL>;
        }, z.core.$strict>>;
        decisions: z.ZodArray<z.ZodObject<{
            pointId: z.ZodString;
            decision: z.ZodEnum<{
                "da-decidere": "da-decidere";
                "deciso-da-te": "deciso-da-te";
                "lo-dicono-le-misure": "lo-dicono-le-misure";
            }>;
            note: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        confirmedBy: z.ZodString;
        formatId: z.ZodString;
        revision: z.ZodNumber;
        mandateDigest: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: format SelectionGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatSelectionGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/:formatId/scelta";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        confirmedAt: z.ZodString;
        comparisonRevision: z.ZodNumber;
        comparisonDigest: z.ZodString;
        workIds: z.ZodArray<z.ZodString>;
        userWorks: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            whereToWatch: z.ZodString;
            why: z.ZodString;
            access: z.ZodEnum<{
                pubblica: "pubblica";
                protetta: "protetta";
            }>;
            url: z.ZodNullable<z.ZodURL>;
        }, z.core.$strict>>;
        decisions: z.ZodArray<z.ZodObject<{
            pointId: z.ZodString;
            decision: z.ZodEnum<{
                "da-decidere": "da-decidere";
                "deciso-da-te": "deciso-da-te";
                "lo-dicono-le-misure": "lo-dicono-le-misure";
            }>;
            note: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        confirmedBy: z.ZodString;
        formatId: z.ZodString;
        revision: z.ZodNumber;
        mandateDigest: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: list works. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatWorkListContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/:formatId/opere";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        formatId: z.ZodString;
        works: z.ZodArray<z.ZodObject<{
            workId: z.ZodString;
            kind: z.ZodEnum<{
                opera: "opera";
                "nostra-puntata": "nostra-puntata";
            }>;
            title: z.ZodString;
            access: z.ZodEnum<{
                pubblica: "pubblica";
                protetta: "protetta";
            }>;
            origin: z.ZodString;
            durationSeconds: z.ZodNumber;
            measuredSeconds: z.ZodNumber;
            status: z.ZodEnum<{
                "in-corso": "in-corso";
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            tracksMeasured: z.ZodNumber;
        }, z.core.$strict>>;
        preparations: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            workId: z.ZodString;
            state: z.ZodLiteral<"in-corso">;
        }, z.core.$strict>, z.ZodObject<{
            workId: z.ZodString;
            state: z.ZodLiteral<"fallita">;
            failure: z.ZodEnum<{
                tempo_scaduto: "tempo_scaduto";
                url_non_valida: "url_non_valida";
                host_non_risolto: "host_non_risolto";
                rete_interna: "rete_interna";
                troppi_redirect: "troppi_redirect";
                errore_http: "errore_http";
                non_e_un_video: "non_e_un_video";
                sito_non_ammesso: "sito_non_ammesso";
                pagina_non_scaricabile: "pagina_non_scaricabile";
                video_troppo_grande: "video_troppo_grande";
                video_troppo_lungo: "video_troppo_lungo";
                scarico_fallito: "scarico_fallito";
                limiti_non_validi: "limiti_non_validi";
                niente_audio: "niente_audio";
                errore_interno: "errore_interno";
            }>;
        }, z.core.$strict>], "state">>>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: read one work. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatWorkGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/:formatId/opere/:workId";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
        access: z.ZodLiteral<"pubblica">;
        source: z.ZodObject<{
            method: z.ZodEnum<{
                "scarico-pubblico": "scarico-pubblico";
                "nostro-montato": "nostro-montato";
                "file-caricato": "file-caricato";
            }>;
            origin: z.ZodString;
            url: z.ZodNullable<z.ZodURL>;
            takenAt: z.ZodString;
            takenBy: z.ZodString;
        }, z.core.$strict>;
        tracks: z.ZodObject<{
            fotogrammi: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            formaOnda: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            spettro: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            pause: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            chiParla: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            battuteRisate: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            musica: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
        }, z.core.$strict>;
        measures: z.ZodNullable<z.ZodObject<{
            measuredSeconds: z.ZodNumber;
            shotCount: z.ZodNumber;
            meanShotSeconds: z.ZodNullable<z.ZodNumber>;
            wordsPerMinute: z.ZodNullable<z.ZodNumber>;
            pauseCount: z.ZodNullable<z.ZodNumber>;
            longestPauseSeconds: z.ZodNullable<z.ZodNumber>;
            meanPauseBeforeLineSeconds: z.ZodNullable<z.ZodNumber>;
            laughsPerMinute: z.ZodNullable<z.ZodNumber>;
            secondsBetweenJokes: z.ZodNullable<z.ZodNumber>;
            coldOpenSeconds: z.ZodNullable<z.ZodNumber>;
            musicSharePct: z.ZodNullable<z.ZodNumber>;
            speakers: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                label: z.ZodString;
                name: z.ZodNullable<z.ZodString>;
                nameSource: z.ZodNullable<z.ZodEnum<{
                    sottotitoli: "sottotitoli";
                    "scritto-da-te": "scritto-da-te";
                }>>;
                speakingSeconds: z.ZodNumber;
                sharePct: z.ZodNumber;
            }, z.core.$strict>>;
            pairs: z.ZodArray<z.ZodObject<{
                a: z.ZodString;
                b: z.ZodString;
                exchanges: z.ZodNumber;
                sharePct: z.ZodNumber;
            }, z.core.$strict>>;
            speechPauses: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                minPauseS: z.ZodNumber;
                silentCount: z.ZodNumber;
                medianSilentSeconds: z.ZodNullable<z.ZodNumber>;
                longestSilentSeconds: z.ZodNullable<z.ZodNumber>;
                withRoomCount: z.ZodNumber;
                medianWithRoomSeconds: z.ZodNullable<z.ZodNumber>;
                beforeLaughCount: z.ZodNumber;
                medianBeforeLaughSeconds: z.ZodNullable<z.ZodNumber>;
                moments: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        muta: "muta";
                        "con-la-sala": "con-la-sala";
                    }>;
                }, z.core.$strict>>;
            }, z.core.$strict>>>;
            room: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                laughCount: z.ZodNumber;
                laughSeconds: z.ZodNumber;
                laughSharePct: z.ZodNumber;
                medianLaughSeconds: z.ZodNullable<z.ZodNumber>;
                longestLaughSeconds: z.ZodNullable<z.ZodNumber>;
                applauseCount: z.ZodNumber;
                applauseSeconds: z.ZodNumber;
                restartCount: z.ZodNumber;
                medianRestartSeconds: z.ZodNullable<z.ZodNumber>;
                restartsBeforeEnd: z.ZodNumber;
            }, z.core.$strict>>>;
        }, z.core.$strict>>;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        formatId: z.ZodString;
        workId: z.ZodString;
        kind: z.ZodEnum<{
            opera: "opera";
            "nostra-puntata": "nostra-puntata";
        }>;
        title: z.ZodString;
        durationSeconds: z.ZodNumber;
        status: z.ZodEnum<{
            "in-corso": "in-corso";
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        measuredWith: z.ZodNullable<z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>>;
        measuredAt: z.ZodNullable<z.ZodString>;
        revision: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        access: z.ZodLiteral<"protetta">;
        source: z.ZodObject<{
            method: z.ZodLiteral<"pacchetto-browser">;
            origin: z.ZodString;
            takenAt: z.ZodString;
            takenBy: z.ZodString;
            packageDigest: z.ZodString;
        }, z.core.$strict>;
        tracks: z.ZodObject<{
            fotogrammi: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            pause: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            chiParla: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            battuteRisate: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            formaOnda: z.ZodObject<{
                status: z.ZodLiteral<"assente-opera-protetta">;
            }, z.core.$strict>;
            spettro: z.ZodObject<{
                status: z.ZodLiteral<"assente-opera-protetta">;
            }, z.core.$strict>;
            musica: z.ZodObject<{
                status: z.ZodLiteral<"assente-opera-protetta">;
            }, z.core.$strict>;
        }, z.core.$strict>;
        measures: z.ZodNullable<z.ZodObject<{
            measuredSeconds: z.ZodNumber;
            shotCount: z.ZodNumber;
            meanShotSeconds: z.ZodNullable<z.ZodNumber>;
            wordsPerMinute: z.ZodNullable<z.ZodNumber>;
            pauseCount: z.ZodNullable<z.ZodNumber>;
            longestPauseSeconds: z.ZodNullable<z.ZodNumber>;
            laughsPerMinute: z.ZodNullable<z.ZodNumber>;
            secondsBetweenJokes: z.ZodNullable<z.ZodNumber>;
            coldOpenSeconds: z.ZodNullable<z.ZodNumber>;
            speakers: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                label: z.ZodString;
                name: z.ZodNullable<z.ZodString>;
                nameSource: z.ZodNullable<z.ZodEnum<{
                    sottotitoli: "sottotitoli";
                    "scritto-da-te": "scritto-da-te";
                }>>;
                speakingSeconds: z.ZodNumber;
                sharePct: z.ZodNumber;
            }, z.core.$strict>>;
            pairs: z.ZodArray<z.ZodObject<{
                a: z.ZodString;
                b: z.ZodString;
                exchanges: z.ZodNumber;
                sharePct: z.ZodNumber;
            }, z.core.$strict>>;
            meanPauseBeforeLineSeconds: z.ZodNull;
            musicSharePct: z.ZodNull;
            speechPauses: z.ZodOptional<z.ZodNull>;
            room: z.ZodOptional<z.ZodNull>;
        }, z.core.$strict>>;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        formatId: z.ZodString;
        workId: z.ZodString;
        kind: z.ZodEnum<{
            opera: "opera";
            "nostra-puntata": "nostra-puntata";
        }>;
        title: z.ZodString;
        durationSeconds: z.ZodNumber;
        status: z.ZodEnum<{
            "in-corso": "in-corso";
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        measuredWith: z.ZodNullable<z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>>;
        measuredAt: z.ZodNullable<z.ZodString>;
        revision: z.ZodNumber;
    }, z.core.$strict>], "access">;
    readonly responseStatus: 200;
};
/** cap-video -> engine: retry the failed download of a selected public work; answers the work list. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatWorkDownloadRetryContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/format/:formatId/opere/:workId/scarico";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        formatId: z.ZodString;
        works: z.ZodArray<z.ZodObject<{
            workId: z.ZodString;
            kind: z.ZodEnum<{
                opera: "opera";
                "nostra-puntata": "nostra-puntata";
            }>;
            title: z.ZodString;
            access: z.ZodEnum<{
                pubblica: "pubblica";
                protetta: "protetta";
            }>;
            origin: z.ZodString;
            durationSeconds: z.ZodNumber;
            measuredSeconds: z.ZodNumber;
            status: z.ZodEnum<{
                "in-corso": "in-corso";
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            tracksMeasured: z.ZodNumber;
        }, z.core.$strict>>;
        preparations: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            workId: z.ZodString;
            state: z.ZodLiteral<"in-corso">;
        }, z.core.$strict>, z.ZodObject<{
            workId: z.ZodString;
            state: z.ZodLiteral<"fallita">;
            failure: z.ZodEnum<{
                tempo_scaduto: "tempo_scaduto";
                url_non_valida: "url_non_valida";
                host_non_risolto: "host_non_risolto";
                rete_interna: "rete_interna";
                troppi_redirect: "troppi_redirect";
                errore_http: "errore_http";
                non_e_un_video: "non_e_un_video";
                sito_non_ammesso: "sito_non_ammesso";
                pagina_non_scaricabile: "pagina_non_scaricabile";
                video_troppo_grande: "video_troppo_grande";
                video_troppo_lungo: "video_troppo_lungo";
                scarico_fallito: "scarico_fallito";
                limiti_non_validi: "limiti_non_validi";
                niente_audio: "niente_audio";
                errore_interno: "errore_interno";
            }>;
        }, z.core.$strict>], "state">>>;
    }, z.core.$strict>;
    readonly responseStatus: 202;
};
/** cap-video -> engine: quote the measure of a work. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatMeasureQuoteContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/format/:formatId/opere/:workId/misura/preventivo";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        selectionRevision: z.ZodNumber;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        workId: z.ZodString;
        selectionRevision: z.ZodNumber;
        durationSeconds: z.ZodNumber;
        parts: z.ZodObject<{
            immagine: z.ZodObject<{
                estimatedUsd: z.ZodNullable<z.ZodNumber>;
                paid: z.ZodBoolean;
                alreadyPaid: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>;
            audio: z.ZodNullable<z.ZodObject<{
                estimatedUsd: z.ZodNullable<z.ZodNumber>;
                paid: z.ZodBoolean;
                alreadyPaid: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
            parlato: z.ZodObject<{
                estimatedUsd: z.ZodNullable<z.ZodNumber>;
                paid: z.ZodBoolean;
                alreadyPaid: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>;
        }, z.core.$strict>;
        estimatedUsd: z.ZodNullable<z.ZodNumber>;
        capUsd: z.ZodNumber;
        tariffDate: z.ZodString;
        tariffFresh: z.ZodBoolean;
        expiresAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: start the approved measure of a work. The engine refuses spesa_non_approvata, tetto_superato and preventivo_scaduto. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatMeasureStartContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/format/:formatId/opere/:workId/misura";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        quoteId: z.ZodString;
        selectionRevision: z.ZodNumber;
        approvedUsd: z.ZodNumber;
        approvedBy: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
        selectionRevision: z.ZodNumber;
        approval: z.ZodObject<{
            quoteId: z.ZodString;
            approvedUsd: z.ZodNumber;
            approvedBy: z.ZodString;
            approvedAt: z.ZodString;
        }, z.core.$strict>;
        status: z.ZodEnum<{
            "in-corso": "in-corso";
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        parts: z.ZodObject<{
            immagine: z.ZodEnum<{
                "da-fare": "da-fare";
                "in-corso": "in-corso";
                fallita: "fallita";
                fatta: "fatta";
            }>;
            audio: z.ZodNullable<z.ZodEnum<{
                "da-fare": "da-fare";
                "in-corso": "in-corso";
                fallita: "fallita";
                fatta: "fatta";
            }>>;
            parlato: z.ZodEnum<{
                "da-fare": "da-fare";
                "in-corso": "in-corso";
                fallita: "fallita";
                fatta: "fatta";
            }>;
        }, z.core.$strict>;
        spentUsd: z.ZodNullable<z.ZodNumber>;
        error: z.ZodNullable<z.ZodString>;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 202;
};
/** cap-video -> engine: read the measure of a work. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatMeasureGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/:formatId/opere/:workId/misura";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
        selectionRevision: z.ZodNumber;
        approval: z.ZodObject<{
            quoteId: z.ZodString;
            approvedUsd: z.ZodNumber;
            approvedBy: z.ZodString;
            approvedAt: z.ZodString;
        }, z.core.$strict>;
        status: z.ZodEnum<{
            "in-corso": "in-corso";
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        parts: z.ZodObject<{
            immagine: z.ZodEnum<{
                "da-fare": "da-fare";
                "in-corso": "in-corso";
                fallita: "fallita";
                fatta: "fatta";
            }>;
            audio: z.ZodNullable<z.ZodEnum<{
                "da-fare": "da-fare";
                "in-corso": "in-corso";
                fallita: "fallita";
                fatta: "fatta";
            }>>;
            parlato: z.ZodEnum<{
                "da-fare": "da-fare";
                "in-corso": "in-corso";
                fallita: "fallita";
                fatta: "fatta";
            }>;
        }, z.core.$strict>;
        spentUsd: z.ZodNullable<z.ZodNumber>;
        error: z.ZodNullable<z.ZodString>;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: image of a track of a work. The response is a binary image. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatWorkImageGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/:formatId/opere/:workId/immagini/:image";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
        image: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseMediaTypes: readonly ["image/png", "image/jpeg"];
    readonly responseStatus: 200;
};
/** cap-video -> engine: listen to a stretch of a public work; a protected work is refused with niente_audio. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatWorkListenContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/:formatId/opere/:workId/ascolto";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        fromS: z.ZodString;
        toS: z.ZodString;
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseMediaTypes: readonly ["audio/mpeg"];
    readonly responseStatus: 200;
};
/** cap-video -> engine: manifest of the package of a protected work, sent before its frames. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatPackagePutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/format/:formatId/opere/:workId/pacchetto";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        durationSeconds: z.ZodNumber;
        provenance: z.ZodObject<{
            service: z.ZodString;
            title: z.ZodString;
            capturedFrom: z.ZodLiteral<"browser-di-chi-guarda">;
            capturedAt: z.ZodString;
            capturedBy: z.ZodString;
            procedure: z.ZodObject<{
                id: z.ZodString;
                version: z.ZodNumber;
            }, z.core.$strict>;
        }, z.core.$strict>;
        subtitles: z.ZodObject<{
            language: z.ZodString;
            cues: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                text: z.ZodString;
                speaker: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        frames: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            atS: z.ZodNumber;
            sha256: z.ZodString;
            bytes: z.ZodNumber;
            mediaType: z.ZodEnum<{
                "image/png": "image/png";
                "image/jpeg": "image/jpeg";
            }>;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        durationSeconds: z.ZodNumber;
        provenance: z.ZodObject<{
            service: z.ZodString;
            title: z.ZodString;
            capturedFrom: z.ZodLiteral<"browser-di-chi-guarda">;
            capturedAt: z.ZodString;
            capturedBy: z.ZodString;
            procedure: z.ZodObject<{
                id: z.ZodString;
                version: z.ZodNumber;
            }, z.core.$strict>;
        }, z.core.$strict>;
        subtitles: z.ZodObject<{
            language: z.ZodString;
            cues: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                text: z.ZodString;
                speaker: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        frames: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            atS: z.ZodNumber;
            sha256: z.ZodString;
            bytes: z.ZodNumber;
            mediaType: z.ZodEnum<{
                "image/png": "image/png";
                "image/jpeg": "image/jpeg";
            }>;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
        formatId: z.ZodString;
        workId: z.ZodString;
        digest: z.ZodString;
        recordedAt: z.ZodString;
        framesReceived: z.ZodNumber;
        framesRejectedBlack: z.ZodNumber;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: one frame of the package as a binary image; a name outside the manifest, a different digest and black frames are refused. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatPackageFramePutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/format/:formatId/opere/:workId/pacchetto/fotogrammi/:image";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
        image: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly bodyMediaTypes: readonly ["image/png", "image/jpeg"];
    readonly maxBodyBytes: number;
    readonly responseSchema: z.ZodObject<{
        durationSeconds: z.ZodNumber;
        provenance: z.ZodObject<{
            service: z.ZodString;
            title: z.ZodString;
            capturedFrom: z.ZodLiteral<"browser-di-chi-guarda">;
            capturedAt: z.ZodString;
            capturedBy: z.ZodString;
            procedure: z.ZodObject<{
                id: z.ZodString;
                version: z.ZodNumber;
            }, z.core.$strict>;
        }, z.core.$strict>;
        subtitles: z.ZodObject<{
            language: z.ZodString;
            cues: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                text: z.ZodString;
                speaker: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        frames: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            atS: z.ZodNumber;
            sha256: z.ZodString;
            bytes: z.ZodNumber;
            mediaType: z.ZodEnum<{
                "image/png": "image/png";
                "image/jpeg": "image/jpeg";
            }>;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
        formatId: z.ZodString;
        workId: z.ZodString;
        digest: z.ZodString;
        recordedAt: z.ZodString;
        framesReceived: z.ZodNumber;
        framesRejectedBlack: z.ZodNumber;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: read the package of a protected work. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatPackageGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/:formatId/opere/:workId/pacchetto";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        durationSeconds: z.ZodNumber;
        provenance: z.ZodObject<{
            service: z.ZodString;
            title: z.ZodString;
            capturedFrom: z.ZodLiteral<"browser-di-chi-guarda">;
            capturedAt: z.ZodString;
            capturedBy: z.ZodString;
            procedure: z.ZodObject<{
                id: z.ZodString;
                version: z.ZodNumber;
            }, z.core.$strict>;
        }, z.core.$strict>;
        subtitles: z.ZodObject<{
            language: z.ZodString;
            cues: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                text: z.ZodString;
                speaker: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        frames: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            atS: z.ZodNumber;
            sha256: z.ZodString;
            bytes: z.ZodNumber;
            mediaType: z.ZodEnum<{
                "image/png": "image/png";
                "image/jpeg": "image/jpeg";
            }>;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
        formatId: z.ZodString;
        workId: z.ZodString;
        digest: z.ZodString;
        recordedAt: z.ZodString;
        framesReceived: z.ZodNumber;
        framesRejectedBlack: z.ZodNumber;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: format ReadingsPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatReadingsPutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/format/:formatId/opere/:workId/letture";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        workRevision: z.ZodNumber;
        readings: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            kind: z.ZodEnum<{
                blocco: "blocco";
                gancio: "gancio";
                ruolo: "ruolo";
            }>;
            label: z.ZodString;
            text: z.ZodString;
            span: z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
            }, z.core.$strict>;
            block: z.ZodNullable<z.ZodEnum<{
                "apertura-a-freddo": "apertura-a-freddo";
                problema: "problema";
                peggiora: "peggiora";
                "si-risolve": "si-risolve";
                coda: "coda";
            }>>;
            hook: z.ZodNullable<z.ZodEnum<{
                apertura: "apertura";
                meta: "meta";
                chiusura: "chiusura";
                nessuno: "nessuno";
            }>>;
            speakerId: z.ZodNullable<z.ZodString>;
            role: z.ZodNullable<z.ZodEnum<{
                protagonista: "protagonista";
                spalla: "spalla";
                guastafeste: "guastafeste";
                altro: "altro";
            }>>;
            givenBy: z.ZodObject<{
                model: z.ZodString;
                route: z.ZodEnum<{
                    "cap-ricerca": "cap-ricerca";
                    regia: "regia";
                }>;
                at: z.ZodString;
            }, z.core.$strict>;
            checkedBy: z.ZodObject<{
                model: z.ZodString;
                route: z.ZodEnum<{
                    "cap-ricerca": "cap-ricerca";
                    regia: "regia";
                }>;
                at: z.ZodString;
            }, z.core.$strict>;
            outcome: z.ZodEnum<{
                confermata: "confermata";
                smentita: "smentita";
                "da-rileggere": "da-rileggere";
            }>;
            outcomeNote: z.ZodNullable<z.ZodString>;
            evidence: z.ZodNullable<z.ZodObject<{
                track: z.ZodEnum<{
                    fotogrammi: "fotogrammi";
                    "forma-onda": "forma-onda";
                    spettro: "spettro";
                    pause: "pause";
                    "chi-parla": "chi-parla";
                    "battute-risate": "battute-risate";
                    musica: "musica";
                }>;
                span: z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                }, z.core.$strict>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        workRevision: z.ZodNumber;
        readings: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            kind: z.ZodEnum<{
                blocco: "blocco";
                gancio: "gancio";
                ruolo: "ruolo";
            }>;
            label: z.ZodString;
            text: z.ZodString;
            span: z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
            }, z.core.$strict>;
            block: z.ZodNullable<z.ZodEnum<{
                "apertura-a-freddo": "apertura-a-freddo";
                problema: "problema";
                peggiora: "peggiora";
                "si-risolve": "si-risolve";
                coda: "coda";
            }>>;
            hook: z.ZodNullable<z.ZodEnum<{
                apertura: "apertura";
                meta: "meta";
                chiusura: "chiusura";
                nessuno: "nessuno";
            }>>;
            speakerId: z.ZodNullable<z.ZodString>;
            role: z.ZodNullable<z.ZodEnum<{
                protagonista: "protagonista";
                spalla: "spalla";
                guastafeste: "guastafeste";
                altro: "altro";
            }>>;
            givenBy: z.ZodObject<{
                model: z.ZodString;
                route: z.ZodEnum<{
                    "cap-ricerca": "cap-ricerca";
                    regia: "regia";
                }>;
                at: z.ZodString;
            }, z.core.$strict>;
            checkedBy: z.ZodObject<{
                model: z.ZodString;
                route: z.ZodEnum<{
                    "cap-ricerca": "cap-ricerca";
                    regia: "regia";
                }>;
                at: z.ZodString;
            }, z.core.$strict>;
            outcome: z.ZodEnum<{
                confermata: "confermata";
                smentita: "smentita";
                "da-rileggere": "da-rileggere";
            }>;
            outcomeNote: z.ZodNullable<z.ZodString>;
            evidence: z.ZodNullable<z.ZodObject<{
                track: z.ZodEnum<{
                    fotogrammi: "fotogrammi";
                    "forma-onda": "forma-onda";
                    spettro: "spettro";
                    pause: "pause";
                    "chi-parla": "chi-parla";
                    "battute-risate": "battute-risate";
                    musica: "musica";
                }>;
                span: z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                }, z.core.$strict>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        formatId: z.ZodString;
        workId: z.ZodString;
        revision: z.ZodNumber;
        digest: z.ZodString;
        composedAt: z.ZodString;
        counts: z.ZodObject<{
            given: z.ZodNumber;
            confirmed: z.ZodNumber;
            refuted: z.ZodNumber;
            toReread: z.ZodNumber;
        }, z.core.$strict>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: format ReadingsGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatReadingsGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/:formatId/opere/:workId/letture";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        workRevision: z.ZodNumber;
        readings: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            kind: z.ZodEnum<{
                blocco: "blocco";
                gancio: "gancio";
                ruolo: "ruolo";
            }>;
            label: z.ZodString;
            text: z.ZodString;
            span: z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
            }, z.core.$strict>;
            block: z.ZodNullable<z.ZodEnum<{
                "apertura-a-freddo": "apertura-a-freddo";
                problema: "problema";
                peggiora: "peggiora";
                "si-risolve": "si-risolve";
                coda: "coda";
            }>>;
            hook: z.ZodNullable<z.ZodEnum<{
                apertura: "apertura";
                meta: "meta";
                chiusura: "chiusura";
                nessuno: "nessuno";
            }>>;
            speakerId: z.ZodNullable<z.ZodString>;
            role: z.ZodNullable<z.ZodEnum<{
                protagonista: "protagonista";
                spalla: "spalla";
                guastafeste: "guastafeste";
                altro: "altro";
            }>>;
            givenBy: z.ZodObject<{
                model: z.ZodString;
                route: z.ZodEnum<{
                    "cap-ricerca": "cap-ricerca";
                    regia: "regia";
                }>;
                at: z.ZodString;
            }, z.core.$strict>;
            checkedBy: z.ZodObject<{
                model: z.ZodString;
                route: z.ZodEnum<{
                    "cap-ricerca": "cap-ricerca";
                    regia: "regia";
                }>;
                at: z.ZodString;
            }, z.core.$strict>;
            outcome: z.ZodEnum<{
                confermata: "confermata";
                smentita: "smentita";
                "da-rileggere": "da-rileggere";
            }>;
            outcomeNote: z.ZodNullable<z.ZodString>;
            evidence: z.ZodNullable<z.ZodObject<{
                track: z.ZodEnum<{
                    fotogrammi: "fotogrammi";
                    "forma-onda": "forma-onda";
                    spettro: "spettro";
                    pause: "pause";
                    "chi-parla": "chi-parla";
                    "battute-risate": "battute-risate";
                    musica: "musica";
                }>;
                span: z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                }, z.core.$strict>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        formatId: z.ZodString;
        workId: z.ZodString;
        revision: z.ZodNumber;
        digest: z.ZodString;
        composedAt: z.ZodString;
        counts: z.ZodObject<{
            given: z.ZodNumber;
            confirmed: z.ZodNumber;
            refuted: z.ZodNumber;
            toReread: z.ZodNumber;
        }, z.core.$strict>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: format WorksComparisonGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatWorksComparisonGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/:formatId/opere-a-confronto";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        formatId: z.ZodString;
        ourWorkId: z.ZodNullable<z.ZodString>;
        workIds: z.ZodArray<z.ZodString>;
        rows: z.ZodArray<z.ZodObject<{
            measure: z.ZodEnum<{
                "apertura-a-freddo": "apertura-a-freddo";
                "durata-media-piani": "durata-media-piani";
                "parole-al-minuto": "parole-al-minuto";
                "pausa-prima-battuta": "pausa-prima-battuta";
                "battuta-ogni": "battuta-ogni";
                "spazio-protagonista": "spazio-protagonista";
                "musica-sul-totale": "musica-sul-totale";
            }>;
            unit: z.ZodEnum<{
                "parole-al-minuto": "parole-al-minuto";
                secondi: "secondi";
                percento: "percento";
            }>;
            band: z.ZodNullable<z.ZodObject<{
                min: z.ZodNullable<z.ZodNumber>;
                max: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            cells: z.ZodArray<z.ZodObject<{
                workId: z.ZodString;
                value: z.ZodNullable<z.ZodNumber>;
                missing: z.ZodNullable<z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    "niente-audio": "niente-audio";
                    "non-c-e": "non-c-e";
                }>>;
                inBand: z.ZodNullable<z.ZodBoolean>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        composedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: the mandates of the readings of a measured work (same for both readers). Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatReadingMandatesGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/:formatId/opere/:workId/letture/mandati";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
        workRevision: z.ZodNumber;
        parts: z.ZodArray<z.ZodObject<{
            index: z.ZodNumber;
            fromS: z.ZodNumber;
            toS: z.ZodNumber;
            mandate: z.ZodString;
            mandateDigest: z.ZodString;
            shortened: z.ZodBoolean;
        }, z.core.$strict>>;
        composedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: format reading round Quote. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatReadingQuoteContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/format/:formatId/opere/:workId/letture/preventivo";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        workRevision: z.ZodNumber;
        astraTariff: z.ZodOptional<z.ZodObject<{
            tariffDate: z.ZodString;
            confirmed: z.ZodBoolean;
            minimumUsd: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        id: z.ZodString;
        workId: z.ZodString;
        workRevision: z.ZodNumber;
        parts: z.ZodNumber;
        readers: z.ZodObject<{
            astra: z.ZodObject<{
                estimatedUsd: z.ZodNullable<z.ZodNumber>;
                capUsd: z.ZodNumber;
            }, z.core.$strict>;
            fable: z.ZodObject<{
                estimatedUsd: z.ZodNullable<z.ZodNumber>;
                capUsd: z.ZodNumber;
            }, z.core.$strict>;
        }, z.core.$strict>;
        estimatedUsd: z.ZodNullable<z.ZodNumber>;
        capUsd: z.ZodNumber;
        tariffDate: z.ZodString;
        tariffFresh: z.ZodBoolean;
        expiresAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: format reading round Start. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatReadingStartContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/format/:formatId/opere/:workId/letture/giro";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        quoteId: z.ZodString;
        workRevision: z.ZodNumber;
        approvedUsd: z.ZodNumber;
        approvedBy: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
        workRevision: z.ZodNumber;
        approval: z.ZodObject<{
            quoteId: z.ZodString;
            approvedUsd: z.ZodNumber;
            approvedBy: z.ZodString;
            approvedAt: z.ZodString;
        }, z.core.$strict>;
        boxes: z.ZodArray<z.ZodObject<{
            reader: z.ZodEnum<{
                astra: "astra";
                fable: "fable";
            }>;
            part: z.ZodNumber;
            state: z.ZodEnum<{
                fallita: "fallita";
                "in-coda": "in-coda";
                lanciata: "lanciata";
                consegnata: "consegnata";
            }>;
            researchId: z.ZodNullable<z.ZodString>;
            model: z.ZodNullable<z.ZodString>;
            failure: z.ZodNullable<z.ZodObject<{
                reason: z.ZodEnum<{
                    tetto_esaurito: "tetto_esaurito";
                    ricerca_fallita: "ricerca_fallita";
                    tempo_scaduto: "tempo_scaduto";
                    via_non_disponibile: "via_non_disponibile";
                    rapporto_non_valido: "rapporto_non_valido";
                }>;
                detail: z.ZodString;
                failedAt: z.ZodString;
            }, z.core.$strict>>;
            readingsGiven: z.ZodNullable<z.ZodNumber>;
            readingsDropped: z.ZodNullable<z.ZodNumber>;
            spentUsd: z.ZodNullable<z.ZodNumber>;
            launchedAt: z.ZodNullable<z.ZodString>;
            finishedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        status: z.ZodEnum<{
            complete: "complete";
            "in-corso": "in-corso";
            fallita: "fallita";
            "una-sola": "una-sola";
        }>;
        attempts: z.ZodNumber;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 202;
};
/** cap-video -> engine: format reading round Get. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatReadingRunGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/:formatId/opere/:workId/letture/giro";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
        workRevision: z.ZodNumber;
        approval: z.ZodObject<{
            quoteId: z.ZodString;
            approvedUsd: z.ZodNumber;
            approvedBy: z.ZodString;
            approvedAt: z.ZodString;
        }, z.core.$strict>;
        boxes: z.ZodArray<z.ZodObject<{
            reader: z.ZodEnum<{
                astra: "astra";
                fable: "fable";
            }>;
            part: z.ZodNumber;
            state: z.ZodEnum<{
                fallita: "fallita";
                "in-coda": "in-coda";
                lanciata: "lanciata";
                consegnata: "consegnata";
            }>;
            researchId: z.ZodNullable<z.ZodString>;
            model: z.ZodNullable<z.ZodString>;
            failure: z.ZodNullable<z.ZodObject<{
                reason: z.ZodEnum<{
                    tetto_esaurito: "tetto_esaurito";
                    ricerca_fallita: "ricerca_fallita";
                    tempo_scaduto: "tempo_scaduto";
                    via_non_disponibile: "via_non_disponibile";
                    rapporto_non_valido: "rapporto_non_valido";
                }>;
                detail: z.ZodString;
                failedAt: z.ZodString;
            }, z.core.$strict>>;
            readingsGiven: z.ZodNullable<z.ZodNumber>;
            readingsDropped: z.ZodNullable<z.ZodNumber>;
            spentUsd: z.ZodNullable<z.ZodNumber>;
            launchedAt: z.ZodNullable<z.ZodString>;
            finishedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        status: z.ZodEnum<{
            complete: "complete";
            "in-corso": "in-corso";
            fallita: "fallita";
            "una-sola": "una-sola";
        }>;
        attempts: z.ZodNumber;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: record the launch of one box (reader and part) of a reading round. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatReadingLaunchPutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/format/:formatId/opere/:workId/letture/giro/:reader/:part/lancio";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
        reader: z.ZodEnum<{
            astra: "astra";
            fable: "fable";
        }>;
        part: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        researchId: z.ZodString;
        model: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
        workRevision: z.ZodNumber;
        approval: z.ZodObject<{
            quoteId: z.ZodString;
            approvedUsd: z.ZodNumber;
            approvedBy: z.ZodString;
            approvedAt: z.ZodString;
        }, z.core.$strict>;
        boxes: z.ZodArray<z.ZodObject<{
            reader: z.ZodEnum<{
                astra: "astra";
                fable: "fable";
            }>;
            part: z.ZodNumber;
            state: z.ZodEnum<{
                fallita: "fallita";
                "in-coda": "in-coda";
                lanciata: "lanciata";
                consegnata: "consegnata";
            }>;
            researchId: z.ZodNullable<z.ZodString>;
            model: z.ZodNullable<z.ZodString>;
            failure: z.ZodNullable<z.ZodObject<{
                reason: z.ZodEnum<{
                    tetto_esaurito: "tetto_esaurito";
                    ricerca_fallita: "ricerca_fallita";
                    tempo_scaduto: "tempo_scaduto";
                    via_non_disponibile: "via_non_disponibile";
                    rapporto_non_valido: "rapporto_non_valido";
                }>;
                detail: z.ZodString;
                failedAt: z.ZodString;
            }, z.core.$strict>>;
            readingsGiven: z.ZodNullable<z.ZodNumber>;
            readingsDropped: z.ZodNullable<z.ZodNumber>;
            spentUsd: z.ZodNullable<z.ZodNumber>;
            launchedAt: z.ZodNullable<z.ZodString>;
            finishedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        status: z.ZodEnum<{
            complete: "complete";
            "in-corso": "in-corso";
            fallita: "fallita";
            "una-sola": "una-sola";
        }>;
        attempts: z.ZodNumber;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: record the failure of one box (reader and part) of a reading round. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatReadingFailurePutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/format/:formatId/opere/:workId/letture/giro/:reader/:part/fallimento";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
        reader: z.ZodEnum<{
            astra: "astra";
            fable: "fable";
        }>;
        part: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        reason: z.ZodEnum<{
            tetto_esaurito: "tetto_esaurito";
            ricerca_fallita: "ricerca_fallita";
            tempo_scaduto: "tempo_scaduto";
            via_non_disponibile: "via_non_disponibile";
            rapporto_non_valido: "rapporto_non_valido";
        }>;
        detail: z.ZodString;
        spentUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
        workRevision: z.ZodNumber;
        approval: z.ZodObject<{
            quoteId: z.ZodString;
            approvedUsd: z.ZodNumber;
            approvedBy: z.ZodString;
            approvedAt: z.ZodString;
        }, z.core.$strict>;
        boxes: z.ZodArray<z.ZodObject<{
            reader: z.ZodEnum<{
                astra: "astra";
                fable: "fable";
            }>;
            part: z.ZodNumber;
            state: z.ZodEnum<{
                fallita: "fallita";
                "in-coda": "in-coda";
                lanciata: "lanciata";
                consegnata: "consegnata";
            }>;
            researchId: z.ZodNullable<z.ZodString>;
            model: z.ZodNullable<z.ZodString>;
            failure: z.ZodNullable<z.ZodObject<{
                reason: z.ZodEnum<{
                    tetto_esaurito: "tetto_esaurito";
                    ricerca_fallita: "ricerca_fallita";
                    tempo_scaduto: "tempo_scaduto";
                    via_non_disponibile: "via_non_disponibile";
                    rapporto_non_valido: "rapporto_non_valido";
                }>;
                detail: z.ZodString;
                failedAt: z.ZodString;
            }, z.core.$strict>>;
            readingsGiven: z.ZodNullable<z.ZodNumber>;
            readingsDropped: z.ZodNullable<z.ZodNumber>;
            spentUsd: z.ZodNullable<z.ZodNumber>;
            launchedAt: z.ZodNullable<z.ZodString>;
            finishedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        status: z.ZodEnum<{
            complete: "complete";
            "in-corso": "in-corso";
            fallita: "fallita";
            "una-sola": "una-sola";
        }>;
        attempts: z.ZodNumber;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: deliver the answer of one box (reader and part) of a reading round; the engine finds and checks the readings block. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatReadingDeliveryPutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/format/:formatId/opere/:workId/letture/giro/:reader/:part/consegna";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
        reader: z.ZodEnum<{
            astra: "astra";
            fable: "fable";
        }>;
        part: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        markdown: z.ZodString;
        model: z.ZodString;
        spentUsd: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
        workRevision: z.ZodNumber;
        approval: z.ZodObject<{
            quoteId: z.ZodString;
            approvedUsd: z.ZodNumber;
            approvedBy: z.ZodString;
            approvedAt: z.ZodString;
        }, z.core.$strict>;
        boxes: z.ZodArray<z.ZodObject<{
            reader: z.ZodEnum<{
                astra: "astra";
                fable: "fable";
            }>;
            part: z.ZodNumber;
            state: z.ZodEnum<{
                fallita: "fallita";
                "in-coda": "in-coda";
                lanciata: "lanciata";
                consegnata: "consegnata";
            }>;
            researchId: z.ZodNullable<z.ZodString>;
            model: z.ZodNullable<z.ZodString>;
            failure: z.ZodNullable<z.ZodObject<{
                reason: z.ZodEnum<{
                    tetto_esaurito: "tetto_esaurito";
                    ricerca_fallita: "ricerca_fallita";
                    tempo_scaduto: "tempo_scaduto";
                    via_non_disponibile: "via_non_disponibile";
                    rapporto_non_valido: "rapporto_non_valido";
                }>;
                detail: z.ZodString;
                failedAt: z.ZodString;
            }, z.core.$strict>>;
            readingsGiven: z.ZodNullable<z.ZodNumber>;
            readingsDropped: z.ZodNullable<z.ZodNumber>;
            spentUsd: z.ZodNullable<z.ZodNumber>;
            launchedAt: z.ZodNullable<z.ZodString>;
            finishedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        status: z.ZodEnum<{
            complete: "complete";
            "in-corso": "in-corso";
            fallita: "fallita";
            "una-sola": "una-sola";
        }>;
        attempts: z.ZodNumber;
        startedAt: z.ZodString;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/**
 * cap-video -> engine: upload the video file of our own episode (binary body; the title and the identity are in the query).
 * The engine accepts `nostra-puntata`; any other work is refused with opera_non_ammessa unless the engine allows an uploaded public work.
 * Internal, INTERNAL_SECRET_HEADER.
 */
export declare const officinaVideoFormatWorkUploadPutContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "PUT";
    readonly path: "/api/format/:formatId/opere/:workId/file";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
        title: z.ZodString;
    }, z.core.$strict>;
    readonly bodyMediaTypes: readonly ["video/mp4"];
    readonly maxBodyBytes: number;
    readonly responseSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
        access: z.ZodLiteral<"pubblica">;
        source: z.ZodObject<{
            method: z.ZodEnum<{
                "scarico-pubblico": "scarico-pubblico";
                "nostro-montato": "nostro-montato";
                "file-caricato": "file-caricato";
            }>;
            origin: z.ZodString;
            url: z.ZodNullable<z.ZodURL>;
            takenAt: z.ZodString;
            takenBy: z.ZodString;
        }, z.core.$strict>;
        tracks: z.ZodObject<{
            fotogrammi: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            formaOnda: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            spettro: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            pause: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            chiParla: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            battuteRisate: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            musica: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
        }, z.core.$strict>;
        measures: z.ZodNullable<z.ZodObject<{
            measuredSeconds: z.ZodNumber;
            shotCount: z.ZodNumber;
            meanShotSeconds: z.ZodNullable<z.ZodNumber>;
            wordsPerMinute: z.ZodNullable<z.ZodNumber>;
            pauseCount: z.ZodNullable<z.ZodNumber>;
            longestPauseSeconds: z.ZodNullable<z.ZodNumber>;
            meanPauseBeforeLineSeconds: z.ZodNullable<z.ZodNumber>;
            laughsPerMinute: z.ZodNullable<z.ZodNumber>;
            secondsBetweenJokes: z.ZodNullable<z.ZodNumber>;
            coldOpenSeconds: z.ZodNullable<z.ZodNumber>;
            musicSharePct: z.ZodNullable<z.ZodNumber>;
            speakers: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                label: z.ZodString;
                name: z.ZodNullable<z.ZodString>;
                nameSource: z.ZodNullable<z.ZodEnum<{
                    sottotitoli: "sottotitoli";
                    "scritto-da-te": "scritto-da-te";
                }>>;
                speakingSeconds: z.ZodNumber;
                sharePct: z.ZodNumber;
            }, z.core.$strict>>;
            pairs: z.ZodArray<z.ZodObject<{
                a: z.ZodString;
                b: z.ZodString;
                exchanges: z.ZodNumber;
                sharePct: z.ZodNumber;
            }, z.core.$strict>>;
            speechPauses: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                minPauseS: z.ZodNumber;
                silentCount: z.ZodNumber;
                medianSilentSeconds: z.ZodNullable<z.ZodNumber>;
                longestSilentSeconds: z.ZodNullable<z.ZodNumber>;
                withRoomCount: z.ZodNumber;
                medianWithRoomSeconds: z.ZodNullable<z.ZodNumber>;
                beforeLaughCount: z.ZodNumber;
                medianBeforeLaughSeconds: z.ZodNullable<z.ZodNumber>;
                moments: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        muta: "muta";
                        "con-la-sala": "con-la-sala";
                    }>;
                }, z.core.$strict>>;
            }, z.core.$strict>>>;
            room: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                laughCount: z.ZodNumber;
                laughSeconds: z.ZodNumber;
                laughSharePct: z.ZodNumber;
                medianLaughSeconds: z.ZodNullable<z.ZodNumber>;
                longestLaughSeconds: z.ZodNullable<z.ZodNumber>;
                applauseCount: z.ZodNumber;
                applauseSeconds: z.ZodNumber;
                restartCount: z.ZodNumber;
                medianRestartSeconds: z.ZodNullable<z.ZodNumber>;
                restartsBeforeEnd: z.ZodNumber;
            }, z.core.$strict>>>;
        }, z.core.$strict>>;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        formatId: z.ZodString;
        workId: z.ZodString;
        kind: z.ZodEnum<{
            opera: "opera";
            "nostra-puntata": "nostra-puntata";
        }>;
        title: z.ZodString;
        durationSeconds: z.ZodNumber;
        status: z.ZodEnum<{
            "in-corso": "in-corso";
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        measuredWith: z.ZodNullable<z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>>;
        measuredAt: z.ZodNullable<z.ZodString>;
        revision: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        access: z.ZodLiteral<"protetta">;
        source: z.ZodObject<{
            method: z.ZodLiteral<"pacchetto-browser">;
            origin: z.ZodString;
            takenAt: z.ZodString;
            takenBy: z.ZodString;
            packageDigest: z.ZodString;
        }, z.core.$strict>;
        tracks: z.ZodObject<{
            fotogrammi: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            pause: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            chiParla: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            battuteRisate: z.ZodObject<{
                status: z.ZodEnum<{
                    "da-misurare": "da-misurare";
                    misurata: "misurata";
                    fallita: "fallita";
                }>;
                source: z.ZodNullable<z.ZodEnum<{
                    audio: "audio";
                    fotogrammi: "fotogrammi";
                    trascrizione: "trascrizione";
                    sottotitoli: "sottotitoli";
                }>>;
                events: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    kind: z.ZodEnum<{
                        musica: "musica";
                        piano: "piano";
                        pausa: "pausa";
                        parlato: "parlato";
                        battuta: "battuta";
                        risata: "risata";
                    }>;
                    speakerId: z.ZodNullable<z.ZodString>;
                    frame: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
                images: z.ZodArray<z.ZodObject<{
                    name: z.ZodString;
                    fromS: z.ZodNumber;
                    toS: z.ZodNumber;
                    widthPx: z.ZodNumber;
                    heightPx: z.ZodNumber;
                }, z.core.$strict>>;
                bandHz: z.ZodNullable<z.ZodObject<{
                    minHz: z.ZodNumber;
                    maxHz: z.ZodNumber;
                }, z.core.$strict>>;
                minPauseS: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            formaOnda: z.ZodObject<{
                status: z.ZodLiteral<"assente-opera-protetta">;
            }, z.core.$strict>;
            spettro: z.ZodObject<{
                status: z.ZodLiteral<"assente-opera-protetta">;
            }, z.core.$strict>;
            musica: z.ZodObject<{
                status: z.ZodLiteral<"assente-opera-protetta">;
            }, z.core.$strict>;
        }, z.core.$strict>;
        measures: z.ZodNullable<z.ZodObject<{
            measuredSeconds: z.ZodNumber;
            shotCount: z.ZodNumber;
            meanShotSeconds: z.ZodNullable<z.ZodNumber>;
            wordsPerMinute: z.ZodNullable<z.ZodNumber>;
            pauseCount: z.ZodNullable<z.ZodNumber>;
            longestPauseSeconds: z.ZodNullable<z.ZodNumber>;
            laughsPerMinute: z.ZodNullable<z.ZodNumber>;
            secondsBetweenJokes: z.ZodNullable<z.ZodNumber>;
            coldOpenSeconds: z.ZodNullable<z.ZodNumber>;
            speakers: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                label: z.ZodString;
                name: z.ZodNullable<z.ZodString>;
                nameSource: z.ZodNullable<z.ZodEnum<{
                    sottotitoli: "sottotitoli";
                    "scritto-da-te": "scritto-da-te";
                }>>;
                speakingSeconds: z.ZodNumber;
                sharePct: z.ZodNumber;
            }, z.core.$strict>>;
            pairs: z.ZodArray<z.ZodObject<{
                a: z.ZodString;
                b: z.ZodString;
                exchanges: z.ZodNumber;
                sharePct: z.ZodNumber;
            }, z.core.$strict>>;
            meanPauseBeforeLineSeconds: z.ZodNull;
            musicSharePct: z.ZodNull;
            speechPauses: z.ZodOptional<z.ZodNull>;
            room: z.ZodOptional<z.ZodNull>;
        }, z.core.$strict>>;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        formatId: z.ZodString;
        workId: z.ZodString;
        kind: z.ZodEnum<{
            opera: "opera";
            "nostra-puntata": "nostra-puntata";
        }>;
        title: z.ZodString;
        durationSeconds: z.ZodNumber;
        status: z.ZodEnum<{
            "in-corso": "in-corso";
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        measuredWith: z.ZodNullable<z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>>;
        measuredAt: z.ZodNullable<z.ZodString>;
        revision: z.ZodNumber;
    }, z.core.$strict>], "access">;
    readonly responseStatus: 201;
};
/**
 * browser -> cap-video only: the studio builds the manifest from the session and sends it with PackagePut; the engine has no such route.
 * Subtitles and frame facts in, the package and the names under which the browser uploads each frame out. No identity in the query: the studio takes it from the session.
 */
export declare const officinaVideoFormatPackageFromCaptureContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/format/:formatId/opere/:workId/pacchetto/da-cattura";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        workId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{}, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        service: z.ZodString;
        title: z.ZodString;
        durationSeconds: z.ZodNumber;
        language: z.ZodString;
        subtitles: z.ZodObject<{
            fileName: z.ZodString;
            text: z.ZodString;
        }, z.core.$strict>;
        frames: z.ZodArray<z.ZodObject<{
            fileName: z.ZodString;
            bytes: z.ZodNumber;
            sha256: z.ZodString;
            mediaType: z.ZodEnum<{
                "image/png": "image/png";
                "image/jpeg": "image/jpeg";
            }>;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
        frameTimes: z.ZodDiscriminatedUnion<[z.ZodObject<{
            from: z.ZodLiteral<"nome">;
        }, z.core.$strict>, z.ZodObject<{
            from: z.ZodLiteral<"intervallo">;
            everyS: z.ZodNumber;
            startS: z.ZodNumber;
        }, z.core.$strict>], "from">;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        package: z.ZodObject<{
            durationSeconds: z.ZodNumber;
            provenance: z.ZodObject<{
                service: z.ZodString;
                title: z.ZodString;
                capturedFrom: z.ZodLiteral<"browser-di-chi-guarda">;
                capturedAt: z.ZodString;
                capturedBy: z.ZodString;
                procedure: z.ZodObject<{
                    id: z.ZodString;
                    version: z.ZodNumber;
                }, z.core.$strict>;
            }, z.core.$strict>;
            subtitles: z.ZodObject<{
                language: z.ZodString;
                cues: z.ZodArray<z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    text: z.ZodString;
                    speaker: z.ZodNullable<z.ZodString>;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            frames: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                atS: z.ZodNumber;
                sha256: z.ZodString;
                bytes: z.ZodNumber;
                mediaType: z.ZodEnum<{
                    "image/png": "image/png";
                    "image/jpeg": "image/jpeg";
                }>;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            formatId: z.ZodString;
            workId: z.ZodString;
            digest: z.ZodString;
            recordedAt: z.ZodString;
            framesReceived: z.ZodNumber;
            framesRejectedBlack: z.ZodNumber;
        }, z.core.$strict>;
        frameNames: z.ZodArray<z.ZodObject<{
            fileName: z.ZodString;
            name: z.ZodString;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    readonly responseStatus: 201;
};
/** cap-video -> engine: format BibleGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatBibleGetContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "GET";
    readonly path: "/api/format/:formatId/bibbia";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        formatId: z.ZodString;
        revision: z.ZodNumber;
        rules: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            source: z.ZodLiteral<"misurata">;
            measure: z.ZodEnum<{
                "apertura-a-freddo": "apertura-a-freddo";
                "durata-media-piani": "durata-media-piani";
                "parole-al-minuto": "parole-al-minuto";
                "pausa-prima-battuta": "pausa-prima-battuta";
                "battuta-ogni": "battuta-ogni";
                "spazio-protagonista": "spazio-protagonista";
                "musica-sul-totale": "musica-sul-totale";
            }>;
            unit: z.ZodEnum<{
                "parole-al-minuto": "parole-al-minuto";
                secondi: "secondi";
                percento: "percento";
            }>;
            band: z.ZodObject<{
                min: z.ZodNullable<z.ZodNumber>;
                max: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            id: z.ZodString;
            status: z.ZodEnum<{
                approvata: "approvata";
                proposta: "proposta";
                scartata: "scartata";
            }>;
            target: z.ZodDiscriminatedUnion<[z.ZodObject<{
                form: z.ZodLiteral<"controllo">;
                step: z.ZodEnum<{
                    copione: "copione";
                    montaggio: "montaggio";
                }>;
            }, z.core.$strict>, z.ZodObject<{
                form: z.ZodLiteral<"campo-preset">;
                field: z.ZodString;
            }, z.core.$strict>], "form">;
            examples: z.ZodArray<z.ZodObject<{
                workId: z.ZodString;
                span: z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                }, z.core.$strict>;
                value: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            decidedBy: z.ZodNullable<z.ZodString>;
            decidedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            source: z.ZodLiteral<"detta">;
            title: z.ZodString;
            detail: z.ZodNullable<z.ZodString>;
            unit: z.ZodNullable<z.ZodEnum<{
                "parole-al-minuto": "parole-al-minuto";
                secondi: "secondi";
                percento: "percento";
            }>>;
            band: z.ZodNullable<z.ZodObject<{
                min: z.ZodNullable<z.ZodNumber>;
                max: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            writtenBy: z.ZodString;
            writtenAt: z.ZodString;
            id: z.ZodString;
            status: z.ZodEnum<{
                approvata: "approvata";
                proposta: "proposta";
                scartata: "scartata";
            }>;
            target: z.ZodDiscriminatedUnion<[z.ZodObject<{
                form: z.ZodLiteral<"controllo">;
                step: z.ZodEnum<{
                    copione: "copione";
                    montaggio: "montaggio";
                }>;
            }, z.core.$strict>, z.ZodObject<{
                form: z.ZodLiteral<"campo-preset">;
                field: z.ZodString;
            }, z.core.$strict>], "form">;
            examples: z.ZodArray<z.ZodObject<{
                workId: z.ZodString;
                span: z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                }, z.core.$strict>;
                value: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            decidedBy: z.ZodNullable<z.ZodString>;
            decidedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>], "source">>;
        counts: z.ZodObject<{
            total: z.ZodNumber;
            measured: z.ZodNumber;
            said: z.ZodNumber;
            proposed: z.ZodNumber;
            withExample: z.ZodNumber;
        }, z.core.$strict>;
        composedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
/** cap-video -> engine: format SaidRuleAdd. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatSaidRuleAddContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/format/:formatId/bibbia/regole";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        title: z.ZodString;
        detail: z.ZodNullable<z.ZodString>;
        target: z.ZodDiscriminatedUnion<[z.ZodObject<{
            form: z.ZodLiteral<"controllo">;
            step: z.ZodEnum<{
                copione: "copione";
                montaggio: "montaggio";
            }>;
        }, z.core.$strict>, z.ZodObject<{
            form: z.ZodLiteral<"campo-preset">;
            field: z.ZodString;
        }, z.core.$strict>], "form">;
        unit: z.ZodNullable<z.ZodEnum<{
            "parole-al-minuto": "parole-al-minuto";
            secondi: "secondi";
            percento: "percento";
        }>>;
        band: z.ZodNullable<z.ZodObject<{
            min: z.ZodNullable<z.ZodNumber>;
            max: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
        examples: z.ZodArray<z.ZodObject<{
            workId: z.ZodString;
            span: z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
            }, z.core.$strict>;
            value: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
        writtenBy: z.ZodString;
        baseRevision: z.ZodNumber;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        formatId: z.ZodString;
        revision: z.ZodNumber;
        rules: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            source: z.ZodLiteral<"misurata">;
            measure: z.ZodEnum<{
                "apertura-a-freddo": "apertura-a-freddo";
                "durata-media-piani": "durata-media-piani";
                "parole-al-minuto": "parole-al-minuto";
                "pausa-prima-battuta": "pausa-prima-battuta";
                "battuta-ogni": "battuta-ogni";
                "spazio-protagonista": "spazio-protagonista";
                "musica-sul-totale": "musica-sul-totale";
            }>;
            unit: z.ZodEnum<{
                "parole-al-minuto": "parole-al-minuto";
                secondi: "secondi";
                percento: "percento";
            }>;
            band: z.ZodObject<{
                min: z.ZodNullable<z.ZodNumber>;
                max: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            id: z.ZodString;
            status: z.ZodEnum<{
                approvata: "approvata";
                proposta: "proposta";
                scartata: "scartata";
            }>;
            target: z.ZodDiscriminatedUnion<[z.ZodObject<{
                form: z.ZodLiteral<"controllo">;
                step: z.ZodEnum<{
                    copione: "copione";
                    montaggio: "montaggio";
                }>;
            }, z.core.$strict>, z.ZodObject<{
                form: z.ZodLiteral<"campo-preset">;
                field: z.ZodString;
            }, z.core.$strict>], "form">;
            examples: z.ZodArray<z.ZodObject<{
                workId: z.ZodString;
                span: z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                }, z.core.$strict>;
                value: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            decidedBy: z.ZodNullable<z.ZodString>;
            decidedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            source: z.ZodLiteral<"detta">;
            title: z.ZodString;
            detail: z.ZodNullable<z.ZodString>;
            unit: z.ZodNullable<z.ZodEnum<{
                "parole-al-minuto": "parole-al-minuto";
                secondi: "secondi";
                percento: "percento";
            }>>;
            band: z.ZodNullable<z.ZodObject<{
                min: z.ZodNullable<z.ZodNumber>;
                max: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            writtenBy: z.ZodString;
            writtenAt: z.ZodString;
            id: z.ZodString;
            status: z.ZodEnum<{
                approvata: "approvata";
                proposta: "proposta";
                scartata: "scartata";
            }>;
            target: z.ZodDiscriminatedUnion<[z.ZodObject<{
                form: z.ZodLiteral<"controllo">;
                step: z.ZodEnum<{
                    copione: "copione";
                    montaggio: "montaggio";
                }>;
            }, z.core.$strict>, z.ZodObject<{
                form: z.ZodLiteral<"campo-preset">;
                field: z.ZodString;
            }, z.core.$strict>], "form">;
            examples: z.ZodArray<z.ZodObject<{
                workId: z.ZodString;
                span: z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                }, z.core.$strict>;
                value: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            decidedBy: z.ZodNullable<z.ZodString>;
            decidedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>], "source">>;
        counts: z.ZodObject<{
            total: z.ZodNumber;
            measured: z.ZodNumber;
            said: z.ZodNumber;
            proposed: z.ZodNumber;
            withExample: z.ZodNumber;
        }, z.core.$strict>;
        composedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 201;
};
/** cap-video -> engine: format RuleDecide. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export declare const officinaVideoFormatRuleDecideContract: {
    readonly errorSchema: z.ZodObject<{
        error: z.ZodString;
        operation_state: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            uncertain: "uncertain";
            pending: "pending";
            rejected: "rejected";
        }>>>;
        code: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    readonly method: "POST";
    readonly path: "/api/format/:formatId/bibbia/regole/:ruleId/decisione";
    readonly paramsSchema: z.ZodObject<{
        formatId: z.ZodString;
        ruleId: z.ZodString;
    }, z.core.$strict>;
    readonly querySchema: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        decision: z.ZodEnum<{
            approva: "approva";
            scarta: "scarta";
        }>;
        decidedBy: z.ZodString;
        baseRevision: z.ZodNumber;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        formatId: z.ZodString;
        revision: z.ZodNumber;
        rules: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            source: z.ZodLiteral<"misurata">;
            measure: z.ZodEnum<{
                "apertura-a-freddo": "apertura-a-freddo";
                "durata-media-piani": "durata-media-piani";
                "parole-al-minuto": "parole-al-minuto";
                "pausa-prima-battuta": "pausa-prima-battuta";
                "battuta-ogni": "battuta-ogni";
                "spazio-protagonista": "spazio-protagonista";
                "musica-sul-totale": "musica-sul-totale";
            }>;
            unit: z.ZodEnum<{
                "parole-al-minuto": "parole-al-minuto";
                secondi: "secondi";
                percento: "percento";
            }>;
            band: z.ZodObject<{
                min: z.ZodNullable<z.ZodNumber>;
                max: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>;
            id: z.ZodString;
            status: z.ZodEnum<{
                approvata: "approvata";
                proposta: "proposta";
                scartata: "scartata";
            }>;
            target: z.ZodDiscriminatedUnion<[z.ZodObject<{
                form: z.ZodLiteral<"controllo">;
                step: z.ZodEnum<{
                    copione: "copione";
                    montaggio: "montaggio";
                }>;
            }, z.core.$strict>, z.ZodObject<{
                form: z.ZodLiteral<"campo-preset">;
                field: z.ZodString;
            }, z.core.$strict>], "form">;
            examples: z.ZodArray<z.ZodObject<{
                workId: z.ZodString;
                span: z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                }, z.core.$strict>;
                value: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            decidedBy: z.ZodNullable<z.ZodString>;
            decidedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            source: z.ZodLiteral<"detta">;
            title: z.ZodString;
            detail: z.ZodNullable<z.ZodString>;
            unit: z.ZodNullable<z.ZodEnum<{
                "parole-al-minuto": "parole-al-minuto";
                secondi: "secondi";
                percento: "percento";
            }>>;
            band: z.ZodNullable<z.ZodObject<{
                min: z.ZodNullable<z.ZodNumber>;
                max: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            writtenBy: z.ZodString;
            writtenAt: z.ZodString;
            id: z.ZodString;
            status: z.ZodEnum<{
                approvata: "approvata";
                proposta: "proposta";
                scartata: "scartata";
            }>;
            target: z.ZodDiscriminatedUnion<[z.ZodObject<{
                form: z.ZodLiteral<"controllo">;
                step: z.ZodEnum<{
                    copione: "copione";
                    montaggio: "montaggio";
                }>;
            }, z.core.$strict>, z.ZodObject<{
                form: z.ZodLiteral<"campo-preset">;
                field: z.ZodString;
            }, z.core.$strict>], "form">;
            examples: z.ZodArray<z.ZodObject<{
                workId: z.ZodString;
                span: z.ZodObject<{
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                }, z.core.$strict>;
                value: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strict>>;
            decidedBy: z.ZodNullable<z.ZodString>;
            decidedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>], "source">>;
        counts: z.ZodObject<{
            total: z.ZodNumber;
            measured: z.ZodNumber;
            said: z.ZodNumber;
            proposed: z.ZodNumber;
            withExample: z.ZodNumber;
        }, z.core.$strict>;
        composedAt: z.ZodString;
    }, z.core.$strict>;
    readonly responseStatus: 200;
};
//# sourceMappingURL=officina-video.d.ts.map